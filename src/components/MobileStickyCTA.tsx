import { Phone, MessageCircle, Sparkles } from "lucide-react";

const MobileStickyCTA = () => {
  const phone = "917597347677";
  const wa = `https://wa.me/${phone}?text=${encodeURIComponent("Hi! I'd like a free website audit.")}`;
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-lg border-t border-border shadow-[0_-4px_20px_rgba(0,0,0,0.4)]">
      <div className="grid grid-cols-3 gap-2 p-2">
        <a
          href={`tel:+${phone}`}
          className="flex flex-col items-center justify-center gap-1 py-2 rounded-lg bg-secondary text-foreground text-xs font-semibold"
          aria-label="Call Now"
        >
          <Phone className="w-4 h-4 text-gold" />
          Call Now
        </a>
        <a
          href="#consultation"
          className="flex flex-col items-center justify-center gap-1 py-2 rounded-lg bg-gradient-to-r from-gold-dark via-gold to-gold-light text-primary-foreground text-xs font-bold"
          aria-label="Get Free Audit"
        >
          <Sparkles className="w-4 h-4" />
          Free Audit
        </a>
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 py-2 rounded-lg bg-[#25D366] text-white text-xs font-semibold"
          aria-label="WhatsApp Now"
        >
          <MessageCircle className="w-4 h-4" fill="currentColor" />
          WhatsApp
        </a>
      </div>
    </div>
  );
};

export default MobileStickyCTA;