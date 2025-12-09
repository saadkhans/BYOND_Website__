import { QrCode, Eye, LogOut, LineChart, Sparkles } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import retroCheckout from "@assets/generated_images/retro_autonomous_checkout.png";

const steps = [
  {
    icon: QrCode,
    title: "Enter",
    description: "Customers enter seamlessly using QR code, mobile app, or contactless payment card. No barriers, no turnstiles, just walk in.",
    detail: "Our AI identifies returning customers instantly for personalized experiences.",
  },
  {
    icon: Eye,
    title: "Shop",
    description: "Advanced computer vision tracks every item picked up or returned to shelves. Multi-camera fusion ensures 99.9% accuracy.",
    detail: "Real-time product recognition powered by deep learning neural networks.",
  },
  {
    icon: LogOut,
    title: "Walk Out",
    description: "Simply leave the store. Payment processes automatically through the linked payment method. Receipt sent instantly to phone.",
    detail: "Average checkout time: 0 seconds. No lines, no waiting, ever.",
  },
  {
    icon: LineChart,
    title: "Operate & Optimize",
    description: "Access your AI-powered analytics dashboard for real-time insights on sales, inventory levels, and customer behavior patterns.",
    detail: "Machine learning recommendations help optimize store layout and inventory.",
  },
];

export default function HowItWorks() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="how-it-works"
      className="py-20 lg:py-28 relative overflow-hidden"
      data-testid="section-how-it-works"
    >
      <div className="absolute inset-0 retro-grid opacity-50 pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-[80px] -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          ref={ref}
          className={`text-center mb-16 scroll-animate ${isVisible ? "visible" : ""}`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/30 mb-6">
            <Sparkles className="w-4 h-4 text-secondary" />
            <span className="text-sm font-medium text-secondary">Seamless Experience</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="glow-text">How It</span>{" "}
            <span className="text-secondary glow-text-secondary">Works</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Four simple steps to frictionless shopping. Our AI technology handles the complexity 
            so your customers enjoy the most seamless retail experience possible.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className={`relative scroll-animate-left ${isVisible ? "visible" : ""}`}>
            <div className="rounded-xl overflow-hidden edge-glow">
              <img
                src={retroCheckout}
                alt="Autonomous checkout experience"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 scanlines pointer-events-none" />
            </div>
          </div>

          <div className={`space-y-6 stagger-children ${isVisible ? "visible" : ""}`}>
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative flex gap-4 p-4 rounded-xl bg-card/50 border border-border/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 group"
                data-testid={`step-${index}`}
              >
                <div className="relative z-10 w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 glow-primary">
                  <step.icon className="w-6 h-6" />
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-secondary text-secondary-foreground text-xs font-bold flex items-center justify-center">
                    {index + 1}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-1 group-hover:text-primary transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-2">{step.description}</p>
                  <p className="text-xs text-secondary">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
