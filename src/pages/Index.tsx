import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import SampleWorkSection from "@/components/SampleWorkSection";
import WhyChooseSection from "@/components/WhyChooseSection";
import PackagesSection from "@/components/PackagesSection";
import ConsultationSection from "@/components/ConsultationSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <SampleWorkSection />
        <WhyChooseSection />
        <PackagesSection />
        <ConsultationSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
