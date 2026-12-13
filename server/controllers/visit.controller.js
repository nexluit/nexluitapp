import Visit from '../models/Visit.js';
import VisitMonth from '../models/VisitMonth.js';
import env from '../config/env.js';
import ApiError from '../utils/ApiError.js';
import asyncHandler from '../utils/asyncHandler.js';
import { ok } from '../utils/respond.js';
import { classifySource, deviceOf, isBot } from '../utils/trafficSource.js';

const TZ = 'Asia/Kolkata';
const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;
const IST_OFFSET = 5.5 * HOUR; // India has no daylight saving
const ownHosts = [...env.clientUrls, env.siteUrl].map((u) => { try { return new URL(u).hostname; } catch { return ''; } }).filter(Boolean);

export const startOfTodayIST = (now = Date.now()) => new Date(Math.floor((now + IST_OFFSET) / DAY) * DAY - IST_OFFSET);

// Vercel adds the approximate location of each request; the IP address itself is never stored.
const locationOf = (req) => {
  if (!process.env.VERCEL) return {};
  const country = String(req.headers['x-vercel-ip-country'] || '').slice(0, 2) || undefined;
  let city;
  try { city = decodeURIComponent(req.headers['x-vercel-ip-city'] || '').slice(0, 80) || undefined; } catch { city = undefined; }
  return { country, city };
};

// POST /api/visits - one public page view
export const recordVisit = asyncHandler(async (req, res) => {
  const ua = req.headers['user-agent'] || '';
  const { visitor, session, path, campaign, ...origin } = req.body;
  if (isBot(ua) || /^\/admin(\/|$)/.test(path)) return res.status(204).end();
  await Visit.create({
    visitor,
    session,
    path: path.replace(/^\/software\/order\/.+/, '/software/order').replace(/(.)\/+$/, '$1'), // never store order references
    campaign: campaign || undefined,
    ...classifySource(origin, ua, [...ownHosts, req.hostname]),
    ...locationOf(req),
    device: deviceOf(ua),
  });
  res.status(204).end();
});

// Counts distinct visitors or visits (sessions) without loading them into memory.
const distinct = async (match, field) =>
  (await Visit.aggregate([{ $match: match }, { $group: { _id: `$${field}` } }, { $count: 'n' }]))[0]?.n || 0;

export const countVisitorsToday = () => distinct({ at: { $gte: startOfTodayIST() } }, 'visitor');

const totalsFor = async (match) => {
  const [visitors, visits, views] = await Promise.all([distinct(match, 'visitor'), distinct(match, 'session'), Visit.countDocuments(match)]);
  return { visitors, visits, views };
};

// Visits grouped by one or more fields, largest first.
const visitsBy = (match, fields, limit = 10) => {
  const key = Object.fromEntries(fields.map((f) => [f, { $ifNull: [`$${f}`, ''] }]));
  return Visit.aggregate([
    { $match: match },
    { $group: { _id: { ...key, session: '$session' } } },
    { $group: { _id: Object.fromEntries(fields.map((f) => [f, `$_id.${f}`])), count: { $sum: 1 } } },
    { $sort: { count: -1, _id: 1 } },
    { $limit: limit },
    { $replaceRoot: { newRoot: { $mergeObjects: ['$_id', { count: '$count' }] } } },
  ]);
};

const istKey = (t, length) => new Date(Number(t) + IST_OFFSET).toISOString().slice(0, length); // 7 = month, 10 = day, 13 = hour
const monthOf = (field) => ({ $dateToString: { date: field, format: '%Y-%m', timezone: TZ } });

/**
 * Saves monthly totals from the page views. A month is recalculated until it has been saved once after it ended;
 * then it is final, because its page views expire after 12 months. Runs whenever the admin opens the dashboard or the report.
 */
async function refreshMonths(now = Date.now()) {
  const [views, visitors, firstSeen, visits, saved] = await Promise.all([
    Visit.aggregate([{ $group: { _id: monthOf('$at'), n: { $sum: 1 }, firstAt: { $min: '$at' } } }]),
    Visit.aggregate([{ $group: { _id: { m: monthOf('$at'), v: '$visitor' } } }, { $group: { _id: '$_id.m', n: { $sum: 1 } } }]),
    Visit.aggregate([{ $group: { _id: '$visitor', at: { $min: '$at' } } }, { $group: { _id: monthOf('$at'), n: { $sum: 1 } } }]),
    Visit.aggregate([{ $group: { _id: '$session', at: { $min: '$at' } } }, { $group: { _id: monthOf('$at'), n: { $sum: 1 } } }]),
    VisitMonth.find().select('savedAt').lean(),
  ]);
  const count = (rows, id) => rows.find((r) => r._id === id)?.n || 0;
  const final = new Set(saved.filter((m) => m.savedAt && istKey(m.savedAt, 7) > m._id).map((m) => m._id));
  const ops = views.filter((m) => !final.has(m._id)).map((m) => ({
    updateOne: {
      filter: { _id: m._id },
      update: { $set: { savedAt: new Date(now), firstAt: m.firstAt, views: m.n, visitors: count(visitors, m._id), newVisitors: count(firstSeen, m._id), visits: count(visits, m._id) } },
      upsert: true,
    },
  }));
  if (ops.length) await VisitMonth.bulkWrite(ops, { ordered: false });
}

export async function getLifetime() {
  await refreshMonths();
  const months = await VisitMonth.find().sort({ _id: 1 }).lean();
  const sum = (f) => months.reduce((n, m) => n + m[f], 0);
  return { months, since: months[0]?.firstAt || null, totals: { visitors: sum('newVisitors'), visits: sum('visits'), views: sum('views') } };
}

// "2026-12-08" -> midnight in India, or null when it is not a real date.
const parseDay = (value) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value))) return null;
  const t = Date.parse(`${value}T00:00:00+05:30`);
  return Number.isNaN(t) || istKey(t, 10) !== value ? null : t;
};

// ?range=all, ?from=YYYY-MM-DD&to=YYYY-MM-DD (both days included) or ?days=1|7|30|90
const readPeriod = (q, now) => {
  const today = startOfTodayIST(now).getTime();
  if (q.range === 'all') return { mode: 'all' };
  if (q.from || q.to) {
    const from = parseDay(q.from);
    const to = parseDay(q.to);
    if (from === null || to === null) throw ApiError.badRequest('Please choose a valid start and end date.');
    if (from < parseDay('2020-01-01')) throw ApiError.badRequest('Please choose a start date from 2020 onwards.');
    if (from > to) throw ApiError.badRequest('The start date must be before the end date.');
    if (from > today) throw ApiError.badRequest('The start date cannot be in the future.');
    const last = Math.min(to, today);
    return { mode: 'custom', start: from, end: Math.min(last + DAY - 1, now), days: Math.round((last - from) / DAY) + 1 };
  }
  const days = [1, 7, 30, 90].includes(Number(q.days)) ? Number(q.days) : 7;
  return { mode: 'days', start: today - (days - 1) * DAY, end: now, days };
};

// GET /api/admin/visitors
export const getVisitorReport = asyncHandler(async (req, res) => {
  const now = Date.now();
  const period = readPeriod(req.query, now);
  const all = period.mode === 'all';
  const [lifetime, oldest] = await Promise.all([getLifetime(), Visit.findOne().sort({ at: 1 }).select('at').lean()]);
  if (all) {
    period.start = Number(lifetime.since || startOfTodayIST(now));
    period.end = now;
  }
  const { start, end, days } = period;
  const match = { at: { $gte: new Date(start), $lte: new Date(end) } };
  const previousMatch = all ? null : { at: { $gte: new Date(start - days * DAY), $lte: new Date(end - days * DAY) } };
  // Compare only with a period that was fully recorded.
  const comparable = previousMatch && oldest && oldest.at <= previousMatch.at.$gte;
  const unit = all || days > 92 ? 'month' : days === 1 ? 'hour' : 'day';
  const keyLength = { month: 7, day: 10, hour: 13 }[unit];

  const [totals, previous, online, series, channels, sources, campaigns, countries, cities, devices, pages, latest] = await Promise.all([
    all ? lifetime.totals : totalsFor(match),
    comparable ? totalsFor(previousMatch) : null,
    distinct({ at: { $gte: new Date(now - 5 * 60 * 1000) } }, 'visitor'),
    all ? lifetime.months : Visit.aggregate([
      { $match: match },
      { $group: { _id: { t: { $dateToString: { date: '$at', format: { month: '%Y-%m', day: '%Y-%m-%d', hour: '%Y-%m-%dT%H' }[unit], timezone: TZ } }, v: '$visitor' }, views: { $sum: 1 } } },
      { $group: { _id: '$_id.t', visitors: { $sum: 1 }, views: { $sum: '$views' } } },
    ]),
    visitsBy(match, ['channel']),
    visitsBy(match, ['source', 'channel']),
    visitsBy({ ...match, campaign: { $type: 'string' } }, ['campaign', 'source']),
    visitsBy(match, ['country']),
    visitsBy(match, ['city', 'country']),
    visitsBy(match, ['device']),
    Visit.aggregate([{ $match: match }, { $group: { _id: '$path', count: { $sum: 1 } } }, { $sort: { count: -1, _id: 1 } }, { $limit: 10 }, { $project: { _id: 0, path: '$_id', count: 1 } }]),
    Visit.find(match).sort({ at: -1 }).limit(300).lean(),
  ]);

  // Every hour, day or month in the period, including empty ones.
  const byKey = Object.fromEntries(series.map((s) => [s._id, s]));
  const keys = new Set();
  for (let t = start; t <= end; t += unit === 'hour' ? HOUR : DAY) keys.add(istKey(t, keyLength));
  keys.add(istKey(end, keyLength));
  const points = [...keys].map((key) => ({ key, visitors: byKey[key]?.visitors || 0, views: byKey[key]?.views || 0 }));

  // The newest visits, with the page they started on (latest is ordered newest first).
  const sessions = new Map();
  for (const v of latest) {
    const s = sessions.get(v.session);
    if (s) { s.pages += 1; s.landing = v.path; s.startedAt = v.at; } else {
      sessions.set(v.session, { id: String(v._id), startedAt: v.at, landing: v.path, pages: 1, source: v.source, channel: v.channel, city: v.city, country: v.country, device: v.device });
    }
  }

  ok(res, {
    mode: period.mode, unit, from: new Date(start), to: new Date(end), since: lifetime.since, totals, previous, lifetimeVisitors: lifetime.totals.visitors, online, points,
    // Individual page views exist only for the last 12 months; set when the period starts earlier than that.
    detailsSince: oldest && lifetime.since && oldest.at - lifetime.since > DAY && start < oldest.at ? oldest.at : null,
    channels, sources, campaigns, countries, cities, devices, pages, recent: [...sessions.values()].slice(0, 15),
  });
});
