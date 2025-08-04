import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Phone, MapPin, Clock } from "lucide-react";
import { useState } from "react";

const GetStartedSection = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    
    // Create mailto link with form data
    const subject = encodeURIComponent('Free TMS Consultation Request');
    const body = encodeURIComponent(`
Name: ${formData.firstName} 
Email: ${formData.email}
Phone: ${formData.phone}
Message: ${formData.message}
    `.trim());
    
    window.location.href = `mailto:info@stmha.com?subject=${subject}&body=${body}`;
    
    // Reset form
    setFormData({
      firstName: '',
      email: '',
      phone: '',
      message: ''
    });
    
    alert('Thank you! Your consultation request has been prepared. Your email client should open now.');
  };

  const handlePhoneCall = (number: string) => {
    window.location.href = `tel:${number}`;
  };

  const handleEmail = () => {
    window.location.href = 'mailto:info@stmha.com';
  };

  return (
    <section id="get-started" className="py-10 bg-gradient-to-br from-accent/5 to-accent/10">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
              Ready to <span className="text-accent">Find Relief</span> with TMS?
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Take the first step towards better mental health. Schedule your free consultation today 
              and discover if TMS therapy is right for you.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-background rounded-2xl p-8 shadow-lg border border-border">
              <h3 className="text-2xl font-bold text-foreground mb-6">
                Schedule Your Free Consultation
              </h3>
              
              <form className="space-y-4" onSubmit={handleSubmit}>
               
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input 
                      id="firstName" 
                      placeholder="Enter your first name" 
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      required
                    />
                  </div>
               
         
                
                <div className="space-y-4">
                  <Label htmlFor="email">Email Address</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="Enter your email" 
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    required
                  />
                </div>
                
                <div className="space-y-4">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input 
                    id="phone" 
                    type="tel" 
                    placeholder="Enter your phone number" 
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    required
                  />
                </div>
                
               
                
                <div className="space-y-4">
                  <Label htmlFor="message">How can we help you? (Optional)</Label>
                  <Textarea 
                    id="message" 
                    placeholder="Tell us about your current situation or any questions you have..."
                    rows={4}
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                  />
                </div>
                
                <Button type="submit" variant="cta" size="sm" className="w-full text-sm py-3 h-auto my-3">
                  Schedule My Free Consultation
                </Button>
                
                <p className="text-sm text-muted-foreground text-center mt-6 my-3">
                  By submitting this form, you consent to receive communications about TMS therapy from 
                  South Texas Mental Health Associates. Your information is kept confidential.
                </p>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div className="bg-background rounded-2xl p-8 shadow-lg border border-border">
                <h3 className="text-2xl font-bold text-foreground mb-6">
                  Contact Us Directly
                </h3>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <Phone className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Call Us</h4>
                      <div className="space-y-1 text-muted-foreground">
                        <button 
                          onClick={() => handlePhoneCall('+13613561234')} 
                          className="block hover:text-accent transition-colors text-left"
                        >
                          Corpus Christi: <span className="font-medium">(361) 356-1234</span>
                        </button>
                        <button 
                          onClick={() => handlePhoneCall('+12104687099')} 
                          className="block hover:text-accent transition-colors text-left"
                        >
                          San Antonio: <span className="font-medium">(210) 468-7099</span>
                        </button>
                        <button 
                          onClick={() => handlePhoneCall('+19563292654')} 
                          className="block hover:text-accent transition-colors text-left"
                        >
                          Edinburg: <span className="font-medium">(956) 329-2654</span>
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <MapPin className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Email</h4>
                      <button 
                        onClick={handleEmail} 
                        className="text-muted-foreground hover:text-accent transition-colors"
                      >
                        info@stmha.com
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <Clock className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Office Hours</h4>
                      <div className="space-y-1 text-muted-foreground">
                        <p>Monday - Friday: 8:00 AM - 6:00 PM</p>
                        <p>Saturday: 9:00 AM - 1:00 PM</p>
                        <p>Sunday: Closed</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-accent text-accent-foreground rounded-2xl p-8">
                <h3 className="text-xl font-bold mb-4">
                  Why Choose South Texas Mental Health Associates?
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-accent-foreground" />
                    <span>Board-certified psychiatrists</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-accent-foreground" />
                    <span>Latest TMS technology</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-accent-foreground" />
                    <span>Personalized treatment plans</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-accent-foreground" />
                    <span>Comfortable, welcoming environment</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetStartedSection;
