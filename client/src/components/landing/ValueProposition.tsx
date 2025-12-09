import { Card } from "@/components/ui/card";
import { Clock, Users, BarChart3 } from "lucide-react";

const values = [
  {
    icon: Clock,
    title: "Remove Checkout Lines",
    description:
      "Eliminate queues entirely with automatic checkout. Customers simply pick items and walk out—payment happens seamlessly in the background.",
  },
  {
    icon: Users,
    title: "Run 24/7 Without Extra Staff",
    description:
      "Operate around the clock with minimal staffing requirements. Our autonomous system handles transactions while you focus on restocking and customer service.",
  },
  {
    icon: BarChart3,
    title: "Gain Real-Time Intelligence",
    description:
      "Access live insights on inventory levels, customer behavior, and sales patterns. Make data-driven decisions that optimize every square meter of your store.",
  },
];

export default function ValueProposition() {
  return (
    <section
      id="solution"
      className="py-20 lg:py-28"
      data-testid="section-value-proposition"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Why Choose Autonomous Retail?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Traditional retail is evolving. Meet the demands of modern consumers 
            while reducing operational costs and increasing revenue.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {values.map((value, index) => (
            <Card
              key={index}
              className="p-6 group transition-transform duration-300 hover:scale-[1.02]"
              data-testid={`card-value-${index}`}
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <value.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
              <p className="text-muted-foreground">{value.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
