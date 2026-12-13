import mongoose from 'mongoose';

// One document per public page view. Visitors are anonymous: a random browser ID, never an IP address.
// "visitor" = one browser, "session" = one visit (ends after 30 minutes without activity).
const visitSchema = new mongoose.Schema(
  {
    at: { type: Date, default: Date.now },
    visitor: { type: String, required: true },
    session: { type: String, required: true },
    path: { type: String, required: true },
    channel: String,
    source: String,
    campaign: String,
    country: String, // ISO code, e.g. IN
    city: String,
    device: String,
  },
  { versionKey: false }
);

// Serves the date-range reports and deletes page views automatically after 12 months.
visitSchema.index({ at: 1 }, { expireAfterSeconds: 365 * 24 * 60 * 60 });

export default mongoose.model('Visit', visitSchema);
