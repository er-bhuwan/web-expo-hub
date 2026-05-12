import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Mehta",
    role: "Owner, VR Property Expo",
    location: "Udaipur",
    rating: 5,
    text: "WebExpo delivered our real estate website in 48 hours. Lead enquiries jumped 3x in the first month. Highly recommended!",
  },
  {
    name: "Priya Sharma",
    role: "Founder, Boutique Studio",
    location: "Udaipur",
    rating: 5,
    text: "Bhuwan understood our brand instantly. The logo, branding kit and Instagram content has completely transformed our online presence.",
  },
  {
    name: "Anil Choudhary",
    role: "Restaurant Owner",
    location: "Jaipur",
    rating: 5,
    text: "Affordable, fast and professional. Our new website with online ordering brings in daily orders. Best decision for my business.",
  },
  {
    name: "Sneha Patel",
    role: "Fitness Coach",
    location: "Mumbai",
    rating: 5,
    text: "The AI-built landing page converts like crazy. Got 40+ leads in the first week. WebExpo really delivers what they promise.",
  },
  {
    name: "Vikram Singh",
    role: "Real Estate Developer",
    location: "Udaipur",
    rating: 5,
    text: "VR property tours were a game-changer for us. Buyers shortlist before even visiting. Zero regrets working with WebExpo.",
  },
  {
    name: "Neha Kapoor",
    role: "Coach & Consultant",
    location: "Delhi",
    rating: 5,
    text: "From zero online presence to a fully branded website + content engine in a week. Quality is incredible at this price point.",
  },
];

const trustLogos = [
  "VR Property Expo",
  "GetStall",
  "Udaipur Realty",
  "BrandLab",
  "FitNest",
  "TasteHub",
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <span className="text-gold text-sm font-semibold uppercase tracking-wider">Client Love</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-space mt-4 mb-6">
            <span className="text-foreground">Trusted by 50+ Brands</span>
            <br />
            <span className="gradient-text">Across India & Globally</span>
          </h2>

          {/* Google Rating */}
          <div className="inline-flex items-center gap-3 mt-4 bg-card border border-border rounded-full px-5 py-2">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-gold fill-gold" />
              ))}
            </div>
            <span className="text-foreground font-semibold text-sm">5.0</span>
            <span className="text-muted-foreground text-sm">· 50+ Google Reviews</span>
          </div>
        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="card-gradient border border-border rounded-2xl p-6 hover:border-gold/50 transition-all duration-300 relative"
            >
              <Quote className="w-8 h-8 text-gold/30 absolute top-4 right-4" />
              <div className="flex items-center gap-1 mb-3">
                {[...Array(t.rating)].map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 text-gold fill-gold" />
                ))}
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">"{t.text}"</p>
              <div className="border-t border-border pt-4">
                <p className="text-foreground font-semibold text-sm">{t.name}</p>
                <p className="text-muted-foreground text-xs">{t.role} · {t.location}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Client logos */}
        <div>
          <p className="text-center text-muted-foreground text-sm uppercase tracking-wider mb-6">Trusted By</p>
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8">
            {trustLogos.map((logo, i) => (
              <div
                key={i}
                className="px-5 py-3 rounded-xl bg-secondary/50 border border-border text-muted-foreground font-space font-semibold text-sm md:text-base hover:text-gold hover:border-gold/40 transition-all"
              >
                {logo}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;