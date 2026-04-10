import { useState } from "react";
import { ExternalLink, Figma, Palette } from "lucide-react";

import webEcommerce from "@/assets/web-ecommerce.jpg";
import webRealestate from "@/assets/web-realestate.jpg";
import webRestaurant from "@/assets/web-restaurant.jpg";
import webFitness from "@/assets/web-fitness.jpg";
import webTechstartup from "@/assets/web-techstartup.jpg";
import webRetail from "@/assets/web-retail.jpg";

import figmaFintech from "@/assets/figma-fintech-dashboard.jpg";
import figmaFood from "@/assets/figma-food-app.jpg";
import figmaSaas from "@/assets/figma-saas-landing.jpg";
import figmaFitness from "@/assets/figma-fitness-app.jpg";
import figmaElearning from "@/assets/figma-elearning.jpg";
import figmaTravel from "@/assets/figma-travel-app.jpg";

import logoTech from "@/assets/logo-tech.jpg";
import logoFashion from "@/assets/logo-fashion.jpg";
import logoCoffee from "@/assets/logo-coffee.jpg";
import logoGym from "@/assets/logo-gym.jpg";
import logoOrganic from "@/assets/logo-organic.jpg";
import logoRealestate from "@/assets/logo-realestate.jpg";
import logoPhotography from "@/assets/logo-photography.jpg";
import logoMusic from "@/assets/logo-music.jpg";
import logoDental from "@/assets/logo-dental.jpg";
import logoEducation from "@/assets/logo-education.jpg";

const websiteSamples = [
  { title: "GetStall E-Commerce", category: "Ecommerce", image: webEcommerce, liveUrl: "https://getstall.lovable.app" },
  { title: "Luxury Real Estate", category: "Real Estate", image: webRealestate, liveUrl: "https://vrpropertyexpo.com" },
  { title: "Modern Restaurant", category: "Food & Beverage", image: webRestaurant },
  { title: "Fitness Studio", category: "Health & Fitness", image: webFitness },
  { title: "Tech Startup", category: "Technology", image: webTechstartup },
  { title: "E-Commerce Store", category: "Retail", image: webRetail },
];

const figmaDesigns = [
  { title: "FinTech Dashboard", category: "Dashboard Design", image: figmaFintech },
  { title: "Food Delivery App", category: "UI/UX App Design", image: figmaFood },
  { title: "SaaS Landing Page", category: "Landing Page", image: figmaSaas },
  { title: "Health & Fitness App", category: "UI/UX App Design", image: figmaFitness },
  { title: "E-Learning Dashboard", category: "Dashboard Design", image: figmaElearning },
  { title: "Travel Booking App", category: "UI/UX App Design", image: figmaTravel },
];

const logoDesigns = [
  { title: "Tech Startup", category: "Technology", image: logoTech },
  { title: "Fashion Brand", category: "Luxury", image: logoFashion },
  { title: "Coffee Shop", category: "Food & Beverage", image: logoCoffee },
  { title: "Fitness Gym", category: "Health & Fitness", image: logoGym },
  { title: "Organic Foods", category: "Agriculture", image: logoOrganic },
  { title: "Real Estate", category: "Property", image: logoRealestate },
  { title: "Photography Studio", category: "Creative", image: logoPhotography },
  { title: "Music App", category: "Entertainment", image: logoMusic },
];

type TabType = "websites" | "figma" | "logos";

const SampleWorkSection = () => {
  const [activeTab, setActiveTab] = useState<TabType>("websites");

  const tabs = [
    { id: "websites" as TabType, label: "Websites", icon: ExternalLink },
    { id: "figma" as TabType, label: "Figma Designs", icon: Figma },
    { id: "logos" as TabType, label: "Logo Designs", icon: Palette },
  ];

  return (
    <section id="work" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-gold text-sm font-semibold uppercase tracking-wider">workfolio</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-space mt-4 mb-6">
            <span className="text-foreground">Sample Work That</span>
            <br />
            <span className="gradient-text">Speaks for Itself</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Browse through my portfolio of websites, Figma designs, and logo creations for various clients.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? "bg-gold text-primary-foreground shadow-[0_0_20px_hsl(var(--gold)/0.4)]"
                  : "bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground"
              }`}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "websites" && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {websiteSamples.map((sample, index) => {
              const CardWrapper = sample.liveUrl ? 'a' : 'div';
              const cardProps = sample.liveUrl ? { href: sample.liveUrl, target: "_blank", rel: "noopener noreferrer" } : {};
              return (
                <CardWrapper key={index} {...cardProps} className="group relative rounded-2xl overflow-hidden border border-border hover:border-gold/50 transition-all duration-300 cursor-pointer">
                  <img src={sample.image} alt={sample.title} loading="lazy" width={800} height={600} className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <div className="flex items-center justify-between w-full">
                      <div>
                        <span className="text-gold text-sm">{sample.category}</span>
                        <h3 className="text-foreground font-semibold text-lg">{sample.title}</h3>
                      </div>
                      {sample.liveUrl && <ExternalLink className="w-5 h-5 text-gold" />}
                    </div>
                  </div>
                </CardWrapper>
              );
            })}
          </div>
        )}

        {activeTab === "figma" && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {figmaDesigns.map((design, index) => (
              <div key={index} className="group relative rounded-2xl overflow-hidden border border-border hover:border-gold/50 transition-all duration-300">
                <img src={design.image} alt={design.title} loading="lazy" width={800} height={600} className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="flex items-center justify-between w-full">
                    <div>
                      <span className="text-gold text-sm">{design.category}</span>
                      <h3 className="text-foreground font-semibold text-lg">{design.title}</h3>
                    </div>
                    <Figma className="w-5 h-5 text-gold" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "logos" && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {logoDesigns.map((logo, index) => (
              <div key={index} className="group relative aspect-square rounded-2xl overflow-hidden border border-border hover:border-gold/50 transition-all duration-300">
                <img src={logo.image} alt={logo.title} loading="lazy" width={512} height={512} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div>
                    <span className="text-gold text-sm">{logo.category}</span>
                    <h3 className="text-foreground font-semibold text-lg">{logo.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default SampleWorkSection;
