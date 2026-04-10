import { useState } from "react";
import { ExternalLink, Instagram, Video, Figma } from "lucide-react";
const websiteSamples = [{
  title: "GetStall E-Commerce",
  category: "Ecommerce",
  image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
  liveUrl: "https://getstall.lovable.app"
}, {
  title: "Luxury Real Estate",
  category: "Real Estate",
  image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
  liveUrl: "https://vrpropertyexpo.com"
}, {
  title: "Modern Restaurant",
  category: "Food & Beverage",
  image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80"
}, {
  title: "Fitness Studio",
  category: "Health & Fitness",
  image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80"
}, {
  title: "Tech Startup",
  category: "Technology",
  image: "https://images.unsplash.com/photo-1497215842964-222b430dc094?w=800&q=80"
}, {
  title: "E-Commerce Store",
  category: "Retail",
  image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&q=80"
}];
const instagramPosts = ["https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=400&q=80", "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?w=400&q=80", "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&q=80", "https://images.unsplash.com/photo-1557838923-2985c318be48?w=400&q=80", "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=400&q=80", "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400&q=80", "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80", "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=400&q=80"];
const figmaDesigns = [{
  title: "FinTech Dashboard",
  category: "Dashboard Design",
  image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"
}, {
  title: "Food Delivery App",
  category: "UI/UX App Design",
  image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80"
}, {
  title: "SaaS Landing Page",
  category: "Landing Page",
  image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80"
}, {
  title: "Health & Fitness App",
  category: "UI/UX App Design",
  image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80"
}, {
  title: "E-Learning Dashboard",
  category: "Dashboard Design",
  image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&q=80"
}, {
  title: "Travel Booking App",
  category: "UI/UX App Design",
  image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80"
}];
const reelThumbnails = ["https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=400&q=80", "https://images.unsplash.com/photo-1533750516457-a7f992034fec?w=400&q=80", "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=400&q=80", "https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=400&q=80", "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&q=80", "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80"];
type TabType = "websites" | "posts" | "reels" | "figma";
const SampleWorkSection = () => {
  const [activeTab, setActiveTab] = useState<TabType>("websites");
  const tabs = [{
    id: "websites" as TabType,
    label: "Websites",
    icon: ExternalLink
  }, {
    id: "posts" as TabType,
    label: "Instagram Posts",
    icon: Instagram
  }, {
    id: "reels" as TabType,
    label: "Reels",
    icon: Video
  }, {
    id: "figma" as TabType,
    label: "Figma Designs",
    icon: Figma
  }];
  return <section id="work" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-gold text-sm font-semibold uppercase tracking-wider">workfolio</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-space mt-4 mb-6">
            <span className="text-foreground">Sample Work That</span>
            <br />
            <span className="gradient-text">Speaks for Itself</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Browse through my portfolio of websites, social media designs, and video content created for various clients.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {tabs.map(tab => <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${activeTab === tab.id ? "bg-gold text-primary-foreground shadow-[0_0_20px_hsl(var(--gold)/0.4)]" : "bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground"}`}>
              <tab.icon className="w-5 h-5" />
              {tab.label}
            </button>)}
        </div>

        {/* Content */}
        {activeTab === "websites" && <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {websiteSamples.map((sample, index) => {
              const CardWrapper = sample.liveUrl ? 'a' : 'div';
              const cardProps = sample.liveUrl ? { href: sample.liveUrl, target: "_blank", rel: "noopener noreferrer" } : {};
              return <CardWrapper key={index} {...cardProps} className="group relative rounded-2xl overflow-hidden border border-border hover:border-gold/50 transition-all duration-300 cursor-pointer">
                <img src={sample.image} alt={sample.title} className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="flex items-center justify-between w-full">
                    <div>
                      <span className="text-gold text-sm">{sample.category}</span>
                      <h3 className="text-foreground font-semibold text-lg">{sample.title}</h3>
                    </div>
                    {sample.liveUrl && <ExternalLink className="w-5 h-5 text-gold" />}
                  </div>
                </div>
              </CardWrapper>;
            })}
          </div>}

        {activeTab === "posts" && <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {instagramPosts.map((post, index) => <div key={index} className="group relative aspect-square rounded-xl overflow-hidden border border-border hover:border-gold/50 transition-all duration-300">
                <img src={post} alt={`Instagram post ${index + 1}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-background/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Instagram className="w-8 h-8 text-gold" />
                </div>
              </div>)}
          </div>}

        {activeTab === "reels" && <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {reelThumbnails.map((reel, index) => <div key={index} className="group relative aspect-[9/16] rounded-xl overflow-hidden border border-border hover:border-gold/50 transition-all duration-300">
                <img src={reel} alt={`Reel thumbnail ${index + 1}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-background/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-gold/90 flex items-center justify-center">
                    <Video className="w-6 h-6 text-primary-foreground" />
                  </div>
                </div>
              </div>)}
          </div>}

        {activeTab === "figma" && <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {figmaDesigns.map((design, index) => <div key={index} className="group relative rounded-2xl overflow-hidden border border-border hover:border-gold/50 transition-all duration-300">
                <img src={design.image} alt={design.title} className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="flex items-center justify-between w-full">
                    <div>
                      <span className="text-gold text-sm">{design.category}</span>
                      <h3 className="text-foreground font-semibold text-lg">{design.title}</h3>
                    </div>
                    <Figma className="w-5 h-5 text-gold" />
                  </div>
                </div>
              </div>)}
          </div>}
      </div>
    </section>;
};
export default SampleWorkSection;