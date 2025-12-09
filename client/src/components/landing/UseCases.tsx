import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Store, GraduationCap, Fuel, Building2, Plane } from "lucide-react";

const useCases = [
  {
    id: "convenience",
    icon: Store,
    title: "Convenience Stores",
    description: "24/7 micro-markets and neighborhood stores that never close, serving communities around the clock.",
    metric: "Reduce average visit time by 65%",
  },
  {
    id: "campus",
    icon: GraduationCap,
    title: "Campuses",
    description: "University and corporate campus stores providing quick grab-and-go options for busy students and employees.",
    metric: "Increase basket size by 28%",
  },
  {
    id: "petrol",
    icon: Fuel,
    title: "Petrol Stations",
    description: "Forecourt retail that matches the speed of filling up. No waiting, just shopping.",
    metric: "Reduce staffing costs by 40%",
  },
  {
    id: "residential",
    icon: Building2,
    title: "Residential Towers",
    description: "Building-integrated stores offering residents convenient access without leaving home.",
    metric: "Available 24/7, 365 days",
  },
  {
    id: "transit",
    icon: Plane,
    title: "Airports & Transit",
    description: "High-traffic locations where speed matters most. Perfect for travelers on the go.",
    metric: "Handle 3x more customers per hour",
  },
];

export default function UseCases() {
  const [activeCase, setActiveCase] = useState(useCases[0].id);

  const activeData = useCases.find((uc) => uc.id === activeCase);

  return (
    <section
      id="use-cases"
      className="py-20 lg:py-28"
      data-testid="section-use-cases"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Built for Every Environment
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From busy transit hubs to quiet residential buildings, our autonomous 
            solution adapts to any retail environment.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-4">
          {useCases.map((useCase) => {
            const isActive = activeCase === useCase.id;
            return (
              <Card
                key={useCase.id}
                className={`p-4 cursor-pointer transition-all duration-300 ${
                  isActive
                    ? "bg-primary/10 border-primary/50"
                    : "hover:bg-muted/50"
                }`}
                onClick={() => setActiveCase(useCase.id)}
                data-testid={`card-usecase-${useCase.id}`}
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 transition-colors ${
                    isActive ? "bg-primary text-primary-foreground" : "bg-muted"
                  }`}
                >
                  <useCase.icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-sm mb-1">{useCase.title}</h3>
              </Card>
            );
          })}
        </div>

        {activeData && (
          <Card className="mt-8 p-8 bg-gradient-to-br from-primary/5 to-transparent" data-testid="card-usecase-detail">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center mb-4">
                  <activeData.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{activeData.title}</h3>
                <p className="text-muted-foreground mb-4">{activeData.description}</p>
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
                  {activeData.metric}
                </div>
              </div>
              <div className="h-48 rounded-lg bg-muted/50 border border-border flex items-center justify-center">
                <p className="text-muted-foreground text-sm">
                  [Use case illustration placeholder]
                </p>
              </div>
            </div>
          </Card>
        )}
      </div>
    </section>
  );
}
