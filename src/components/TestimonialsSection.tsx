import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah M.",
    age: "32",
    location: "Corpus Christi, TX",
    quote: "After years of struggling with depression and trying multiple medications, TMS was a game-changer. I finally feel like myself again.",
    rating: 5,
    result: "70% improvement in depression symptoms"
  },
  {
    name: "Michael R.",
    age: "45", 
    location: "San Antonio, TX",
    quote: "I was skeptical at first, but TMS therapy gave me my life back. No side effects, and I could continue working throughout treatment.",
    rating: 5,
    result: "Medication-free for 8 months"
  },
  {
    name: "Linda K.",
    age: "28",
    location: "Edinburg, TX", 
    quote: "The staff at South Texas Mental Health Associates made me feel comfortable every step of the way. TMS worked when nothing else did.",
    rating: 5,
    result: "Significant mood improvement in 4 weeks"
  }
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
            Real Stories, <span className="text-accent">Real Results</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Hear from patients who have transformed their lives with TMS therapy at South Texas Mental Health Associates.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-background rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-border relative"
            >
              <Quote className="h-8 w-8 text-accent/30 absolute top-6 right-6" />
              
              <div className="space-y-6">
                <div className="flex items-center space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>

                <p className="text-foreground text-lg leading-relaxed italic">
                  "{testimonial.quote}"
                </p>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-foreground">
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Age {testimonial.age} • {testimonial.location}
                      </p>
                    </div>
                  </div>
                  
                  <div className="bg-accent/10 rounded-lg p-3 mt-4">
                    <p className="text-sm font-medium text-accent">
                      Result: {testimonial.result}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="bg-background rounded-2xl p-8 max-w-2xl mx-auto shadow-lg border border-border">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Join Our Success Stories
            </h3>
            <p className="text-lg text-muted-foreground mb-6">
              Over 85% of our TMS patients experience significant improvement in their depression symptoms.
            </p>
            <div className="flex items-center justify-center space-x-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-6 w-6 fill-accent text-accent" />
              ))}
              <span className="ml-2 text-lg font-semibold text-foreground">4.9/5</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Average patient rating based on 200+ reviews
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;