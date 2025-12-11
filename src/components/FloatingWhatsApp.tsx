import { MessageCircle } from "lucide-react";

const FloatingWhatsApp = () => {
  const phoneNumber = "917597347677";
  const message = encodeURIComponent("Hi! I'm interested in your digital services. Can we chat?");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-gold to-gold/80 shadow-lg shadow-gold/30 transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-gold/40 animate-pulse-glow md:h-16 md:w-16"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="h-7 w-7 text-navy md:h-8 md:w-8" fill="currentColor" />
    </a>
  );
};

export default FloatingWhatsApp;
