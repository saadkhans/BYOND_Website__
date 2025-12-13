import { Card } from "@/components/ui/card";
import { FileText, Video, HelpCircle, ArrowRight, Sparkles, Store } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const resources = [
  {
    icon: Store,
    type: "Product Guide",
    title: "BYOND Emporium: Full Smart Store",
    description: "Learn how our flagship indoor smart stores work, from entry to exit, and everything in between.",
    readTime: "5 min read",
  },
  {
    icon: FileText,
    type: "Case Study",
    title: "BYOND Oasis: Outdoor Deployment",
    description: "See how standalone outdoor kiosks bring autonomous retail to communities and public spaces.",
    readTime: "8 min read",
  },
  {
    icon: Video,
    type: "Demo Video",
    title: "BYOND Express: Smart Fridges in Action",
    description: "Watch how our AI-powered smart fridges work in gyms, offices, and hotels around the region.",
    readTime: "3 min watch",
  },
  {
    icon: HelpCircle,
    type: "FAQ",
    title: "Getting Started with BYOND",
    description: "Common questions about implementation, the BYOND app, payment methods, and ongoing support.",
    readTime: "5 min read",
  },
];

const highlights = [
  { title: "Quick Installation", value: "2-4 weeks", trend: "From contract to launch" },
  { title: "App Downloads", value: "iOS & Android", trend: "Available now" },
  { title: "Support", value: "24/7", trend: "Always available" },
];

export default function Resources() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="resources"
      className="py-20 lg:py-28 relative overflow-hidden"
      data-testid="section-resources"
    >
      <div className="absolute inset-0 retro-gradient pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          ref={ref}
          className={`text-center mb-16 scroll-animate ${isVisible ? "visible" : ""}`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Learn More</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="glow-text">Resources &</span>{" "}
            <span className="text-primary glow-text">Guides</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Explore our guides, case studies, and FAQs to learn more about 
            BYOND's autonomous retail solutions.
          </p>
        </div>

        <div className={`grid sm:grid-cols-3 gap-4 mb-12 stagger-children ${isVisible ? "visible" : ""}`}>
          {highlights.map((highlight, index) => (
            <div
              key={index}
              className="p-4 rounded-xl bg-card/50 border border-border/50 backdrop-blur-sm text-center"
            >
              <p className="text-2xl font-bold text-primary glow-text mb-1">{highlight.value}</p>
              <p className="text-sm font-medium mb-1">{highlight.title}</p>
              <p className="text-xs text-secondary">{highlight.trend}</p>
            </div>
          ))}
        </div>

        <div className={`grid md:grid-cols-2 gap-6 stagger-children ${isVisible ? "visible" : ""}`}>
          {resources.map((resource, index) => (
            <Card
              key={index}
              className="p-6 group cursor-pointer bg-card/50 border-border/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 hover:glow-primary"
              data-testid={`resource-${index}`}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <resource.icon className="w-6 h-6 group-hover:rotate-6 transition-transform" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs text-primary font-medium uppercase tracking-wider">
                      {resource.type}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {resource.readTime}
                    </span>
                  </div>
                  <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                    {resource.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {resource.description}
                  </p>
                  <div className="flex items-center text-sm text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
