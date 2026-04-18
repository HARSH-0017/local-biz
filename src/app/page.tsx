'use client';

import { CategoryContext } from '@/hooks/useCategory';
import { useCategory } from '@/hooks/useCategory';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FloatingWhatsApp from '@/components/layout/FloatingWhatsApp';
import HeroSection from '@/components/home/HeroSection';
import StatsSection from '@/components/home/StatsSection';
import ServicesPreview from '@/components/home/ServicesPreview';
import TeamPreview from '@/components/home/TeamPreview';
import TestimonialsPreview from '@/components/home/TestimonialsPreview';
import GalleryPreview from '@/components/home/GalleryPreview';
import HowItWorks from '@/components/home/HowItWorks';
import BenefitsSection from '@/components/home/BenefitsSection';
import FAQPreview from '@/components/home/FAQPreview';
import ContactPreview from '@/components/home/ContactPreview';
import CTABanner from '@/components/home/CTABanner';

function HomeContent() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <StatsSection />
        <ServicesPreview />
        <HowItWorks />
        <TeamPreview />
        <BenefitsSection />
        <TestimonialsPreview />
        <GalleryPreview />
        <FAQPreview />
        <ContactPreview />
        <CTABanner />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default function HomePage() {
  const categoryState = useCategory('clinic');

  return (
    <CategoryContext.Provider value={categoryState}>
      <HomeContent />
    </CategoryContext.Provider>
  );
}
