import Seo from '../components/shared/Seo.jsx';
import Hero from '../components/home/Hero.jsx';
import AiShowcase from '../components/home/AiShowcase.jsx';
import SoftwareShowcase from '../components/software/SoftwareShowcase.jsx';
import {
  DivisionsSection,
  CustomSoftwareSection,
  IndustrySolutionsSection,
  PortfolioPreviewSection,
  ProcessSection,
  WhyNexluit,
  ComplianceDivisionSection,
  Testimonials,
  HomeFaqs,
  ConsultationCTA,
  HOME_FAQS,
} from '../components/home/HomeSections.jsx';
import MobileStickyCTA from '../components/layout/MobileStickyCTA.jsx';
import useFetch from '../hooks/useFetch.js';
import { getTestimonials } from '../api/index.js';
import { useSite } from '../context/SiteContext.jsx';
import { PAGES } from '../utils/siteContent.js';
import { organizationSchema, websiteSchema, faqSchema } from '../utils/schema.js';

export default function Home() {
  const { settings } = useSite();
  const testimonials = useFetch(() => getTestimonials({ featured: true }), [], { cacheKey: 'home-testimonials' });

  return (
    <div className="home">
      <Seo {...PAGES.home} schema={[organizationSchema(settings), websiteSchema(), faqSchema(HOME_FAQS)]} />
      <Hero />
      <DivisionsSection />
      <SoftwareShowcase dark />
      <CustomSoftwareSection />
      <IndustrySolutionsSection />
      <AiShowcase />
      <PortfolioPreviewSection />
      <ProcessSection />
      <WhyNexluit />
      <ComplianceDivisionSection />
      <Testimonials items={testimonials.data} />
      <HomeFaqs />
      <ConsultationCTA />
      <MobileStickyCTA />
    </div>
  );
}
