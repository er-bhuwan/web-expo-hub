import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import ProblemsSolvedSection from "@/components/ProblemsSolvedSection";
import SampleWorkSection from "@/components/SampleWorkSection";
import StartupsSection from "@/components/StartupsSection";
import BeforeAfterSection from "@/components/BeforeAfterSection";
import WhyChooseSection from "@/components/WhyChooseSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import PackagesSection from "@/components/PackagesSection";
import ConsultationSection from "@/components/ConsultationSection";
import Footer from "@/components/Footer";
import MobileStickyCTA from "@/components/MobileStickyCTA";

const Index = () => {
  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <ProblemsSolvedSection />
        <SampleWorkSection />
        <StartupsSection />
        <BeforeAfterSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <PackagesSection />
        <ConsultationSection />
      </main>
      <Footer />
      <MobileStickyCTA />
    </div>
  );
};

export default Index;
