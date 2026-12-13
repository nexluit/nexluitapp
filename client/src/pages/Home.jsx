import Seo from '../components/shared/Seo.jsx';
import Hero from '../components/home/Hero.jsx';
import AiShowcase from '../components/home/AiShowcase.jsx';
import SoftwareShowcase from '../components/software/SoftwareShowcase.jsx';
import {
  CustomSoftwareSection, ProcessSection, WhyNexluit, Testimonials, ConsultationCTA, HomeFaqs, HOME_FAQS,
} from '../components/home/HomeSections.jsx';
import MobileStickyCTA from '../components/layout/MobileStickyCTA.jsx';
import useFetch from '../hooks/useFetch.js';
import useScrollReveal from '../hooks/useScrollReveal.js';
import { getTestimonials } from '../api/index.js';
import { useSite } from '../context/SiteContext.jsx';
import { PAGES } from '../utils/siteContent.js';
import { organizationSchema, websiteSchema, faqSchema } from '../utils/schema.js';

// The homepage sells software only: what AI does, ready-made products, then custom builds. Other services live in the menu.
export default function Home() {
  const { settings } = useSite();
  const testimonials = useFetch(() => getTestimonials({ featured: true }), [], { cacheKey: 'home-testimonials' });
  useScrollReveal('.home > .section', [testimonials.data]);

  return (
    <div className="home">
      <Seo {...PAGES.home} schema={[organizationSchema(settings), websiteSchema(), faqSchema(HOME_FAQS)]} />
      <Hero />
      <AiShowcase />
      <SoftwareShowcase />
      <CustomSoftwareSection />
      <ProcessSection />
      <WhyNexluit />
      <Testimonials items={testimonials.data} />
      <HomeFaqs />
      <ConsultationCTA />
      <MobileStickyCTA />
    </div>
  );
}
