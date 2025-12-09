import { Button } from "@/components/ui/button";
import { Play, ArrowRight } from "lucide-react";
import heroImage from "@assets/generated_images/autonomous_retail_store_visualization.png";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-16 overflow-hidden"
      data-testid="section-hero"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
                Autonomous retail, ready for your store
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl">
                Transform any retail space into a frictionless shopping experience. 
                Our computer-vision-powered solution enables 24/7 operation, 
                eliminates checkout lines, and delivers real-time store intelligence.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" data-testid="button-hero-demo">
                Book a Demo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" data-testid="button-hero-action">
                <Play className="mr-2 h-4 w-4" />
                See Store in Action
              </Button>
            </div>

            <div className="pt-4">
              <p className="text-sm text-muted-foreground mb-4">Trusted by leading retailers</p>
              <div className="flex flex-wrap items-center gap-6">
                {/* todo: remove mock functionality - replace with real logos */}
                {["RetailCo", "FreshMart", "QuickStop", "UrbanGo", "ShopSmart"].map((name) => (
                  <div
                    key={name}
                    className="h-8 px-4 bg-muted/50 rounded-md flex items-center justify-center"
                    data-testid={`logo-${name.toLowerCase()}`}
                  >
                    <span className="text-xs font-medium text-muted-foreground">{name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-lg overflow-hidden bg-card border border-border">
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent z-10 pointer-events-none" />
              <img
                src={heroImage}
                alt="Autonomous retail store visualization"
                className="w-full h-auto object-cover"
                data-testid="img-hero"
              />
            </div>
            
            <div className="absolute -bottom-4 -right-4 bg-card border border-border rounded-lg p-4 shadow-lg z-20 hidden sm:block">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
                </div>
                <div>
                  <p className="text-sm font-medium">Store Active</p>
                  <p className="text-xs text-muted-foreground">24/7 Operation</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
