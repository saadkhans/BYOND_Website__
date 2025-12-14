import { Card } from "@/components/ui/card";
import { MapPin, Store, Sparkles } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import indoorStore from "@assets/Indoor_store_1765717102208.png";
import outdoorStore from "@assets/outdoor_1765717102209.jpg";

const deployments = [
  {
    image: indoorStore,
    title: "Indoor Smart Market",
    location: "IN2 Fitness Zahrah Branch, Jeddah",
    description: "Premium autonomous shopping experience integrated within a fitness facility",
  },
  {
    image: outdoorStore,
    title: "Outdoor Flagship Store",
    location: "PIF Project",
    description: "Cutting-edge autonomous retail showcasing the future of convenience",
  },
];

const locations = [
  { name: "Riyadh - Mall of Arabia", lat: 24.7136, lng: 46.6753 },
  { name: "Jeddah - King Abdullah District", lat: 21.5433, lng: 39.1728 },
  { name: "Dubai - Business Bay", lat: 25.1850, lng: 55.2610 },
  { name: "Abu Dhabi - Yas Island", lat: 24.4881, lng: 54.6072 },
];

export default function Deployments() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="deployments"
      className="py-20 lg:py-28 relative overflow-hidden"
      data-testid="section-deployments"
    >
      <div className="absolute inset-0 retro-gradient pointer-events-none" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] -translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          ref={ref}
          className={`text-center mb-16 scroll-animate ${isVisible ? "visible" : ""}`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6">
            <Store className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Live Locations</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="glow-text">Our Current</span>{" "}
            <span className="text-primary glow-text">Deployments</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Experience BYOND's autonomous retail technology in action at our live 
            locations across the Middle East.
          </p>
        </div>

        <div className={`grid md:grid-cols-2 gap-8 mb-16 stagger-children ${isVisible ? "visible" : ""}`}>
          {deployments.map((deployment, index) => (
            <Card
              key={index}
              className="overflow-hidden bg-card/50 border-primary/30 backdrop-blur-sm group hover:glow-primary transition-all duration-500"
              data-testid={`deployment-${index}`}
            >
              <div className="relative h-64 md:h-80 overflow-hidden">
                <img
                  src={deployment.image}
                  alt={deployment.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-2 text-secondary mb-2">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm font-medium">{deployment.location}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 glow-text">{deployment.title}</h3>
                  <p className="text-sm text-muted-foreground">{deployment.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className={`scroll-zoom ${isVisible ? "visible" : ""}`}>
          <Card className="p-6 bg-card/50 border-primary/30 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold glow-text">Global Presence</h3>
            </div>
            
            <div className="relative h-64 md:h-80 rounded-xl overflow-hidden bg-muted/30 border border-border/50">
              <div className="absolute inset-0 retro-grid opacity-20" />
              
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 glow-primary">
                    <MapPin className="w-8 h-8 text-primary" />
                  </div>
                  <p className="text-muted-foreground mb-4">Interactive map coming soon</p>
                  
                  <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
                    {locations.map((loc, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-card/80 border border-primary/20 text-sm"
                      >
                        <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                        <span className="text-muted-foreground truncate">{loc.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            <p className="text-sm text-muted-foreground text-center mt-4">
              {locations.length} active locations across the Middle East with more coming soon
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
