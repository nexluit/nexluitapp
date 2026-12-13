import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from '../components/layout/Header.jsx';
import Footer from '../components/layout/Footer.jsx';
import ScrollToTop from '../components/layout/ScrollToTop.jsx';
import WhatsAppButton from '../components/layout/WhatsAppButton.jsx';
import BackToTop from '../components/layout/BackToTop.jsx';
import { ConsultationProvider } from '../components/forms/ConsultationProvider.jsx';
import { trackPageView } from '../utils/visits.js';

export default function PublicLayout() {
  const { pathname } = useLocation();
  useEffect(() => { trackPageView(pathname); }, [pathname]);

  return (
    <ConsultationProvider>
      <ScrollToTop />
      <Header />
      <main id="main" tabIndex={-1} style={{ outline: 'none' }}>
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </ConsultationProvider>
  );
}
