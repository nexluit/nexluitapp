import Enquiry from '../models/Enquiry.js';
import Service from '../models/Service.js';
import ApiError from '../utils/ApiError.js';
import asyncHandler from '../utils/asyncHandler.js';
import getPagination, { getSort, escapeRegex } from '../utils/paginate.js';
import { ok, created } from '../utils/respond.js';
import background from '../utils/background.js';
import { csvCell } from '../utils/csv.js';
import { notifyNewEnquiry } from '../services/email.service.js';

// Builds a create handler for one enquiry type (lead / contact / consultation).
const createFor = (type, successMessage) =>
  asyncHandler(async (req, res) => {
    const { website, service: serviceSlug, ...body } = req.body; // "website" is the honeypot
    const data = { ...body, type };
    if (serviceSlug) {
      const s = await Service.findOne({ slug: serviceSlug }).select('_id name').lean();
      if (s) { data.service = s._id; data.serviceName = s.name; }
    }
    const enquiry = await Enquiry.create(data);
    background(notifyNewEnquiry(enquiry));
    created(res, { id: enquiry._id, message: successMessage });
  });

export const createLead = createFor('lead', 'Thank you! A Nexluit Services expert will contact you shortly.');
export const createContact = createFor('contact', 'Thank you for writing to us. We will get back to you soon.');
export const createConsultation = createFor('consultation', 'Your consultation request has been received. We will call you to schedule it.');

const buildFilter = (q) => {
  const filter = { isArchived: q.archived === 'true' };
  if (q.type) filter.type = String(q.type);
  if (q.division) filter.division = String(q.division);
  if (q.status) filter.status = String(q.status);
  if (q.from || q.to) {
    filter.createdAt = {};
    if (q.from) filter.createdAt.$gte = new Date(q.from);
    if (q.to) filter.createdAt.$lte = new Date(`${q.to}T23:59:59`);
  }
  if (q.q) {
    const rx = new RegExp(escapeRegex(String(q.q)), 'i');
    filter.$or = [{ name: rx }, { email: rx }, { phone: rx }, { company: rx }, { serviceName: rx }, { projectType: rx }, { subject: rx }];
  }
  return filter;
};

// GET /api/enquiries?type=&status=&q=&from=&to=&sort=&page=
export const listEnquiries = asyncHandler(async (req, res) => {
  const { skip, limit, meta } = getPagination(req.query, 20, 100);
  const filter = buildFilter(req.query);
  const sort = getSort(req.query.sort, ['createdAt', 'name', 'status'], '-createdAt');
  const [items, total] = await Promise.all([
    Enquiry.find(filter).sort(sort).skip(skip).limit(limit).lean(),
    Enquiry.countDocuments(filter),
  ]);
  ok(res, items, meta(total));
});

// GET /api/enquiries/export?type=... -> CSV download
export const exportEnquiries = asyncHandler(async (req, res) => {
  const items = await Enquiry.find(buildFilter(req.query)).sort('-createdAt').limit(5000).lean();
  const cols = ['createdAt', 'type', 'division', 'status', 'name', 'company', 'phone', 'email', 'city', 'serviceName', 'projectType', 'platformTarget', 'timeline', 'budgetRange', 'subject', 'preferredContact', 'message', 'sourcePage'];
  const csv = [cols.join(','), ...items.map((i) => cols.map((c) => csvCell(c === 'createdAt' ? new Date(i[c]).toISOString() : i[c])).join(','))].join('\n');
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="nexluit-${req.query.type || 'enquiries'}.csv"`);
  res.send(csv);
});

export const getEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await Enquiry.findById(req.params.id).lean();
  if (!enquiry) throw ApiError.notFound('Enquiry not found');
  ok(res, enquiry);
});

// PATCH /api/enquiries/:id { status?, note?, isArchived? }
export const updateEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await Enquiry.findById(req.params.id);
  if (!enquiry) throw ApiError.notFound('Enquiry not found');
  const { status, note, isArchived } = req.body;
  if (status) enquiry.status = status;
  if (typeof isArchived === 'boolean') enquiry.isArchived = isArchived;
  if (note) enquiry.notes.push({ text: note, by: req.admin.name });
  await enquiry.save();
  ok(res, enquiry);
});

export const deleteEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await Enquiry.findByIdAndDelete(req.params.id);
  if (!enquiry) throw ApiError.notFound('Enquiry not found');
  ok(res, { message: 'Enquiry deleted' });
});
