import { Button } from "@/components/ui/button";
import { Sparkles, Star, MessageCircle, Search } from "lucide-react";
import profileImage from "@/assets/bhuwan-sharma.jpg";
const HeroSection = () => {
  const stats = [{
    value: "50+",
    label: "Happy Clients"
  }, {
    value: "100+",
    label: "Projects Done"
  }, {
    value: "48hrs",
    label: "Delivery"
  }, {
    value: "5★",
    label: "Reviews"
  }];
  return <section id="home" className="min-h-screen hero-bg pt-24 md:pt-32 pb-16 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gold/3 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-slide-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-secondary/50 border border-border rounded-full px-4 py-2 mb-6">
              <Sparkles className="w-4 h-4 text-gold" />
              <span className="text-muted-foreground text-sm">Trusted by Clients & Brands</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold font-space leading-tight mb-6">
              <span className="text-foreground">Website Developer & AI Automation Expert in Udaipur —</span>
              <br />
              <span className="gradient-text">AI-Powered Website Design, Branding & Digital Marketing Solutions</span>
            </h1>

            {/* Description */}
            <p className="text-muted-foreground text-lg md:text-xl leading-relaxed mb-8 max-w-xl">
              Hi, I'm <span className="text-foreground font-semibold">Bhuwan Sharma</span>, founder of WebExpo & VR Property Expo.
              I help businesses grow digitally using AI-powered website design, logo branding kits, and marketing content — delivered in 48 hours, affordable, and professional.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-6 md:gap-8 mb-8">
              {stats.map((stat, index) => <div key={index} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-muted-foreground text-sm">{stat.label}</div>
                </div>)}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3">
              <Button variant="hero" asChild>
                <a href="#consultation">
                  <Star className="w-5 h-5" />
                  Book Free Consultation
                </a>
              </Button>
              <Button variant="heroOutline" asChild>
                <a
                  href="https://wa.me/917597347677?text=Hi!%20I'd%20like%20a%20free%20website%20audit."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp Now
                </a>
              </Button>
              <Button variant="goldOutline" size="lg" asChild>
                <a href="#consultation">
                  <Search className="w-5 h-5" />
                  Get Free Website Audit
                </a>
              </Button>
            </div>
          </div>

          {/* Right Content - Profile Image */}
          <div className="flex justify-center lg:justify-center animate-fade-in">
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gold/20 rounded-full blur-3xl scale-90" />
              
              {/* Profile Ring */}
              <div className="profile-ring rounded-full animate-float relative z-10">
                <img src={profileImage} alt="Bhuwan Sharma - Founder of WebExpo" className="w-72 h-72 md:w-96 md:h-96 rounded-full object-cover" />
              </div>

              {/* Floating Badge */}
              <div className="absolute bottom-12 -right-4 bg-card border border-border rounded-xl px-4 py-2 shadow-lg animate-pulse-glow z-20">
                <span className="text-foreground font-semibold text-sm">Founder & CEO</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default HeroSection;