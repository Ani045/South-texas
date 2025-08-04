import { Button } from "@/components/ui/button";
import brainImage from "@/assets/brain-magnetic-pulses.jpg";

const AboutTMSSection = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLearnMore = () => {
    scrollToSection('benefits');
  };

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
                How <span className="text-accent">TMS Therapy</span> Works
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                TMS Therapy in Atlanta is ideal for those with treatment-resistant depression or seeking drug-free options. By enhancing brain activity, it improves mood, motivation, and overall well-being.
              </p>
            </div>

            <div className="space-y-6">
              <div className="space-y-3">
                <h3 className="text-xl font-semibold text-foreground">
                  Targeted Brain Stimulation
                </h3>
                <p className="text-muted-foreground">
                  Magnetic pulses target specific brain regions responsible for mood regulation
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-semibold text-foreground">
                  Non-Invasive Treatment
                </h3>
                <p className="text-muted-foreground">
                  No surgery, no anesthesia, and minimal side effects compared to medications
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-semibold text-foreground">
                  Quick Sessions
                </h3>
                <p className="text-muted-foreground">
                  Sessions last 20-30 minutes daily over 4-6 weeks with no downtime
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-semibold text-foreground">
                  Long-Lasting Results
                </h3>
                <p className="text-muted-foreground">
                  Patients often experience lasting relief and improved life functionality
                </p>
              </div>
            </div>

            <Button variant="cta" size="lg" className="mt-6" onClick={handleLearnMore}>
              Learn More About Benefits
            </Button>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-lg">
              <img
                src="public/f4e39fd942.jpg"
                alt="Brain with magnetic pulses illustration"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutTMSSection;