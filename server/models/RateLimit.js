import mongoose from 'mongoose';

// Request counters shared by every server instance. MongoDB deletes each one when its window ends.
const schema = new mongoose.Schema({ _id: String, hits: { type: Number, default: 0 }, resetAt: Date }, { versionKey: false });
schema.index({ resetAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.model('RateLimit', schema);
