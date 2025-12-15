import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Store, GraduationCap, Fuel, Building2, Plane, Sparkles } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import convenienceImg from "@assets/generated_images/futuristic_autonomous_convenience_store.png";
import campusImg from "@assets/generated_images/campus_autonomous_micro-market_kiosk.png";
import petrolImg from "@assets/generated_images/autonomous_store_at_petrol_station.png";
import residentialImg from "@assets/generated_images/residential_fitness_autonomous_retail.png";
import transitImg from "@assets/generated_images/airport_autonomous_retail_store.png";

const useCaseImages: Record<string, string> = {
  convenience: convenienceImg,
  campus: campusImg,
  petrol: petrolImg,
  residential: residentialImg,
  transit: transitImg,
};

const useCases = [
  {
    id: "convenience",
    icon: Store,
    title: "Convenience Stores",
    description: "24/7 micro-markets and neighborhood stores that never close. Our AI enables true round-the-clock operation, serving communities when they need it most—late nights, early mornings, holidays.",
    metric: "Reduce average visit time by 65%",
    features: ["Instant grab-and-go", "Late night operation", "Reduced shrinkage"],
  },
  {
    id: "campus",
    icon: GraduationCap,
    title: "Campuses",
    description: "University and corporate campus stores providing quick grab-and-go options for busy students and employees. Perfect for locations where speed and convenience are paramount.",
    metric: "Increase basket size by 28%",
    features: ["Student app integration", "Loyalty programs", "Dietary tracking"],
  },
  {
    id: "petrol",
    icon: Fuel,
    title: "Petrol Stations",
    description: "Forecourt retail that matches the speed of filling up. Customers can grab snacks and drinks without waiting in line, making the entire fuel stop faster and more convenient.",
    metric: "Reduce staffing costs by 40%",
    features: ["Quick transactions", "Fuel point integration", "Drive-off prevention"],
  },
  {
    id: "residential",
    icon: Building2,
    title: "Residential Towers",
    description: "Building-integrated stores offering residents convenient access to essentials without leaving home. AI tracks preferences to ensure popular items are always stocked.",
    metric: "Available 24/7, 365 days",
    features: ["Resident-only access", "Subscription options", "Delivery integration"],
  },
  {
    id: "transit",
    icon: Plane,
    title: "Airports & Transit",
    description: "High-traffic locations where speed matters most. Travelers can grab what they need and make their flight without the stress of long checkout lines.",
    metric: "Handle 3x more customers per hour",
    features: ["Multi-currency", "Duty-free ready", "High throughput"],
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
            <span className="text-sm font-medium text-primary">Versatile Solutions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="glow-text">Built for</span>{" "}
            <span className="text-primary glow-text">Every Environment</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            From busy transit hubs to quiet residential buildings, our autonomous AI 
            solution adapts to any retail environment with precision.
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
                <h3 className="text-2xl font-bold mb-3 glow-text">{activeData.title}</h3>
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
              <div className="h-72 md:h-96 rounded-xl overflow-hidden border border-primary/30 relative">
                <img
                  src={useCaseImages[activeData.id]}
                  alt={activeData.title}
                  className="w-full h-full object-cover"
                  style={{ imageRendering: "auto", WebkitBackfaceVisibility: "hidden" }}
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
          </Card>
        )}
      </div>
    </section>
  );
}
