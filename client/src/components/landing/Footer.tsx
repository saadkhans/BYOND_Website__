import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ArrowRight, Mail, MapPin, Sparkles } from "lucide-react";
import { SiLinkedin, SiInstagram } from "react-icons/si";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { Link } from "wouter";
import byondLogo from "@assets/byond_logo_transparent.png";

const footerLinks = {
  product: [
    { label: "Solution", href: "#solution" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Use Cases", href: "#use-cases" },
    { label: "Technology", href: "#technology" },
  ],
  company: [
    { label: "About Us", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  resources: [
    { label: "FAQ", href: "#resources" },
    { label: "Autonomous Retail in Saudi Arabia", href: "/autonomous-retail-saudi-arabia", isRoute: true },
  ],
};

export default function Footer() {
  const { ref, isVisible } = useScrollAnimation();

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer
      id="contact"
      className="relative pt-20 pb-8 overflow-hidden"
      data-testid="section-footer"
    >
      <div className="absolute inset-0 retro-grid opacity-20 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-[80px]" />
      <div className="absolute top-0 right-1/4 w-64 h-64 bg-secondary/10 rounded-full blur-[80px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          ref={ref}
          className={`mb-16 scroll-animate ${isVisible ? "visible" : ""}`}
        >
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6 neon-pulse">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Get Started Today</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              <span className="glow-text">Ready to Transform</span>
              <br />
              <span className="text-primary glow-text">Your Retail Space?</span>
            </h2>
            <p className="text-muted-foreground mb-6 text-lg">
              Book a personalized demo to see how BYOND's AI-powered autonomous retail 
              can revolutionize your stores.
            </p>
            <Button asChild size="lg" className="glow-primary" data-testid="button-footer-demo">
              <a href="https://calendar.app.google/eaufXVmthfypszxw7" target="_blank" rel="noopener noreferrer">
                Book a Demo
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>

        <Separator className="mb-12 bg-primary/20" />

        <div className={`grid sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-12 stagger-children ${isVisible ? "visible" : ""}`}>
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <img
                src={byondLogo}
                alt="BYOND"
                className="h-12 w-auto object-contain"
              />
              <span className="font-bold text-xl glow-text">BYOND</span>
            </div>
            <p className="text-muted-foreground text-sm mb-4 max-w-xs">
              AI-powered autonomous retail solutions that transform how people shop 
              and how retailers operate. The future of retail is here.
            </p>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <span>2981, Ash Shati, Behind Kings road tower, Jeddah, KSA</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                <span>info@byond.sa</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  {"isRoute" in link && link.isRoute ? (
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {link.label}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="mb-8 bg-primary/20" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            2024 BYOND. All rights reserved. Powered by AI.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://www.linkedin.com/company/byondsa"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg bg-card/50 border border-border/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300"
              data-testid="link-social-linkedin"
            >
              <SiLinkedin className="w-5 h-5" />
            </a>
            <a
              href="https://www.instagram.com/byond.ksa/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg bg-card/50 border border-border/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300"
              data-testid="link-social-instagram"
            >
              <SiInstagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
