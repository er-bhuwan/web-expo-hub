import { TrendingDown, Clock, Search, Smartphone, MessageSquareOff, BadgeDollarSign } from "lucide-react";

const problems = [
  {
    icon: TrendingDown,
    problem: "Low online visibility & no leads",
    solution: "AI-powered SEO + lead-capturing landing pages that rank on Google",
  },
  {
    icon: Clock,
    problem: "Website projects take months",
    solution: "We deliver fully-launched websites in just 24-48 hours",
  },
  {
    icon: Search,
    problem: "Not ranking in Udaipur / local searches",
    solution: "Local SEO setup with Google Business Profile + location keywords",
  },
  {
    icon: Smartphone,
    problem: "Outdated, non-mobile design",
    solution: "Modern, fully responsive websites optimized for every device",
  },
  {
    icon: MessageSquareOff,
    problem: "Missed customer enquiries",
    solution: "AI chatbot + WhatsApp integration that captures leads 24/7",
  },
  {
    icon: BadgeDollarSign,
    problem: "Agencies charging too much",
    solution: "Premium quality at affordable, transparent package pricing",
  },
];

const ProblemsSolvedSection = () => {
  return (
    <section id="problems" className="py-20 md:py-28 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <span className="text-gold text-sm font-semibold uppercase tracking-wider">Problems We Solve</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-space mt-4 mb-6">
            <span className="text-foreground">Stuck Growing Online?</span>
            <br />
            <span className="gradient-text">We Fix What's Holding You Back</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Common challenges Udaipur businesses face — and how our AI-powered solutions solve them.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((p, i) => (
            <div
              key={i}
              className="card-gradient border border-border rounded-2xl p-6 hover:border-gold/50 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center mb-4">
                <p.icon className="w-6 h-6 text-destructive" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{p.problem}</h3>
              <div className="border-t border-border pt-3 mt-3">
                <p className="text-sm text-gold font-semibold mb-1">Our Solution</p>
                <p className="text-muted-foreground text-sm">{p.solution}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#consultation"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-gold-dark via-gold to-gold-light text-primary-foreground font-bold px-8 py-4 rounded-xl hover:shadow-[0_0_30px_hsl(var(--gold)/0.5)] transition-all duration-300 hover:scale-105"
          >
            Get Your Free Website Audit
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProblemsSolvedSection;