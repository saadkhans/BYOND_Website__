import { Card } from "@/components/ui/card";
import { FileText, BookOpen, HelpCircle, ArrowRight } from "lucide-react";

// todo: remove mock functionality - replace with real resources
const resources = [
  {
    icon: FileText,
    type: "Case Study",
    title: "Campus Store: 24/7 Student Convenience",
    description: "How a major university increased late-night sales by 280%",
  },
  {
    icon: BookOpen,
    type: "Whitepaper",
    title: "Vision AI for Retail: A Technical Overview",
    description: "Deep dive into the technology powering autonomous stores",
  },
  {
    icon: HelpCircle,
    type: "FAQ",
    title: "Getting Started with Autonomous Retail",
    description: "Common questions about implementation and operations",
  },
];

export default function Resources() {
  return (
    <section
      id="resources"
      className="py-20 lg:py-28"
      data-testid="section-resources"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Resources & Insights
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our library of case studies, whitepapers, and guides to learn 
            more about autonomous retail.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {resources.map((resource, index) => (
            <Card
              key={index}
              className="p-6 group cursor-pointer hover:border-primary/50 transition-colors"
              data-testid={`resource-${index}`}
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <resource.icon className="w-5 h-5 text-primary group-hover:rotate-6 transition-transform" />
              </div>
              <p className="text-xs text-primary font-medium uppercase tracking-wider mb-2">
                {resource.type}
              </p>
              <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                {resource.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                {resource.description}
              </p>
              <div className="flex items-center text-sm text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                Read More
                <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
