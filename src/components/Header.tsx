import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navLinks = [{
    href: "#home",
    label: "Home"
  }, {
    href: "#services",
    label: "Services"
  }, {
    href: "#problems",
    label: "Solutions"
  }, {
    href: "#work",
    label: "Portfolio"
  }, {
    href: "#testimonials",
    label: "Reviews"
  }, {
    href: "#packages",
    label: "Packages"
  }, {
    href: "#consultation",
    label: "Consult"
  }];
  return <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-dark via-gold to-gold-light flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">W</span>
            </div>
            <div>
              <span className="font-space font-bold text-foreground text-lg">WebExpo</span>
              <p className="text-muted-foreground text-xs">Digital Solutions</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map(link => <a key={link.href} href={link.href} className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium">
                {link.label}
              </a>)}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <span className="text-muted-foreground text-sm flex items-center gap-2">
              <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
              Trusted by 50+ Brands
            </span>
            <a href="#consultation">
              <Button variant="gold" size="sm">
                Video Consultation
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-foreground" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && <div className="md:hidden py-4 border-t border-border/50">
            <nav className="flex flex-col gap-4">
              {navLinks.map(link => <a key={link.href} href={link.href} className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium" onClick={() => setMobileMenuOpen(false)}>
                  {link.label}
                </a>)}
              <a href="#consultation" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="gold" size="sm" className="mt-2">
                  Book Consultation
                </Button>
              </a>
            </nav>
          </div>}
      </div>
    </header>;
};
export default Header;