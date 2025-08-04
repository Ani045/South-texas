import { MapPin, Phone, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-8">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Logo and Info */}
          <div className="space-y-4">
            <img 
              src="/lovable-uploads/65701c86-ff90-484a-a53b-93c6bf036f6c.png" 
              alt="South Texas Mental Health Associates" 
              className="h-12 w-auto bg-white"
            />
            <p className="text-primary-foreground/80 leading-relaxed">
              Leading provider of TMS therapy and mental health services across South Texas. 
              Helping patients find relief from depression with innovative, evidence-based treatments.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#about" className="text-primary-foreground/80 hover:text-accent transition-colors">About TMS</a></li>
              <li><a href="#benefits" className="text-primary-foreground/80 hover:text-accent transition-colors">Benefits</a></li>
              <li><a href="#candidates" className="text-primary-foreground/80 hover:text-accent transition-colors">Am I a Candidate?</a></li>
              <li><a href="#testimonials" className="text-primary-foreground/80 hover:text-accent transition-colors">Patient Stories</a></li>
              <li><a href="#get-started" className="text-primary-foreground/80 hover:text-accent transition-colors">Get Started</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Services</h3>
            <ul className="space-y-2">
              <li><span className="text-primary-foreground/80">TMS Therapy</span></li>
              <li><span className="text-primary-foreground/80">Depression Treatment</span></li>
              <li><span className="text-primary-foreground/80">Mental Health Evaluation</span></li>
              <li><span className="text-primary-foreground/80">Medication Management</span></li>
              <li><span className="text-primary-foreground/80">Therapy Services</span></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Information</h3>
            <div className="space-y-3">
            <div className="flex items-start space-x-3">
  <MapPin className="h-5 w-5 text-accent flex-shrink-0 mt-1" />
  <div className="space-y-2">
    <div>
      <p className="font-medium">Corpus Christi</p>
      <a href="tel:3613561234" className="text-primary-foreground/80 text-sm hover:underline">
        (361) 356-1234
      </a>
    </div>
    <div>
      <p className="font-medium">San Antonio</p>
      <a href="tel:2104687099" className="text-primary-foreground/80 text-sm hover:underline">
        (210) 468-7099
      </a>
    </div>
    <div>
      <p className="font-medium">Edinburg</p>
      <a href="tel:9563292654" className="text-primary-foreground/80 text-sm hover:underline">
        (956) 329-2654
      </a>
    </div>
  </div>
</div>

              
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-accent" />
                <span className="text-primary-foreground/80">info@stmha.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-6 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-primary-foreground/60 text-sm">
              © 2024 South Texas Mental Health Associates. All rig6hts reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-primary-foreground/60 hover:text-accent transition-colors">Privacy Policy</a>
              <a href="#" className="text-primary-foreground/60 hover:text-accent transition-colors">Terms of Service</a>
              <a href="#" className="text-primary-foreground/60 hover:text-accent transition-colors">HIPAA Notice</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;