import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Camera, Cpu, Monitor, Shield, Lock, FileCheck } from "lucide-react";

const techLayers = [
  {
    icon: Camera,
    title: "Vision Layer",
    description: "Multi-camera array captures every angle of your store",
  },
  {
    icon: Cpu,
    title: "AI Processing",
    description: "Real-time object detection and customer tracking",
  },
  {
    icon: Monitor,
    title: "Operations Dashboard",
    description: "Unified control center for all store operations",
  },
];

const securityBadges = [
  { icon: Shield, label: "Data Privacy", tooltip: "GDPR and CCPA compliant data handling" },
  { icon: Lock, label: "Security", tooltip: "End-to-end encryption and secure infrastructure" },
  { icon: FileCheck, label: "Compliance", tooltip: "PCI DSS certified payment processing" },
];

export default function Technology() {
  return (
    <section
      id="technology"
      className="py-20 lg:py-28"
      data-testid="section-technology"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Powered by Advanced Vision AI
            </h2>
            <p className="text-muted-foreground mb-6">
              Our proprietary computer vision engine combines multi-sensor fusion, 
              deep learning algorithms, and real-time processing to deliver 
              industry-leading accuracy and reliability.
            </p>
            <p className="text-muted-foreground mb-8">
              The system continuously learns and improves, adapting to your store's 
              unique layout and product mix while maintaining sub-second response times.
            </p>

            <div className="flex flex-wrap gap-3">
              {securityBadges.map((badge, index) => (
                <Tooltip key={index}>
                  <TooltipTrigger asChild>
                    <Badge
                      variant="secondary"
                      className="cursor-help px-3 py-1.5"
                      data-testid={`badge-${badge.label.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      <badge.icon className="w-3.5 h-3.5 mr-1.5" />
                      {badge.label}
                    </Badge>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{badge.tooltip}</p>
                  </TooltipContent>
                </Tooltip>
              ))}
            </div>
          </div>

          <Card className="p-6 lg:p-8" data-testid="card-tech-diagram">
            <div className="space-y-4">
              {techLayers.map((layer, index) => (
                <div key={index}>
                  <div
                    className="group flex items-center gap-4 p-4 rounded-lg bg-muted/50 border border-border hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer"
                    data-testid={`tech-layer-${index}`}
                  >
                    <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <layer.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold">{layer.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        {layer.description}
                      </p>
                    </div>
                  </div>
                  {index < techLayers.length - 1 && (
                    <div className="flex justify-center py-2">
                      <div className="w-0.5 h-6 bg-border" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
