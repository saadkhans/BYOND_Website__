import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Camera, Cpu, Monitor, Shield, Lock, FileCheck, Sparkles, Layers, Zap } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import retroVision from "@assets/generated_images/retro_ai_vision_scanning.png";
import retroDashboard from "@assets/generated_images/retro_analytics_dashboard.png";

const techLayers = [
  {
    icon: Camera,
    title: "Vision Layer",
    description: "Multi-camera array with 4K sensors captures every angle. AI-optimized placement ensures complete coverage with minimal hardware.",
    detail: "Ceiling-mounted cameras with 180-degree views",
  },
  {
    icon: Cpu,
    title: "AI Processing Engine",
    description: "Edge computing processes video streams locally in real-time. Deep learning models identify products, track customers, and detect anomalies.",
    detail: "Sub-100ms latency for instant recognition",
  },
  {
    icon: Monitor,
    title: "Operations Dashboard",
    description: "Unified control center with real-time visibility into all store operations. AI-generated insights and automated alerts keep you informed.",
    detail: "Mobile-ready with push notifications",
  },
];

const securityBadges = [
  { icon: Shield, label: "Data Privacy", tooltip: "GDPR and CCPA compliant. Customer data encrypted at rest and in transit. Anonymous tracking available." },
  { icon: Lock, label: "Security", tooltip: "SOC 2 Type II certified. End-to-end encryption. Regular penetration testing and security audits." },
  { icon: FileCheck, label: "Compliance", tooltip: "PCI DSS Level 1 certified for payment processing. Full audit trails for regulatory compliance." },
];

const aiFeatures = [
  { icon: Sparkles, title: "Product Recognition", description: "Trained on 10M+ SKUs with continuous learning" },
  { icon: Layers, title: "Multi-Object Tracking", description: "Simultaneous tracking of 100+ customers" },
  { icon: Zap, title: "Real-Time Inference", description: "GPU-accelerated edge processing" },
];

export default function Technology() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="technology"
      className="py-20 lg:py-28 relative overflow-hidden"
      data-testid="section-technology"
    >
      <div className="absolute inset-0 retro-gradient pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          ref={ref}
          className={`text-center mb-16 scroll-animate ${isVisible ? "visible" : ""}`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6">
            <Cpu className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Advanced Technology</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="glow-text">Powered by</span>{" "}
            <span className="text-primary glow-text">Advanced Vision AI</span>
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
            Our proprietary computer vision engine combines multi-sensor fusion, 
            deep learning algorithms, and real-time edge processing to deliver 
            industry-leading accuracy and reliability.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start mb-16">
          <div className={`scroll-animate-left ${isVisible ? "visible" : ""}`}>
            <div className="grid gap-4 mb-8">
              {aiFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-4 rounded-xl bg-card/50 border border-border/50 backdrop-blur-sm"
                >
                  <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              The system continuously learns and improves, adapting to your store's 
              unique layout and product mix while maintaining sub-second response times. 
              Our neural networks are trained on millions of real-world retail interactions.
            </p>

            <div className="flex flex-wrap gap-3">
              {securityBadges.map((badge, index) => (
                <Tooltip key={index}>
                  <TooltipTrigger asChild>
                    <div
                      className="cursor-help inline-flex items-center px-4 py-2 rounded-md bg-card/50 border border-primary/30 hover:glow-primary transition-all duration-300 text-sm"
                      data-testid={`badge-${badge.label.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      <badge.icon className="w-4 h-4 mr-2" />
                      {badge.label}
                    </div>
                  </TooltipTrigger>
                  <TooltipContent className="max-w-xs">
                    <p>{badge.tooltip}</p>
                  </TooltipContent>
                </Tooltip>
              ))}
            </div>
          </div>

          <div className={`space-y-6 scroll-animate-right ${isVisible ? "visible" : ""}`}>
            <Card className="p-6 bg-card/50 border-border/50 backdrop-blur-sm" data-testid="card-tech-diagram">
              <h3 className="font-semibold mb-4 glow-text">System Architecture</h3>
              <div className="space-y-4">
                {techLayers.map((layer, index) => (
                  <div key={index}>
                    <div
                      className="group flex items-start gap-4 p-4 rounded-xl bg-muted/30 border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 cursor-pointer"
                      data-testid={`tech-layer-${index}`}
                    >
                      <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 flex-shrink-0 group-hover:glow-primary">
                        <layer.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-semibold group-hover:text-primary transition-colors">{layer.title}</h4>
                        <p className="text-sm text-muted-foreground mb-1">{layer.description}</p>
                        <p className="text-xs text-secondary">{layer.detail}</p>
                      </div>
                    </div>
                    {index < techLayers.length - 1 && (
                      <div className="flex justify-center py-2">
                        <div className="w-0.5 h-6 bg-gradient-to-b from-primary/50 to-secondary/50" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        <div className={`grid md:grid-cols-2 gap-6 scroll-zoom ${isVisible ? "visible" : ""}`}>
          <div className="relative rounded-xl overflow-hidden border border-primary/30">
            <img src={retroVision} alt="AI Vision System" className="w-full h-auto" />
          </div>
          <div className="relative rounded-xl overflow-hidden border border-secondary/30">
            <img src={retroDashboard} alt="Analytics Dashboard" className="w-full h-auto" />
          </div>
        </div>
      </div>
    </section>
  );
}
