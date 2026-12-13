import mongoose from 'mongoose';

// A single settings document, edited in Admin > Settings. Blank contact details and social links stay hidden on the site.
const settingSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'site', unique: true },
    siteName: { type: String, default: 'Nexluit Services' },
    tagline: { type: String, default: 'Software · Registration · Compliance' },
    contact: {
      phone: { type: String, default: '' },
      email: { type: String, default: '' },
      whatsapp: { type: String, default: '' },
      addressIndia: { type: String, default: '' },
      hours: { type: String, default: '' },
    },
    social: {
      facebook: { type: String, default: '' },
      instagram: { type: String, default: '' },
      youtube: { type: String, default: '' },
      linkedin: { type: String, default: '' },
      x: { type: String, default: '' },
      threads: { type: String, default: '' },
    },
    seoDefaults: {
      title: { type: String, default: 'Nexluit Services | Custom Software, Web & Mobile App Development' },
      description: {
        type: String,
        default: 'Nexluit Services builds custom software, websites and mobile apps, and offers ready-made MLM, multivendor e-commerce, solar vendor and e-learning software.',
      },
      ogImage: String,
    },
  },
  { timestamps: true }
);

settingSchema.statics.getSingleton = async function getSingleton() {
  let doc = await this.findOne({ key: 'site' });
  if (!doc) doc = await this.create({ key: 'site' });
  return doc;
};

export default mongoose.model('WebsiteSetting', settingSchema);
