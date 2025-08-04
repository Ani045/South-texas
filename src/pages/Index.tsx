import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutTMSSection from "@/components/AboutTMSSection";
import BenefitsSection from "@/components/BenefitsSection";
import CandidatesSection from "@/components/CandidatesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import GetStartedSection from "@/components/GetStartedSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <AboutTMSSection />
      <BenefitsSection />
      <CandidatesSection />
      <TestimonialsSection />
      <FAQSection />
      <GetStartedSection />
      <Footer />
    </div>
  );
};

export default Index;
