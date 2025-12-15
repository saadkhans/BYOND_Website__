import { Card } from "@/components/ui/card";
import { Building2 } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import neomLogo from "@assets/NEOM_1765789352056.png";
import kaustLogo from "@assets/KAUST_1765789352056.png";
import in2Logo from "@assets/IN2_fitness_1765789352055.png";
import effatLogo from "@assets/Effat_logo_1765789352055.png";
import kafdLogo from "@assets/kafd_1765789352056.png";
import emaarLogo from "@assets/Emaar-Properties-Logo_1765789352056.png";

const customerLogos = [
  { name: "Neom", logo: neomLogo, invert: false },
  { name: "KAUST", logo: kaustLogo, invert: false },
  { name: "IN2 Fitness", logo: in2Logo, invert: false },
  { name: "Effat University", logo: effatLogo, invert: false },
  { name: "KAFD", logo: kafdLogo, invert: false },
  { name: "Emaar", logo: emaarLogo, invert: true },
];



const stats = [
  { value: "30+", label: "Locations Deployed", description: "Across KSA" },
  { value: "1M+", label: "Transactions Processed", description: "With 99.5% accuracy" },
  { value: "4", label: "Major Cities Covered", description: "And expanding" },
  { value: "700K+", label: "GMV Processed", description: "In 6 months" },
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
              className="h-20 w-40 px-4 bg-card/30 backdrop-blur-sm border border-border/30 rounded-lg flex items-center justify-center hover:scale-105 hover:bg-card/50 transition-all duration-300"
              data-testid={`logo-customer-${customer.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <img 
                src={customer.logo} 
                alt={customer.name} 
                className={`max-h-14 max-w-full object-contain ${customer.invert ? "invert" : ""}`}
              />
            </div>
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
