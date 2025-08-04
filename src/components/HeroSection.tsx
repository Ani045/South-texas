
import { Button } from "@/components/ui/button";
import { Star, CheckCircle } from "lucide-react";
import heroImage from "@/assets/mental-health-breakthrough.jpg";

const HeroSection = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleConsultation = () => {
    scrollToSection('get-started');
  };

  const handleLearnMore = () => {
    scrollToSection('about');
  };

  return (
    <section className="relative bg-gradient-to-br from-primary via-primary to-accent/20 text-primary-foreground py-20 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Break Free from <span className="text-accent">Depression</span> with TMS Therapy
              </h1>
              <p className="text-xl lg:text-2xl text-primary-foreground/90 leading-relaxed">
                Non-invasive. FDA-Approved. Medication-Free.
              </p>
              <p className="text-lg text-primary-foreground/80 max-w-xl">
                Transform your mental health with cutting-edge TMS therapy at South Texas Mental Health Associates.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                variant="cta" 
                size="lg" 
                className="text-lg px-4 py-3 h-auto"
                onClick={handleConsultation}
              >
                Schedule a Free Consultation
              </Button>
              <Button 
                variant="cta-outline" 
                size="lg" 
                className="text-lg px-4 py-3 h-auto border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                onClick={handleLearnMore}
              >
                Learn How It Works
              </Button>
            </div>

            <div className="flex items-center space-x-6 pt-4">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                ))}
              </div>
              <div className="text-sm text-primary-foreground/80">
                <div className="font-semibold">4.9/5 Patient Rating</div>
                <div>Based on 200+ reviews</div>
              </div>
            </div>

            <div className="flex items-center space-x-2 text-sm text-primary-foreground/80">
              <CheckCircle className="h-5 w-5 text-accent" />
              <span>FDA-Approved Treatment</span>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src='2025-07-13.jpg'
                alt="TMS Therapy - Mental Health Treatment" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-accent/20 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
