import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

const criteria = [
  "Have been diagnosed with Major Depressive Disorder",
  "Haven't responded well to antidepressant medications",
  "Experience side effects from current medications",
  "Are looking for a non-medication treatment option",
  "Have treatment-resistant depression",
  "Want to avoid the systemic side effects of medications",
  "Are committed to completing a full treatment course",
  "Are 18 years of age or older"
];

const CandidatesSection = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAssessment = () => {
    // Placeholder for assessment functionality
    alert("Assessment feature coming soon! Please schedule a consultation for now.");
    scrollToSection('get-started');
  };

  const handleConsultation = () => {
    scrollToSection('get-started');
  };

  return (
    <section id="candidates" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
              Is TMS <span className="text-accent">Right for You?</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              TMS therapy may be an excellent option if you meet these criteria:
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {criteria.map((criterion, index) => (
              <div key={index} className="flex items-start space-x-3">
                <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <p className="text-foreground leading-relaxed">{criterion}</p>
              </div>
            ))}
          </div>

          <div className="bg-accent/5 rounded-2xl p-8 border border-accent/20">
            <div className="text-center space-y-6">
              <h3 className="text-2xl font-bold text-foreground">
                Take Our Quick Self-Assessment
              </h3>
              <p className="text-lg text-muted-foreground">
                Answer a few simple questions to see if TMS therapy might be right for you. 
                This assessment takes less than 3 minutes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  variant="cta" 
                  size="lg" 
                  className="text-lg px-3 py-2 h-auto"
                  onClick={handleAssessment}
                >
                  Take Assessment
                </Button>
                <Button 
                  variant="cta-outline" 
                  size="lg" 
                  className="text-lg px-2 py-1 h-auto"
                  onClick={handleConsultation}
                >
                  Schedule Consultation
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground">
              <span className="font-semibold">Important:</span> Only a qualified healthcare provider can determine 
              if TMS is appropriate for your specific situation. Schedule a consultation for a professional evaluation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CandidatesSection;
