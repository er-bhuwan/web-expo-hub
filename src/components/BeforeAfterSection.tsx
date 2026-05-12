import { ArrowRight, TrendingUp } from "lucide-react";

const cases = [
  {
    client: "VR Property Expo",
    industry: "Real Estate · Udaipur",
    before: "Static brochure site, 5 enquiries/month, no online property previews.",
    after: "VR property tours + AI-written listings → 45+ qualified enquiries/month.",
    metric: "+800%",
    metricLabel: "monthly leads",
  },
  {
    client: "GetStall",
    industry: "E-commerce",
    before: "Slow Shopify-style store, 2% checkout completion, no brand identity.",
    after: "Custom AI-built store + branding kit + reels → 7.4% checkout rate.",
    metric: "3.7×",
    metricLabel: "conversion rate",
  },
  {
    client: "Local Boutique",
    industry: "Retail · Udaipur",
    before: "Only Instagram, no website, walk-in dependent customers.",
    after: "48-hour website + WhatsApp catalog + local SEO → daily online orders.",
    metric: "+62%",
    metricLabel: "monthly revenue",
  },
];

const BeforeAfterSection = () => {
  return (
    <section id="results" className="py-20 md:py-28 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <span className="text-gold text-sm font-semibold uppercase tracking-wider">Before vs After</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-space mt-4 mb-6">
            <span className="text-foreground">Real Results From</span>
            <br />
            <span className="gradient-text">Real Clients</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            See the measurable transformation our clients have achieved with WebExpo.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {cases.map((c, i) => (
            <div
              key={i}
              className="card-gradient border border-border rounded-2xl p-6 hover:border-gold/50 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="text-foreground font-semibold text-lg">{c.client}</h3>
                  <p className="text-muted-foreground text-xs">{c.industry}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-gold font-bold text-2xl">
                    <TrendingUp className="w-5 h-5" />
                    {c.metric}
                  </div>
                  <p className="text-muted-foreground text-xs">{c.metricLabel}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-destructive/5 border border-destructive/20 rounded-xl p-4">
                  <p className="text-destructive text-xs font-semibold uppercase mb-1">Before</p>
                  <p className="text-muted-foreground text-sm">{c.before}</p>
                </div>

                <div className="flex justify-center">
                  <ArrowRight className="w-5 h-5 text-gold" />
                </div>

                <div className="bg-gold/5 border border-gold/30 rounded-xl p-4">
                  <p className="text-gold text-xs font-semibold uppercase mb-1">After</p>
                  <p className="text-foreground text-sm">{c.after}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BeforeAfterSection;