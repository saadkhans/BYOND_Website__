import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Store, Sparkles, ExternalLink } from "lucide-react";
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

const storeLocations = [
  {
    name: "Byond Oasis AI Smart Store",
    type: "Outdoor AI Store",
    city: "Neom",
    url: "https://share.google/WxNedWdwg06ebDpsl",
    status: "Live",
  },
  {
    name: "Byond Emporium AI Smart Store",
    type: "Indoor AI Store",
    city: "Jeddah",
    url: "https://share.google/xzbsQbV8pJcOxmjkc",
    status: "Live",
  },
  {
    name: "Byond Emporium AI Smart Store",
    type: "Indoor AI Store",
    city: "Jeddah",
    url: "https://share.google/LGepvsU1iC1aZG14X",
    status: "Live",
  },
  {
    name: "Byond Oasis AI Smart Store",
    type: "Outdoor AI Store",
    city: "Jeddah",
    url: "https://share.google/bvClRZmgkCEKjNx53",
    status: "Upcoming",
  },
  {
    name: "Byond Emporium AI Smart Store",
    type: "Indoor AI Store",
    city: "Riyadh",
    url: "https://share.google/l6oIOPISjyDPJ1Rb1",
    status: "Upcoming",
  },
  {
    name: "Byond Emporium AI Smart Store",
    type: "Indoor AI Store",
    city: "Riyadh",
    url: "https://maps.app.goo.gl/vuhfJKrgC152bNs3A?g_st=iw",
    status: "Upcoming",
  },
];

export default function Deployments() {
  const { ref, isVisible } = useScrollAnimation();

  const liveLocations = storeLocations.filter((loc) => loc.status === "Live");
  const upcomingLocations = storeLocations.filter((loc) => loc.status === "Upcoming");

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
            locations across Saudi Arabia.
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
              <h3 className="text-lg font-semibold glow-text">Store Locations</h3>
            </div>
            
            <div className="relative h-64 md:h-80 rounded-xl overflow-hidden border border-border/50 mb-6">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3710.8584850456843!2d39.1728!3d21.5433!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDMyJzM1LjkiTiAzOcKwMTAnMjIuMSJF!5e0!3m2!1sen!2s!4v1702656000000!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="BYOND Store Locations"
                className="rounded-xl"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-semibold text-secondary mb-3 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  Live Stores ({liveLocations.length})
                </h4>
                <div className="space-y-2">
                  {liveLocations.map((loc, i) => (
                    <a
                      key={i}
                      href={loc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-card/80 border border-green-500/30 text-sm group hover:border-green-500/60 transition-colors"
                      data-testid={`location-live-${i}`}
                    >
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{loc.name}</p>
                        <p className="text-xs text-muted-foreground">{loc.city} - {loc.type}</p>
                      </div>
                      <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-green-500 flex-shrink-0" />
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-primary mb-3 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  Upcoming Stores ({upcomingLocations.length})
                </h4>
                <div className="space-y-2">
                  {upcomingLocations.map((loc, i) => (
                    <a
                      key={i}
                      href={loc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-card/80 border border-primary/20 text-sm group hover:border-primary/50 transition-colors"
                      data-testid={`location-upcoming-${i}`}
                    >
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{loc.name}</p>
                        <p className="text-xs text-muted-foreground">{loc.city} - {loc.type}</p>
                      </div>
                      <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary flex-shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
            
            <p className="text-sm text-muted-foreground text-center mt-6">
              {storeLocations.length} locations across Saudi Arabia - Click on any location to view on Google Maps
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
