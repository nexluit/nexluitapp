import mongoose from 'mongoose';

// Monthly visitor totals, kept for life time reports after the individual page views are deleted (12 months).
// Plain counts only: no visitor IDs.
const visitMonthSchema = new mongoose.Schema(
  {
    _id: String, // "2026-12" (India time)
    firstAt: Date, // first page view of the month
    savedAt: Date, // totals are final once saved after the month has ended
    visitors: { type: Number, default: 0 },
    newVisitors: { type: Number, default: 0 }, // seen for the first time; their sum is the life time total
    visits: { type: Number, default: 0 },
    views: { type: Number, default: 0 },
  },
  { versionKey: false }
);

export default mongoose.model('VisitMonth', visitMonthSchema);
