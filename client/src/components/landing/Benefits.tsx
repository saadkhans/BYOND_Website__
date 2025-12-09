import { Card } from "@/components/ui/card";
import { Check } from "lucide-react";

const benefits = [
  "Reduce labor costs by up to 40%",
  "Extend operating hours without additional staffing",
  "Minimize shrinkage with real-time tracking",
  "Increase basket size through frictionless shopping",
  "Gain actionable insights from customer behavior data",
  "Scale rapidly with modular deployment",
];

const metrics = [
  { value: "+35%", label: "Revenue per sq. meter" },
  { value: "-42%", label: "Shrinkage reduction" },
  { value: "2 min", label: "Average visit time" },
  { value: "99.5%", label: "Transaction accuracy" },
];

export default function Benefits() {
  return (
    <section
      id="benefits"
      className="py-20 lg:py-28 bg-muted/30"
      data-testid="section-benefits"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Measurable Business Impact
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our customers see tangible results from day one. Here's what autonomous 
            retail can do for your business.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-4">
            <h3 className="text-xl font-semibold mb-6">Key Business Benefits</h3>
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-4 rounded-lg bg-card border border-border"
                data-testid={`benefit-${index}`}
              >
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 text-primary" />
                </div>
                <span>{benefit}</span>
              </div>
            ))}
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-6">Performance Metrics</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {metrics.map((metric, index) => (
                <Card
                  key={index}
                  className="p-6 text-center"
                  data-testid={`metric-${index}`}
                >
                  <p className="text-4xl font-bold text-primary mb-2">
                    {metric.value}
                  </p>
                  <p className="text-muted-foreground text-sm">{metric.label}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
