import { Card } from "@/components/ui/card";
import { Clock, Users, BarChart3, Brain, ShieldCheck, Zap } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const values = [
  {
    icon: Clock,
    title: "Remove Checkout Lines",
    description:
      "Our AI instantly recognizes every item customers pick up. No scanning, no waiting, no friction. Payment happens automatically as they leave through our sensor-equipped exits.",
    highlight: "Zero wait time",
  },
  {
    icon: Users,
    title: "Run 24/7 Without Extra Staff",
    description:
      "Computer vision monitors your entire store continuously. The AI handles all transactions while staff focus on high-value activities like customer service and restocking.",
    highlight: "Reduce labor 40%",
  },
  {
    icon: BarChart3,
    title: "Gain Real-Time Intelligence",
    description:
      "Every shopping journey generates valuable data. Track inventory in real-time, understand customer behavior patterns, and receive AI-powered recommendations to optimize your store layout.",
    highlight: "Live analytics",
  },
];

const additionalFeatures = [
  {
    icon: Brain,
    title: "Deep Learning Engine",
    description: "Neural networks trained on millions of products for 99.9% accuracy",
  },
  {
    icon: ShieldCheck,
    title: "Loss Prevention",
    description: "AI-powered shrinkage detection reduces theft by up to 85%",
  },
  {
    icon: Zap,
    title: "Instant Deployment",
    description: "Retrofit existing stores in days, not months",
  },
];

export default function ValueProposition() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="solution"
      className="py-20 lg:py-28 relative overflow-hidden"
      data-testid="section-value-proposition"
    >
      <div className="absolute inset-0 retro-gradient pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          ref={ref}
          className={`text-center mb-16 scroll-animate ${isVisible ? "visible" : ""}`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6">
            <span className="text-sm font-medium text-primary">The BYOND Advantage</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="glow-text">Why Choose</span>{" "}
            <span className="text-primary glow-text">Autonomous Retail?</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Traditional retail is evolving. Our AI-powered solution helps you meet the demands 
            of modern consumers while dramatically reducing operational costs.
          </p>
        </div>

        <div className={`grid md:grid-cols-3 gap-6 mb-16 stagger-children ${isVisible ? "visible" : ""}`}>
          {values.map((value, index) => (
            <Card
              key={index}
              className="p-6 group transition-all duration-500 hover:scale-[1.02] border-primary/20 hover:border-primary/50 bg-card/50 backdrop-blur-sm hover:glow-primary"
              data-testid={`card-value-${index}`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <value.icon className="w-6 h-6" />
                </div>
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-secondary/20 text-secondary">
                  {value.highlight}
                </span>
              </div>
              <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                {value.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">{value.description}</p>
            </Card>
          ))}
        </div>

        <div className={`grid sm:grid-cols-3 gap-4 stagger-children ${isVisible ? "visible" : ""}`}>
          {additionalFeatures.map((feature, index) => (
            <div
              key={index}
              className="flex items-start gap-3 p-4 rounded-lg bg-card/30 border border-border/50 backdrop-blur-sm"
            >
              <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center flex-shrink-0">
                <feature.icon className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <h4 className="font-medium mb-1">{feature.title}</h4>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
