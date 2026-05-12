import { Check, Zap, Instagram, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

const packages = [
  {
    icon: Zap,
    name: "Starter — 48-Hour Website",
    price: "$499",
    priceInr: "₹14,999",
    delivery: "48 hours",
    features: [
      "Fully responsive website",
      "AI-written content (Home, About, Services, Contact)",
      "Mobile-friendly layout",
      "WhatsApp click-to-chat button",
      "Google Maps integration",
      "5 professional images",
      "SEO keywords added",
      "1 Month free support",
    ],
    perfectFor: "Local businesses, startups, real estate, coaches, freelancers, eCommerce, salons, restaurants.",
    popular: true,
  },
  {
    icon: Instagram,
    name: "Business — Social Media Growth",
    price: "$350–$700",
    priceInr: "₹9,999 – ₹19,999",
    delivery: "30 days",
    features: [
      "30 branded Instagram/Facebook posts",
      "15 high-quality Reels",
      "Captions + Hashtags AI-optimized",
      "Weekly content calendar",
      "Page setup/optimization",
      "Brand theme + color palette",
      "Canva editable files",
    ],
    perfectFor: "Businesses trying to grow brand visibility and drive sales.",
    popular: false,
  },
  {
    icon: Home,
    name: "Premium — Real Estate Virtual Showcase",
    price: "$800–$1,500",
    priceInr: "₹24,999 – ₹49,999",
    delivery: "5-7 days",
    features: [
      "Virtual tour of the property (VR)",
      "Lead-generating landing page/mini website",
      "Gallery + property highlights",
      "AI-written property description",
      "10 property social media posts",
      "Branding overlay",
      "WhatsApp lead button",
    ],
    perfectFor: "Real estate developers, builders, agents.",
    popular: false,
  },
];

const PackagesSection = () => {
  return (
    <section id="packages" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-gold text-sm font-semibold uppercase tracking-wider">Pricing</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-space mt-4 mb-6">
            <span className="text-foreground">Packages Designed for</span>
            <br />
            <span className="gradient-text">Your Business Growth</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Choose a package that fits your needs. All packages include premium quality deliverables and dedicated support.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative card-gradient border rounded-2xl p-6 md:p-8 transition-all duration-300 hover:shadow-[0_0_40px_hsl(var(--gold)/0.2)] ${
                pkg.popular
                  ? "border-gold shadow-[0_0_30px_hsl(var(--gold)/0.15)]"
                  : "border-border hover:border-gold/50"
              }`}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-gold-dark via-gold to-gold-light text-primary-foreground text-sm font-bold px-6 py-2 rounded-full">
                  Most Popular
                </div>
              )}

              {/* Header */}
              <div className="flex items-center gap-4 mb-6 pt-2">
                <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center">
                  <pkg.icon className="w-7 h-7 text-gold" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{pkg.name}</h3>
                  <p className="text-muted-foreground text-sm">Delivery: {pkg.delivery}</p>
                </div>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="text-3xl font-bold gradient-text">{pkg.price}</div>
                <div className="text-muted-foreground text-sm">{pkg.priceInr}</div>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-6">
                {pkg.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                    <span className="text-muted-foreground text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Perfect For */}
              <div className="bg-secondary/50 rounded-xl p-4 mb-6">
                <p className="text-xs text-muted-foreground">
                  <span className="text-foreground font-semibold">Perfect For:</span> {pkg.perfectFor}
                </p>
              </div>

              {/* CTA */}
              <Button
                variant={pkg.popular ? "gold" : "goldOutline"}
                className="w-full"
                asChild
              >
                <a href="#consultation">Get Started</a>
              </Button>
            </div>
          ))}
        </div>

        {/* Custom Package Note */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground">
            Need a custom package? <a href="#consultation" className="text-gold hover:underline font-semibold">Contact me</a> for a personalized quote.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PackagesSection;
