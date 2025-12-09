import { Card } from "@/components/ui/card";
import { Check, TrendingUp, Clock, Package, ShoppingCart, Brain, Shield } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const benefits = [
  {
    icon: TrendingUp,
    text: "Reduce labor costs by up to 40%",
    detail: "AI handles transactions, freeing staff for customer service",
  },
  {
    icon: Clock,
    text: "Extend operating hours without additional staffing",
    detail: "True 24/7 operation with minimal human oversight",
  },
  {
    icon: Shield,
    text: "Minimize shrinkage with real-time tracking",
    detail: "Every item tracked from shelf to exit",
  },
  {
    icon: ShoppingCart,
    text: "Increase basket size through frictionless shopping",
    detail: "No checkout anxiety means more impulse purchases",
  },
  {
    icon: Brain,
    text: "Gain actionable insights from customer behavior",
    detail: "AI-powered recommendations for layout and inventory",
  },
  {
    icon: Package,
    text: "Scale rapidly with modular deployment",
    detail: "Add sensors and cameras as you grow",
  },
];

const metrics = [
  { value: "+35%", label: "Revenue per sq. meter", description: "Average increase across deployments" },
  { value: "-42%", label: "Shrinkage reduction", description: "Real-time AI loss prevention" },
  { value: "2 min", label: "Average visit time", description: "From entry to exit" },
  { value: "99.5%", label: "Transaction accuracy", description: "Industry-leading precision" },
];

export default function Benefits() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="benefits"
      className="py-20 lg:py-28 relative overflow-hidden"
      data-testid="section-benefits"
    >
      <div className="absolute inset-0 retro-grid opacity-30 pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] -translate-x-1/2 translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          ref={ref}
          className={`text-center mb-16 scroll-animate ${isVisible ? "visible" : ""}`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/30 mb-6">
            <TrendingUp className="w-4 h-4 text-secondary" />
            <span className="text-sm font-medium text-secondary">Proven Results</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="glow-text">Measurable</span>{" "}
            <span className="text-secondary glow-text-secondary">Business Impact</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Our customers see tangible results from day one. Here's what autonomous 
            retail powered by AI can do for your business.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className={`space-y-4 stagger-children ${isVisible ? "visible" : ""}`}>
            <h3 className="text-xl font-semibold mb-6 glow-text">Key Business Benefits</h3>
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-4 rounded-xl bg-card/50 border border-border/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 group"
                data-testid={`benefit-${index}`}
              >
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <benefit.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-medium group-hover:text-primary transition-colors">{benefit.text}</p>
                  <p className="text-sm text-muted-foreground mt-1">{benefit.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className={`stagger-children ${isVisible ? "visible" : ""}`}>
            <h3 className="text-xl font-semibold mb-6 glow-text-secondary">Performance Metrics</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {metrics.map((metric, index) => (
                <Card
                  key={index}
                  className="p-6 text-center bg-card/50 border-border/50 backdrop-blur-sm hover:border-secondary/50 transition-all duration-300 group hover:glow-secondary"
                  data-testid={`metric-${index}`}
                >
                  <p className="text-4xl font-bold text-primary mb-2 glow-text group-hover:text-secondary transition-colors">
                    {metric.value}
                  </p>
                  <p className="font-medium mb-1">{metric.label}</p>
                  <p className="text-xs text-muted-foreground">{metric.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
