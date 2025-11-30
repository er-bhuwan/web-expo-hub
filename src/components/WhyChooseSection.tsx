import { Zap, Sparkles, DollarSign, Award, HeartHandshake, Shield } from "lucide-react";

const reasons = [
  {
    icon: Zap,
    title: "Fast Delivery",
    description: "Get your project delivered in just 24-48 hours. No long waiting times.",
    highlight: "24-48 hrs",
  },
  {
    icon: Sparkles,
    title: "AI-Enhanced Quality",
    description: "Leverage cutting-edge AI tools for superior content and design quality.",
    highlight: "AI Powered",
  },
  {
    icon: DollarSign,
    title: "Affordable Pricing",
    description: "Premium quality services at prices that fit your budget.",
    highlight: "Best Value",
  },
  {
    icon: Award,
    title: "100% Satisfaction",
    description: "I ensure you're completely satisfied with the final deliverables.",
    highlight: "Guaranteed",
  },
  {
    icon: HeartHandshake,
    title: "Free Support & Revisions",
    description: "Get free support and unlimited revisions until you're happy.",
    highlight: "Unlimited",
  },
  {
    icon: Shield,
    title: "Trusted by Industry Leaders",
    description: "Property developers and brands trust me with their digital presence.",
    highlight: "50+ Clients",
  },
];

const WhyChooseSection = () => {
  return (
    <section className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-gold text-sm font-semibold uppercase tracking-wider">Why Me</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-space mt-4 mb-6">
            <span className="text-foreground">Why Businesses</span>
            <br />
            <span className="gradient-text">Choose to Work With Me</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            I combine speed, quality, and affordability to deliver exceptional digital solutions that help your business grow.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="group relative card-gradient border border-border rounded-2xl p-6 md:p-8 hover:border-gold/50 transition-all duration-300 hover:shadow-[0_0_30px_hsl(var(--gold)/0.15)] overflow-hidden"
            >
              {/* Highlight Badge */}
              <div className="absolute top-4 right-4 bg-gold/10 text-gold text-xs font-semibold px-3 py-1 rounded-full">
                {reason.highlight}
              </div>

              <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                <reason.icon className="w-7 h-7 text-gold" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-gold transition-colors">
                {reason.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
