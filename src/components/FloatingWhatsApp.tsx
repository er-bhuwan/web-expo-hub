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
      className="hidden md:flex fixed bottom-24 right-6 z-40 items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 shadow-lg shadow-[#25D366]/30 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#25D366]/40"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="h-6 w-6 text-white" fill="currentColor" />
      <span className="text-sm font-semibold text-white">Chat with me</span>
    </a>
  );
};

export default FloatingWhatsApp;
