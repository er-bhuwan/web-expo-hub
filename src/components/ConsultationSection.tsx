import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Video, MessageSquare, Send, User, Mail, Phone, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// CONFIGURATION - Replace these with your actual values
const GOOGLE_SCRIPT_URL = ""; // Your Google Apps Script Web App URL
const WHATSAPP_NUMBER = "917597347677"; // Your WhatsApp number

const ConsultationSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: ""
  });

  const sendToGoogleSheets = async () => {
    if (!GOOGLE_SCRIPT_URL) {
      console.log("Google Script URL not configured");
      return;
    }
    
    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          timestamp: new Date().toISOString()
        }),
      });
    } catch (error) {
      console.error("Error sending to Google Sheets:", error);
    }
  };

  const sendToWhatsApp = () => {
    if (!WHATSAPP_NUMBER) {
      console.log("WhatsApp number not configured");
      return;
    }

    const message = `🔔 *New Consultation Request*
    
👤 *Name:* ${formData.name}
📧 *Email:* ${formData.email}
📱 *Phone:* ${formData.phone}
🎯 *Service:* ${formData.service}
💬 *Message:* ${formData.message}

📅 *Submitted:* ${new Date().toLocaleString()}`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Send to Google Sheets
      await sendToGoogleSheets();
      
      // Send to WhatsApp
      sendToWhatsApp();

      toast({
        title: "Consultation Request Sent!",
        description: "I'll get back to you within 24 hours."
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        message: ""
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  const features = [{
    icon: Video,
    text: "1-on-1 Video Call"
  }, {
    icon: Clock,
    text: "30-minute Session"
  }, {
    icon: Calendar,
    text: "Flexible Scheduling"
  }, {
    icon: MessageSquare,
    text: "Free Follow-up"
  }];
  return <section id="consultation" className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <span className="text-gold text-sm font-semibold uppercase tracking-wider">Book Now</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-space mt-4 mb-6">
              <span className="text-foreground">Get a Free</span>
              <br />
              <span className="gradient-text">Strategy Consultation</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Let's discuss your business goals and create a customized digital strategy that drives results. Book your free consultation today.
            </p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => {
                if (feature.text === "1-on-1 Video Call") {
                  return (
                    <a 
                      key={index} 
                      href="https://call.whatsapp.com/video/qD0vCiZUvL3gytZGZlxZmc" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 bg-card border border-border rounded-xl p-4 hover:border-gold/50 hover:bg-card/80 transition-all duration-300"
                    >
                      <feature.icon className="w-6 h-6 text-gold" />
                      <span className="text-foreground text-sm font-medium">{feature.text}</span>
                    </a>
                  );
                }
                return (
                  <div key={index} className="flex items-center gap-3 bg-card border border-border rounded-xl p-4">
                    <feature.icon className="w-6 h-6 text-gold" />
                    <span className="text-foreground text-sm font-medium">{feature.text}</span>
                  </div>
                );
              })}
            </div>

            {/* Trust Badge */}
            <div className="gradient-border rounded-xl p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
                  <span className="text-gold font-bold text-lg">200+</span>
                </div>
                <div>
                  <p className="text-foreground font-semibold">Successful Consultations</p>
                  <p className="text-muted-foreground text-sm">Helping businesses grow digitally</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Form */}
          <div className="card-gradient border border-border rounded-2xl p-6 md:p-8">
            <h3 className="text-xl font-semibold text-foreground mb-6">Request Your Free Consultation</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input type="text" placeholder="Your Name" required value={formData.name} onChange={e => setFormData({
                ...formData,
                name: e.target.value
              })} className="w-full bg-secondary border border-border rounded-xl py-4 pl-12 pr-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors" />
              </div>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input type="email" placeholder="Email Address" required value={formData.email} onChange={e => setFormData({
                ...formData,
                email: e.target.value
              })} className="w-full bg-secondary border border-border rounded-xl py-4 pl-12 pr-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors" />
              </div>

              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input type="tel" placeholder="Phone Number (WhatsApp)" value={formData.phone} onChange={e => setFormData({
                ...formData,
                phone: e.target.value
              })} className="w-full bg-secondary border border-border rounded-xl py-4 pl-12 pr-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors" />
              </div>

              <select required value={formData.service} onChange={e => setFormData({
              ...formData,
              service: e.target.value
            })} className="w-full bg-secondary border border-border rounded-xl py-4 px-4 text-foreground focus:outline-none focus:border-gold transition-colors">
                <option value="" className="text-muted-foreground">Select Service</option>
                <option value="website">48-Hour Website</option>
                <option value="social">Social Media Pack</option>
                <option value="realestate">Real Estate Virtual Tour</option>
                <option value="branding">Branding Kit</option>
                <option value="other">Other / Custom</option>
              </select>

              <textarea placeholder="Tell me about your project..." rows={4} value={formData.message} onChange={e => setFormData({
              ...formData,
              message: e.target.value
            })} className="w-full bg-secondary border border-border rounded-xl py-4 px-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors resize-none" />

              <Button variant="gold" className="w-full" size="xl" type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Send className="w-5 h-5" />
                )}
                {isSubmitting ? "Sending..." : "Book Free Consultation"}
              </Button>

              <p className="text-center text-muted-foreground text-sm">
                I'll respond within 24 hours. No spam, ever.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>;
};
export default ConsultationSection;