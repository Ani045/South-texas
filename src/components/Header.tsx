
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

const Header = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleConsultation = () => {
    scrollToSection('get-started');
  };

  return (
    <header className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <img 
            src="/lovable-uploads/65701c86-ff90-484a-a53b-93c6bf036f6c.png" 
            alt="South Texas Mental Health Associates" 
            className="h-12 w-auto"
          />
        </div>
        
        <nav className="hidden md:flex items-center space-x-8">
          <button 
            onClick={() => scrollToSection('about')} 
            className="text-foreground hover:text-accent transition-colors"
          >
            About TMS
          </button>
          <button 
            onClick={() => scrollToSection('benefits')} 
            className="text-foreground hover:text-accent transition-colors"
          >
            Benefits
          </button>
          <button 
            onClick={() => scrollToSection('candidates')} 
            className="text-foreground hover:text-accent transition-colors"
          >
            Candidates
          </button>
          <button 
            onClick={() => scrollToSection('testimonials')} 
            className="text-foreground hover:text-accent transition-colors"
          >
            Testimonials
          </button>
        </nav>

        <div className="flex items-center space-x-4">
          {/* <div className="hidden lg:block text-sm text-muted-foreground">
            <a href="tel:+13613561234" className="flex items-center gap-1 hover:text-accent transition-colors">
              <Phone className="h-4 w-4" />
              Call: (361) 356-1234
            </a>
          </div> */}
          <Button variant="cta" size="sm" onClick={handleConsultation}>
            Free Consultation
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
