import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Play, ArrowRight, Sparkles, Zap, Eye } from "lucide-react";
import heroImage from "@assets/generated_images/autonomous_retail_store_visualization.png";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const [typedText, setTypedText] = useState("");
  const fullText = "ready for your store";
  const { ref, isVisible } = useScrollAnimation();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    
    let currentIndex = 0;
    const typeInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setTypedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typeInterval);
      }
    }, 80);

    return () => clearInterval(typeInterval);
  }, [mounted]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-16 overflow-hidden retro-grid"
      data-testid="section-hero"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 pointer-events-none" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-[100px] translate-x-1/2 translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div
            ref={ref}
            className={`space-y-8 scroll-animate-left ${isVisible || mounted ? "visible" : ""}`}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 neon-pulse">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">AI-Powered Retail Revolution</span>
            </div>
            
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
                <span className="glow-text">Autonomous retail,</span>
                <br />
                <span className="text-primary glow-text">
                  {typedText}
                  <span className="inline-block w-[3px] h-[1em] bg-primary ml-1 align-middle animate-pulse" />
                </span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
                Transform any retail space into a frictionless shopping experience powered by 
                <span className="text-primary font-medium"> advanced computer vision AI</span>. 
                Enable 24/7 operation, eliminate checkout lines entirely, and unlock 
                real-time store intelligence that drives revenue growth.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 py-4">
              <div className="flex items-center gap-2 text-sm">
                <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Zap className="w-4 h-4 text-primary" />
                </div>
                <span>Zero Checkout</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-8 h-8 rounded-lg bg-secondary/20 flex items-center justify-center">
                  <Eye className="w-4 h-4 text-secondary" />
                </div>
                <span>AI Vision</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-primary" />
                </div>
                <span>24/7 Ready</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="glow-primary" data-testid="button-hero-demo">
                <a href="https://calendar.app.google/eaufXVmthfypszxw7" target="_blank" rel="noopener noreferrer">
                  Book a Demo
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary/50 hover:bg-primary/10" data-testid="button-hero-action">
                <a href="https://youtube.com/shorts/GYVTezjqxjw?si=c0lYu3V8Wr4Y8eP_" target="_blank" rel="noopener noreferrer">
                  <Play className="mr-2 h-4 w-4" />
                  See Store in Action
                </a>
              </Button>
            </div>

            <div className="pt-4">
              <p className="text-sm text-muted-foreground mb-4">Trusted by leading retailers worldwide</p>
              <div className="flex flex-wrap items-center gap-4">
                {/* todo: remove mock functionality - replace with real logos */}
                {["RetailCo", "FreshMart", "QuickStop", "UrbanGo", "ShopSmart"].map((name) => (
                  <div
                    key={name}
                    className="h-8 px-4 bg-card/50 border border-primary/20 rounded-md flex items-center justify-center backdrop-blur-sm"
                    data-testid={`logo-${name.toLowerCase()}`}
                  >
                    <span className="text-xs font-medium text-muted-foreground">{name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={`relative scroll-zoom ${mounted ? "visible" : ""}`}>
            <div className="relative rounded-xl overflow-hidden edge-glow">
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent z-10 pointer-events-none" />
              <img
                src={heroImage}
                alt="Autonomous retail store visualization"
                className="w-full h-auto object-cover"
                data-testid="img-hero"
              />
              <div className="absolute inset-0 scanlines pointer-events-none" />
            </div>
            
            <div className="absolute -bottom-4 -right-4 bg-card/90 border border-primary/30 rounded-lg p-4 shadow-lg z-20 hidden sm:block backdrop-blur-sm glow-primary">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
                </div>
                <div>
                  <p className="text-sm font-medium">Store Active</p>
                  <p className="text-xs text-muted-foreground">24/7 AI Monitoring</p>
                </div>
              </div>
            </div>

            <div className="absolute -top-4 -left-4 bg-card/90 border border-secondary/30 rounded-lg p-3 shadow-lg z-20 hidden sm:block backdrop-blur-sm glow-secondary">
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-secondary" />
                <span className="text-xs font-medium">Vision AI Active</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
