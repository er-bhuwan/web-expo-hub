import { Globe, Instagram, Palette, Home, Target, FileText, Headphones, Video } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "48-Hour Website Creation",
    description: "Professional, responsive websites built in just 48 hours with AI-powered content and SEO optimization.",
  },
  {
    icon: Instagram,
    title: "Social Media Content + Reels",
    description: "Eye-catching posts and engaging reels that boost your brand visibility and drive engagement.",
  },
  {
    icon: Palette,
    title: "Branding Kits",
    description: "Complete branding packages including logos, templates, color palettes, and brand guidelines.",
  },
  {
    icon: Home,
    title: "Real Estate Virtual Tours",
    description: "Immersive VR property showcases that help sell properties faster with stunning virtual experiences.",
  },
  {
    icon: Target,
    title: "Lead-Generating Landing Pages",
    description: "High-converting landing pages designed to capture leads and grow your customer base.",
  },
  {
    icon: FileText,
    title: "Content Writing & SEO",
    description: "AI-enhanced content creation with SEO optimization to rank higher and attract more visitors.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-gold text-sm font-semibold uppercase tracking-wider">What I Offer</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-space mt-4 mb-6">
            <span className="text-foreground">Digital Services That</span>
            <br />
            <span className="gradient-text">Drive Real Results</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From websites to virtual tours, I provide end-to-end digital solutions to help your business stand out and succeed online.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group card-gradient border border-border rounded-2xl p-6 md:p-8 hover:border-gold/50 transition-all duration-300 hover:shadow-[0_0_30px_hsl(var(--gold)/0.15)]"
            >
              <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                <service.icon className="w-7 h-7 text-gold" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-gold transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Global Service Banner */}
        <div className="mt-16 gradient-border rounded-2xl p-8 md:p-12 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Headphones className="w-8 h-8 text-gold" />
            <h3 className="text-2xl md:text-3xl font-bold text-foreground">Global Tech Consultation</h3>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-6">
            Get expert guidance on digital strategy, technology stack, and business growth. Book a personalized consultation session with me.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://call.whatsapp.com/video/qD0vCiZUvL3gytZGZlxZmc"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-gold-dark via-gold to-gold-light text-primary-foreground font-bold px-8 py-4 rounded-xl hover:shadow-[0_0_30px_hsl(var(--gold)/0.5)] transition-all duration-300 hover:scale-105"
            >
              <Video className="w-5 h-5" />
              Start Video Consultation
            </a>
            <a
              href="https://call.whatsapp.com/video/qD0vCiZUvL3gytZGZlxZmc"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-gold text-gold font-bold px-8 py-4 rounded-xl hover:bg-gold/10 transition-all duration-300"
            >
              <Headphones className="w-5 h-5" />
              Book Appointment
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
