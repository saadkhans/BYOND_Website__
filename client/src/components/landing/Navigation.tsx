import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useTheme } from "@/components/ThemeProvider";
import { Menu, Moon, Sun, X } from "lucide-react";
import byondLogo from "@assets/byond_logo_transparent.png";

const navLinks = [
  { label: "Solution", href: "#solution" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Use Cases", href: "#use-cases" },
  { label: "Deployments", href: "#deployments" },
  { label: "Benefits", href: "#benefits" },
  { label: "Technology", href: "#technology" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#resources" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileOpen(false);
  };

  return (
    <nav
      data-testid="navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-background/90 backdrop-blur-xl border-b border-primary/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          <a
            href="#"
            className="flex items-center gap-2 flex-shrink-0 group"
            data-testid="link-logo"
          >
            <img
              src={byondLogo}
              alt="BYOND"
              className="h-12 w-auto object-contain transition-all duration-300 group-hover:scale-105"
            />
            <span className="font-bold text-xl tracking-tight glow-text">BYOND</span>
          </a>

          <div className="hidden lg:flex items-center gap-1 flex-wrap">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.href)}
                className="px-3 py-2 text-sm text-muted-foreground hover:text-primary transition-all duration-300 hover:glow-text"
                data-testid={`link-nav-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Button
              size="icon"
              variant="ghost"
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
              className="flex-shrink-0"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>

            <Button
              asChild
              className="hidden sm:inline-flex glow-primary"
              data-testid="button-book-demo"
            >
              <a href="https://calendar.app.google/eaufXVmthfypszxw7" target="_blank" rel="noopener noreferrer">
                Book a Demo
              </a>
            </Button>

            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button size="icon" variant="ghost" data-testid="button-mobile-menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] p-0 border-l border-primary/30">
                <div className="flex flex-col h-full retro-gradient">
                  <div className="flex items-center justify-between p-4 border-b border-primary/20">
                    <span className="font-semibold glow-text">Menu</span>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => setMobileOpen(false)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex flex-col p-4 gap-1">
                    {navLinks.map((link) => (
                      <button
                        key={link.label}
                        onClick={() => scrollToSection(link.href)}
                        className="px-4 py-3 text-left text-sm rounded-md hover:bg-primary/10 hover:text-primary transition-all duration-300"
                        data-testid={`link-mobile-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        {link.label}
                      </button>
                    ))}
                  </div>
                  <div className="mt-auto p-4 border-t border-primary/20">
                    <Button asChild className="w-full glow-primary" data-testid="button-mobile-demo">
                      <a href="https://calendar.app.google/eaufXVmthfypszxw7" target="_blank" rel="noopener noreferrer">
                        Book a Demo
                      </a>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
