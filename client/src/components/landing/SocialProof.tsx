import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Quote, Star, Building2 } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const testimonials = [
  {
    quote:
      "BYOND's smart store technology has transformed our retail operations. The AI accuracy is impressive, and our customers love the grab-and-go convenience.",
    name: "Ahmed Al-Rashid",
    role: "Director of Operations",
    company: "Mall of Arabia",
    initials: "AR",
    rating: 5,
  },
  {
    quote:
      "The implementation was seamless. Within weeks, we had a fully autonomous store running 24/7. The real-time analytics help us optimize inventory daily.",
    name: "Sarah Hassan",
    role: "VP of Innovation",
    company: "Retail Holdings MENA",
    initials: "SH",
    rating: 5,
  },
  {
    quote:
      "BYOND Express fridges are perfect for our fitness centers. Members can grab their protein shakes and go—no waiting, no hassle. It's exactly what we needed.",
    name: "Mohammed Al-Fayed",
    role: "CEO",
    company: "FitLife Gyms",
    initials: "MF",
    rating: 5,
  },
];

const stats = [
  { value: "3", label: "Product Lines", description: "Emporium, Oasis, Express" },
  { value: "24/7", label: "Operation", description: "Always open, always ready" },
  { value: "99.5%", label: "AI Accuracy", description: "Industry-leading precision" },
  { value: "0 sec", label: "Checkout Time", description: "Just walk out" },
];

export default function SocialProof() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="about"
      className="py-20 lg:py-28 relative overflow-hidden"
      data-testid="section-social-proof"
    >
      <div className="absolute inset-0 retro-grid opacity-30 pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          ref={ref}
          className={`text-center mb-16 scroll-animate ${isVisible ? "visible" : ""}`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/30 mb-6">
            <Building2 className="w-4 h-4 text-secondary" />
            <span className="text-sm font-medium text-secondary">About BYOND</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="glow-text">The Smart Market</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            BYOND is pioneering autonomous retail in the Middle East. Our AI-powered 
            smart stores let customers walk in, grab what they need, and go—no checkout required.
          </p>
        </div>

        <div className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 stagger-children ${isVisible ? "visible" : ""}`}>
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="p-6 text-center bg-card/50 border-border/50 backdrop-blur-sm group hover:glow-primary transition-all duration-300"
              data-testid={`stat-${index}`}
            >
              <p className="text-4xl lg:text-5xl font-bold text-primary mb-2 glow-text">
                {stat.value}
              </p>
              <p className="font-medium mb-1">{stat.label}</p>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </Card>
          ))}
        </div>

        <div className={`grid md:grid-cols-3 gap-6 stagger-children ${isVisible ? "visible" : ""}`}>
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-6 bg-card/50 border-border/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 group hover:glow-primary"
              data-testid={`testimonial-${index}`}
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <Quote className="w-8 h-8 text-primary/30 mb-4" />
              <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-3">
                <Avatar className="border-2 border-primary/30">
                  <AvatarFallback className="bg-primary/20 text-primary">
                    {testimonial.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-sm">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
