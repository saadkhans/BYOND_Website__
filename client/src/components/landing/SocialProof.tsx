import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Quote, Star, Building2 } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import neomLogo from "@assets/NEOM_1765789352056.png";
import kaustLogo from "@assets/KAUST_1765789352056.png";
import in2Logo from "@assets/IN2_fitness_1765789352055.png";
import effatLogo from "@assets/Effat_logo_1765789352055.png";
import kafdLogo from "@assets/kafd_1765789352056.png";
import emaarLogo from "@assets/Emaar-Properties-Logo_1765789352056.png";

const customerLogos = [
  { name: "Neom", logo: neomLogo },
  { name: "KAUST", logo: kaustLogo },
  { name: "IN2 Fitness", logo: in2Logo },
  { name: "Effat University", logo: effatLogo },
  { name: "KAFD", logo: kafdLogo },
  { name: "Emaar", logo: emaarLogo },
];

// todo: remove mock functionality - replace with real testimonials
const testimonials = [
  {
    quote:
      "BYOND's AI transformed our campus stores completely. Students love the convenience of just walking out, and we've seen a 30% increase in sales during off-hours. The computer vision accuracy is remarkable.",
    name: "Sarah Chen",
    role: "VP of Retail Operations",
    company: "University Services Inc.",
    initials: "SC",
    rating: 5,
  },
  {
    quote:
      "The implementation was seamless—our stores were autonomous within weeks. What impressed us most was how the AI adapted to our unique product mix and store layouts.",
    name: "Marcus Johnson",
    role: "Director of Innovation",
    company: "PetroMax Fuel",
    initials: "MJ",
    rating: 5,
  },
  {
    quote:
      "Real-time inventory insights have reduced our stockouts by 60%. The AI doesn't just track transactions—it predicts demand and alerts us before shelves empty. It's like having a genius store manager.",
    name: "Emily Rodriguez",
    role: "Operations Manager",
    company: "QuickMart Group",
    initials: "ER",
    rating: 5,
  },
];


const stats = [
  { value: "500+", label: "Stores Deployed", description: "Across 4 continents" },
  { value: "12M+", label: "Transactions Processed", description: "With 99.5% accuracy" },
  { value: "15", label: "Countries", description: "And growing rapidly" },
  { value: "$2B+", label: "GMV Processed", description: "Through our platform" },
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
            <span className="text-sm font-medium text-secondary">Trusted Worldwide</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="glow-text">Trusted by</span>{" "}
            <span className="text-secondary glow-text-secondary">Industry Leaders</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Join hundreds of retailers who have already made the switch to 
            AI-powered autonomous operations.
          </p>
        </div>

        <div className={`flex flex-wrap justify-center gap-6 mb-16 stagger-children ${isVisible ? "visible" : ""}`}>
          {customerLogos.map((customer) => (
            <div
              key={customer.name}
              className="h-20 w-40 px-4 bg-white/90 rounded-lg flex items-center justify-center hover:scale-105 transition-all duration-300"
              data-testid={`logo-customer-${customer.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <img 
                src={customer.logo} 
                alt={customer.name} 
                className="max-h-14 max-w-full object-contain"
              />
            </div>
          ))}
        </div>

        <div className={`grid md:grid-cols-3 gap-6 mb-16 stagger-children ${isVisible ? "visible" : ""}`}>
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

        <div className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children ${isVisible ? "visible" : ""}`}>
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="p-6 text-center bg-card/50 border-border/50 backdrop-blur-sm group hover:glow-secondary transition-all duration-300"
              data-testid={`stat-${index}`}
            >
              <p className="text-4xl lg:text-5xl font-bold text-primary mb-2 glow-text group-hover:text-secondary transition-colors">
                {stat.value}
              </p>
              <p className="font-medium mb-1">{stat.label}</p>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
