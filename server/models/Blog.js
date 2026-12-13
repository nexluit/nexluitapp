import mongoose from 'mongoose';

export const BLOG_CATEGORIES = ['Business', 'Technology'];
// Used by older articles. Still valid in the database, shown on the site as Business.
const LEGACY_CATEGORIES = ['Startup', 'GST', 'Income Tax', 'MCA', 'Compliance'];
export const displayCategory = (category) => (category === 'Technology' ? 'Technology' : 'Business');
export const categoryFilter = (category) => (category === 'Technology' ? 'Technology' : { $ne: 'Technology' });

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    excerpt: { type: String, trim: true, maxlength: 400 },
    content: { type: String, default: '' },
    featuredImage: { url: String, alt: String },
    category: { type: String, enum: [...BLOG_CATEGORIES, ...LEGACY_CATEGORIES], default: 'Business' },
    tags: [String],
    author: { type: String, default: 'Nexluit Services Team' },
    relatedServices: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Service' }],
    seo: { title: String, description: String, canonical: String },
    status: { type: String, enum: ['draft', 'published'], default: 'draft' },
    publishedAt: Date,
  },
  { timestamps: true }
);

blogSchema.pre('save', function setPublishedAt() {
  if (this.isModified('status') && this.status === 'published' && !this.publishedAt) this.publishedAt = new Date();
});

blogSchema.index({ status: 1, publishedAt: -1 });
blogSchema.index({ category: 1, status: 1, publishedAt: -1 });
blogSchema.index({ title: 'text', excerpt: 'text' });

export default mongoose.model('Blog', blogSchema);
