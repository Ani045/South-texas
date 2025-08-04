import { CheckCircle, Clock, Shield, Zap, Heart, Brain, Activity, ThumbsUp } from "lucide-react";

const benefits = [
  {
    icon: Brain,
    title: "Effective for Treatment-Resistant Depression",
    description: "Proven effective when other treatments haven't worked"
  },
  {
    icon: Shield,
    title: "No Systemic Side Effects",
    description: "Unlike medications, no impact on your entire body"
  },
  {
    icon: Clock,
    title: "Outpatient, No Downtime", 
    description: "Return to daily activities immediately after treatment"
  },
  {
    icon: Activity,
    title: "Improved Mood & Energy",
    description: "Experience renewed vitality and emotional wellbeing"
  },
  {
    icon: Zap,
    title: "Non-Invasive Treatment",
    description: "No surgery, no anesthesia, no recovery time needed"
  },
  {
    icon: Heart,
    title: "FDA-Approved Safety",
    description: "Rigorously tested and approved by the FDA"
  },
  {
    icon: CheckCircle,
    title: "Medication-Free Option",
    description: "Alternative for those who can't tolerate medications"
  },
  {
    icon: ThumbsUp,
    title: "High Success Rate",
    description: "Over 70% of patients experience significant improvement"
  }
];

const BenefitsSection = () => {
  return (
    <section id="benefits" className="py-20 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
            Why Choose <span className="text-accent">TMS Therapy?</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Discover the advantages of TMS therapy and how it can transform your mental health journey.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <div 
                key={index}
                className="bg-background rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-border"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                    <IconComponent className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground leading-tight">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <div className="bg-accent/10 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Ready to Experience the Benefits?
            </h3>
            <p className="text-lg text-muted-foreground mb-6">
              Join thousands who have found relief with TMS therapy at South Texas Mental Health Associates.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;