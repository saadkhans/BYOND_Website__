import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Quote } from "lucide-react";

// todo: remove mock functionality - replace with real testimonials
const testimonials = [
  {
    quote:
      "BYOND transformed our campus stores. Students love the convenience, and we've seen a 30% increase in sales during off-hours.",
    name: "Sarah Chen",
    role: "VP of Retail Operations",
    company: "University Services Inc.",
    initials: "SC",
  },
  {
    quote:
      "The implementation was seamless. Within weeks, our convenience stores were operating 24/7 with minimal staff oversight.",
    name: "Marcus Johnson",
    role: "Director of Innovation",
    company: "PetroMax Fuel",
    initials: "MJ",
  },
  {
    quote:
      "Real-time inventory insights have reduced our stockouts by 60%. It's like having a store manager watching every shelf.",
    name: "Emily Rodriguez",
    role: "Operations Manager",
    company: "QuickMart Group",
    initials: "ER",
  },
];

// todo: remove mock functionality - replace with real logos
const customerLogos = [
  "RetailCo",
  "FreshMart",
  "QuickStop",
  "UrbanGo",
  "ShopSmart",
  "GroceryPlus",
];

const stats = [
  { value: "500+", label: "Stores Deployed" },
  { value: "12M+", label: "Transactions Processed" },
  { value: "15", label: "Countries" },
];

export default function SocialProof() {
  return (
    <section
      id="about"
      className="py-20 lg:py-28 bg-muted/30"
      data-testid="section-social-proof"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Join hundreds of retailers who have already made the switch to 
            autonomous operations.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 mb-16">
          {customerLogos.map((logo) => (
            <div
              key={logo}
              className="h-12 px-6 bg-card border border-border rounded-lg flex items-center justify-center"
              data-testid={`logo-customer-${logo.toLowerCase()}`}
            >
              <span className="text-sm font-medium text-muted-foreground">
                {logo}
              </span>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6" data-testid={`testimonial-${index}`}>
              <Quote className="w-8 h-8 text-primary/30 mb-4" />
              <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-3">
                <Avatar>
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

        <div className="grid sm:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-6"
              data-testid={`stat-${index}`}
            >
              <p className="text-4xl lg:text-5xl font-bold text-primary mb-2">
                {stat.value}
              </p>
              <p className="text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
