import { ExternalLink, Rocket } from "lucide-react";
import arihant from "@/assets/startup-arihant-paper.png";
import kidsColoring from "@/assets/startup-kids-coloring.png";

const startups = [
  {
    title: "Arihant Tissue Paper",
    tagline: "Premium B2B Tissue Paper Supplier — Udaipur",
    role: "Founder & Operator",
    description:
      "Wholesale premium-quality tissue paper for hotels, restaurants, cafés & corporate offices across Udaipur. Built the brand, website, and WhatsApp-first ordering flow.",
    image: arihant,
    url: "https://arihantpaper.lovable.app/",
    tags: ["B2B Wholesale", "Hospitality", "Udaipur"],
  },
  {
    title: "Kush Art — Kids Coloring Books",
    tagline: "Screen-Free Educational Coloring Books (Ages 3–5)",
    role: "Founder & Operator",
    description:
      "Made-in-India coloring books featuring Hindu Gods, Avatars & Indian mythology. Loved by 500+ parents. Amazon + direct WhatsApp orders, fully self-run.",
    image: kidsColoring,
    url: "https://kidscoloringbook.lovable.app/",
    tags: ["D2C", "Kids & Education", "Amazon Bestseller"],
  },
];

const StartupsSection = () => {
  return (
    <section id="startups" className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 text-gold text-sm font-semibold uppercase tracking-wider">
            <Rocket className="w-4 h-4" /> My Startups
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-space mt-4 mb-6">
            <span className="text-foreground">Startups I Own &</span>{" "}
            <span className="gradient-text">Actively Run</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            I don't just build websites — I build and manage real businesses. Here are the ventures I'm currently running end-to-end.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {startups.map((s, i) => (
            <a
              key={i}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group card-gradient rounded-2xl overflow-hidden border border-border hover:border-gold/60 transition-all duration-300 hover:shadow-[var(--shadow-gold)] flex flex-col"
            >
              <div className="relative overflow-hidden aspect-[16/10] bg-muted">
                <img
                  src={s.image}
                  alt={`${s.title} website preview`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-background/90 backdrop-blur px-3 py-1 rounded-full border border-gold/40 text-xs font-semibold text-gold flex items-center gap-1">
                  <Rocket className="w-3 h-3" /> {s.role}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl md:text-2xl font-bold font-space text-foreground group-hover:text-gold transition-colors">
                  {s.title}
                </h3>
                <p className="text-gold text-sm mt-1 font-medium">{s.tagline}</p>
                <p className="text-muted-foreground text-sm mt-3 flex-1">{s.description}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {s.tags.map((t) => (
                    <span key={t} className="text-xs px-3 py-1 rounded-full bg-secondary text-muted-foreground border border-border">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold">
                  Visit Live Site <ExternalLink className="w-4 h-4" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StartupsSection;