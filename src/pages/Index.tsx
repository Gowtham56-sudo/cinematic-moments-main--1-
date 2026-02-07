import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import WorksSection from '@/components/WorksSection';
import ShowreelSection from '@/components/ShowreelSection';
import AboutSection from '@/components/AboutSection';
import ServicesSection from '@/components/ServicesSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import FloatingElements from '@/components/FloatingElements';

const Index = () => {
  return (
    <div className="min-h-screen bg-background grain relative">
      <FloatingElements />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <WorksSection />
        <ShowreelSection />
        <AboutSection />
        <ServicesSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
