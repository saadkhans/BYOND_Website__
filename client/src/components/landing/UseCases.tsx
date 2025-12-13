import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Store, Building2, Briefcase, Dumbbell, Plane, Sparkles } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import storeIndoor from "@assets/Byond_Emporium_AI_Smart_Store_indoor_1765637779399.jpg";
import storeOutdoor from "@assets/Byond_Oasis_-_AI_Smart_Store_outdoor_1765637779399.jpg";
import smartFridge from "@assets/Byond_Express_Ai_Smart_Fridges.jpeg_1765637779399.jpg";

const useCases = [
  {
    id: "emporium",
    icon: Store,
    title: "BYOND Emporium",
    subtitle: "Indoor Smart Store",
    description: "Full-scale autonomous retail stores for malls, commercial centers, and high-traffic indoor locations. Complete with smart shelving, AI cameras, and digital displays.",
    metric: "24/7 operation with minimal staffing",
    features: ["Full product range", "Climate controlled", "Premium experience"],
    image: storeIndoor,
  },
  {
    id: "oasis",
    icon: Building2,
    title: "BYOND Oasis",
    subtitle: "Outdoor Smart Store",
    description: "Standalone outdoor kiosks and container stores perfect for residential communities, public spaces, and outdoor venues. Weather-resistant and fully autonomous.",
    metric: "Serve communities around the clock",
    features: ["Weather-proof design", "Modular deployment", "Quick installation"],
    image: storeOutdoor,
  },
  {
    id: "express",
    icon: Briefcase,
    title: "BYOND Express",
    subtitle: "AI Smart Fridges",
    description: "Compact smart fridges for offices, gyms, hotels, and small spaces. Perfect for grab-and-go beverages and snacks with full AI tracking capabilities.",
    metric: "Fuel. Focus. Perform.",
    features: ["Compact footprint", "Easy placement", "Quick restock"],
    image: smartFridge,
  },
  {
    id: "fitness",
    icon: Dumbbell,
    title: "Fitness Centers",
    description: "Deploy BYOND Express units in gyms and fitness centers. Athletes can grab protein shakes, energy drinks, and healthy snacks without leaving the facility.",
    metric: "Perfect for health-conscious consumers",
    features: ["Healthy options", "Post-workout convenience", "Member integration"],
    image: smartFridge,
  },
  {
    id: "transit",
    icon: Plane,
    title: "Airports & Transit",
    description: "High-traffic locations where speed matters most. Travelers can grab what they need without missing their flight or train.",
    metric: "Handle 3x more customers per hour",
    features: ["High throughput", "Quick transactions", "Travel essentials"],
    image: storeOutdoor,
  },
];

export default function UseCases() {
  const [activeCase, setActiveCase] = useState(useCases[0].id);
  const { ref, isVisible } = useScrollAnimation();

  const activeData = useCases.find((uc) => uc.id === activeCase);

  return (
    <section
      id="use-cases"
      className="py-20 lg:py-28 relative overflow-hidden"
      data-testid="section-use-cases"
    >
      <div className="absolute inset-0 retro-gradient pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          ref={ref}
          className={`text-center mb-12 scroll-animate ${isVisible ? "visible" : ""}`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Our Solutions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="glow-text">BYOND</span>{" "}
            <span className="text-primary glow-text">Product Range</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            From full-scale smart stores to compact smart fridges, we have the perfect 
            autonomous retail solution for every space and need.
          </p>
        </div>

        <div className={`grid lg:grid-cols-5 gap-3 mb-8 stagger-children ${isVisible ? "visible" : ""}`}>
          {useCases.map((useCase) => {
            const isActive = activeCase === useCase.id;
            return (
              <Card
                key={useCase.id}
                className={`p-4 cursor-pointer transition-all duration-300 border backdrop-blur-sm ${
                  isActive
                    ? "bg-primary/20 border-primary/50 glow-primary"
                    : "bg-card/50 border-border/50 hover:border-primary/30"
                }`}
                onClick={() => setActiveCase(useCase.id)}
                data-testid={`card-usecase-${useCase.id}`}
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 transition-all duration-300 ${
                    isActive ? "bg-primary text-primary-foreground" : "bg-muted"
                  }`}
                >
                  <useCase.icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-sm">{useCase.title}</h3>
                {useCase.subtitle && (
                  <p className="text-xs text-muted-foreground">{useCase.subtitle}</p>
                )}
              </Card>
            );
          })}
        </div>

        {activeData && (
          <Card
            className={`p-8 bg-card/50 border-primary/30 backdrop-blur-sm scroll-zoom ${isVisible ? "visible" : ""}`}
            data-testid="card-usecase-detail"
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="w-16 h-16 rounded-xl bg-primary/20 flex items-center justify-center mb-4 glow-primary">
                  <activeData.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-1 glow-text">{activeData.title}</h3>
                {activeData.subtitle && (
                  <p className="text-sm text-secondary mb-3">{activeData.subtitle}</p>
                )}
                <p className="text-muted-foreground mb-6 leading-relaxed">{activeData.description}</p>
                
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-secondary/20 text-secondary text-sm font-medium mb-6 glow-secondary">
                  {activeData.metric}
                </div>

                <div className="flex flex-wrap gap-2">
                  {activeData.features.map((feature, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs rounded-full bg-primary/10 border border-primary/30 text-primary"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-xl overflow-hidden border-2 border-primary/30">
                <img
                  src={activeData.image}
                  alt={activeData.title}
                  className="w-full h-64 object-cover"
                />
              </div>
            </div>
          </Card>
        )}
      </div>
    </section>
  );
}
