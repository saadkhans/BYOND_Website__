import { Card } from "@/components/ui/card";
import { FileText, BookOpen, HelpCircle, ArrowRight, Video, Sparkles } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

// todo: remove mock functionality - replace with real resources
const resources = [
  {
    icon: FileText,
    type: "Case Study",
    title: "Campus Store: 24/7 Student Convenience",
    description: "How a major university increased late-night sales by 280% and improved student satisfaction with AI-powered autonomous retail.",
    readTime: "8 min read",
  },
  {
    icon: BookOpen,
    type: "Whitepaper",
    title: "Vision AI for Retail: A Technical Deep Dive",
    description: "Comprehensive overview of computer vision technology, neural network architectures, and edge computing in modern retail environments.",
    readTime: "15 min read",
  },
  {
    icon: Video,
    type: "Webinar",
    title: "Future of Retail: AI & Automation",
    description: "Industry experts discuss trends in autonomous retail, customer expectations, and the technology driving the next decade of shopping.",
    readTime: "45 min watch",
  },
  {
    icon: HelpCircle,
    type: "FAQ",
    title: "Getting Started with Autonomous Retail",
    description: "Common questions about implementation timelines, hardware requirements, ROI expectations, and ongoing support for your autonomous store.",
    readTime: "5 min read",
  },
];

const insights = [
  { title: "AI Accuracy Rate", value: "99.5%", trend: "+2.3% YoY" },
  { title: "Avg. Implementation", value: "4 weeks", trend: "50% faster" },
  { title: "Customer Satisfaction", value: "94%", trend: "+12% vs traditional" },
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
            <span className="text-primary glow-text">Insights</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Explore our library of case studies, whitepapers, and guides to learn 
            more about AI-powered autonomous retail.
          </p>
        </div>

        <div className={`grid sm:grid-cols-3 gap-4 mb-12 stagger-children ${isVisible ? "visible" : ""}`}>
          {insights.map((insight, index) => (
            <div
              key={index}
              className="p-4 rounded-xl bg-card/50 border border-border/50 backdrop-blur-sm text-center"
            >
              <p className="text-2xl font-bold text-primary glow-text mb-1">{insight.value}</p>
              <p className="text-sm font-medium mb-1">{insight.title}</p>
              <p className="text-xs text-secondary">{insight.trend}</p>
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
                    Read More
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
