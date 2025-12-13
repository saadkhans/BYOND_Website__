import { QrCode, Eye, LogOut, LineChart, Sparkles } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import storeOutdoor from "@assets/Byond_Oasis_-_AI_Smart_Store_outdoor_1765637779399.jpg";

const steps = [
  {
    icon: QrCode,
    title: "Create Profile & Enter",
    description: "Download the BYOND app, add your payment method, scan the QR code at the entrance, and walk right in. No barriers, no friction.",
    detail: "Available on App Store and Google Play.",
  },
  {
    icon: Eye,
    title: "Shop Freely",
    description: "Our advanced computer vision tracks every item you pick up or return to shelves. Just shop naturally—no scanning required.",
    detail: "99.9% accuracy powered by deep learning AI.",
  },
  {
    icon: LogOut,
    title: "Walk Out & Go",
    description: "Simply leave the store when you're done. Your payment processes automatically and you'll receive a digital receipt instantly.",
    detail: "Average checkout time: 0 seconds.",
  },
  {
    icon: LineChart,
    title: "Track & Manage",
    description: "View your purchase history, manage preferences, and track spending all through the BYOND app. Operators get real-time analytics.",
    detail: "Full transparency for customers and retailers.",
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
            <span className="text-sm font-medium text-secondary">Simple & Seamless</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="glow-text">How BYOND</span>{" "}
            <span className="text-secondary glow-text-secondary">Works</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Experience the future of shopping in four simple steps. Our AI handles everything 
            so you can focus on what matters—getting what you need and going.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className={`relative scroll-animate-left ${isVisible ? "visible" : ""}`}>
            <div className="rounded-xl overflow-hidden border-2 border-primary/30">
              <img
                src={storeOutdoor}
                alt="BYOND Oasis - Outdoor AI Smart Store"
                className="w-full h-auto"
              />
            </div>
            <div className="absolute bottom-4 left-4 right-4 bg-card/90 backdrop-blur-sm border border-primary/30 rounded-lg p-4 glow-primary">
              <p className="text-sm font-medium text-center">BYOND Oasis - Grab and Go!</p>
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
