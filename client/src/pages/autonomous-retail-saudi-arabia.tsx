import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import {
  ArrowRight,
  ShoppingCart,
  Cpu,
  Shield,
  Clock,
  BarChart3,
  Building2,
  Dumbbell,
  Store,
  Refrigerator,
  ChevronDown,
} from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import Footer from "@/components/landing/Footer";
import byondLogo from "@assets/byond_logo_transparent.png";
import heroImg from "@assets/outdoor_1765794713664.jpg";
import indoorImg from "@assets/Indoor_store_1765717102208.png";
import interiorImg from "@assets/generated_images/autonomous_convenience_store_interior.png";
import expressImg from "@assets/generated_images/futuristic_autonomous_convenience_store.png";

function SEOHead() {
  useEffect(() => {
    document.title =
      "Autonomous Retail Technology in Saudi Arabia | BYOND";

    const setMeta = (name: string, content: string, property?: boolean) => {
      const attr = property ? "property" : "name";
      let el = document.querySelector(
        `meta[${attr}="${name}"]`
      ) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.content = content;
    };

    setMeta(
      "description",
      "BYOND deploys AI-powered autonomous cashierless smart stores in Saudi Arabia. 24/7 retail solutions using AI vision, sensors, and secure digital payments."
    );
    setMeta(
      "og:title",
      "Autonomous Retail Technology in Saudi Arabia | BYOND",
      true
    );
    setMeta(
      "og:description",
      "BYOND deploys AI-powered autonomous cashierless smart stores in Saudi Arabia. 24/7 retail solutions using AI vision, sensors, and secure digital payments.",
      true
    );
    setMeta(
      "og:url",
      "https://byond.sa/autonomous-retail-saudi-arabia",
      true
    );
    setMeta("og:type", "website", true);
    setMeta(
      "twitter:title",
      "Autonomous Retail Technology in Saudi Arabia | BYOND"
    );
    setMeta(
      "twitter:description",
      "BYOND deploys AI-powered autonomous cashierless smart stores in Saudi Arabia. 24/7 retail solutions using AI vision, sensors, and secure digital payments."
    );
    setMeta("twitter:card", "summary_large_image");

    let canonical = document.querySelector(
      'link[rel="canonical"]'
    ) as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = "https://byond.sa/autonomous-retail-saudi-arabia";

    const orgSchema = {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "BYOND",
      url: "https://byond.sa",
      logo: "https://byond.sa/favicon.png",
      contactPoint: {
        "@type": "ContactPoint",
        email: "info@byond.sa",
        contactType: "customer service",
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: "2981, Ash Shati, Behind Kings road tower",
        addressLocality: "Jeddah",
        addressCountry: "SA",
      },
    };

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Are there autonomous stores in Saudi Arabia?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Fully autonomous AI-powered retail stores are now operating in Saudi Arabia, enabling cashierless shopping experiences through digital entry and automated payment processing.",
          },
        },
        {
          "@type": "Question",
          name: "What is the difference between self-checkout and autonomous retail?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Self-checkout requires customers to scan items manually. Autonomous retail uses AI and sensors to detect products automatically, eliminating the checkout process entirely.",
          },
        },
        {
          "@type": "Question",
          name: "Is autonomous retail secure?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. BYOND integrates secure tokenized payment systems and encrypted cloud infrastructure to ensure safe and compliant transactions.",
          },
        },
        {
          "@type": "Question",
          name: "Can autonomous stores operate 24/7?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Autonomous stores are designed for continuous operation without the need for on-site staff.",
          },
        },
      ],
    };

    let orgScript = document.getElementById(
      "org-jsonld"
    ) as HTMLScriptElement | null;
    if (!orgScript) {
      orgScript = document.createElement("script");
      orgScript.id = "org-jsonld";
      orgScript.type = "application/ld+json";
      document.head.appendChild(orgScript);
    }
    orgScript.textContent = JSON.stringify(orgSchema);

    let faqScript = document.getElementById(
      "faq-jsonld"
    ) as HTMLScriptElement | null;
    if (!faqScript) {
      faqScript = document.createElement("script");
      faqScript.id = "faq-jsonld";
      faqScript.type = "application/ld+json";
      document.head.appendChild(faqScript);
    }
    faqScript.textContent = JSON.stringify(faqSchema);

    return () => {
      document.title =
        "BYOND - Autonomous Retail Solutions | Frictionless Shopping Experience";
      const can = document.querySelector('link[rel="canonical"]');
      if (can) can.remove();
      const org = document.getElementById("org-jsonld");
      if (org) org.remove();
      const faq = document.getElementById("faq-jsonld");
      if (faq) faq.remove();
    };
  }, []);

  return null;
}

const faqItems = [
  {
    q: "Are there autonomous stores in Saudi Arabia?",
    a: "Yes. Fully autonomous AI-powered retail stores are now operating in Saudi Arabia, enabling cashierless shopping experiences through digital entry and automated payment processing.",
  },
  {
    q: "What is the difference between self-checkout and autonomous retail?",
    a: "Self-checkout requires customers to scan items manually. Autonomous retail uses AI and sensors to detect products automatically, eliminating the checkout process entirely.",
  },
  {
    q: "Is autonomous retail secure?",
    a: "Yes. BYOND integrates secure tokenized payment systems and encrypted cloud infrastructure to ensure safe and compliant transactions.",
  },
  {
    q: "Can autonomous stores operate 24/7?",
    a: "Yes. Autonomous stores are designed for continuous operation without the need for on-site staff.",
  },
];

const formats = [
  {
    icon: Store,
    title: "BYOND Oasis",
    desc: "Outdoor autonomous retail units designed for compounds, campuses, and commercial districts.",
  },
  {
    icon: Building2,
    title: "BYOND Emporium",
    desc: "Indoor AI-powered micro-stores suitable for offices, residential towers, and high-traffic environments.",
  },
  {
    icon: Refrigerator,
    title: "BYOND Express",
    desc: "AI smart fridges with controlled access and automated billing.",
  },
  {
    icon: Dumbbell,
    title: "BYOND Fitness",
    desc: "Autonomous supplement retail stores designed for gyms and wellness facilities.",
  },
];

export default function AutonomousRetailSaudiArabia() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const hero = useScrollAnimation();
  const whatIs = useScrollAnimation();
  const howWorks = useScrollAnimation();
  const formatsRef = useScrollAnimation();
  const whyMatters = useScrollAnimation();
  const role = useScrollAnimation();
  const benefits = useScrollAnimation();
  const faqRef = useScrollAnimation();
  const future = useScrollAnimation();
  const cta = useScrollAnimation();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEOHead />

      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-xl border-b border-primary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            <Link
              href="/"
              className="flex items-center gap-2 flex-shrink-0 group"
              data-testid="link-seo-logo"
            >
              <img
                src={byondLogo}
                alt="BYOND"
                className="h-12 w-auto object-contain transition-all duration-300 group-hover:scale-105"
              />
              <span className="font-bold text-xl tracking-tight glow-text">
                BYOND
              </span>
            </Link>
            <div className="hidden md:flex items-center gap-1 flex-wrap">
              <Link href="/" className="px-3 py-2 text-sm text-muted-foreground hover:text-primary transition-all duration-300" data-testid="link-seo-nav-home">Home</Link>
              <Link href="/#solution" className="px-3 py-2 text-sm text-muted-foreground hover:text-primary transition-all duration-300" data-testid="link-seo-nav-solution">Solutions</Link>
              <Link href="/#how-it-works" className="px-3 py-2 text-sm text-muted-foreground hover:text-primary transition-all duration-300" data-testid="link-seo-nav-how">How It Works</Link>
              <Link href="/#about" className="px-3 py-2 text-sm text-muted-foreground hover:text-primary transition-all duration-300" data-testid="link-seo-nav-about">About</Link>
              <Link href="/#contact" className="px-3 py-2 text-sm text-muted-foreground hover:text-primary transition-all duration-300" data-testid="link-seo-nav-contact">Contact</Link>
            </div>
            <div className="flex items-center gap-2">
              <Button
                asChild
                className="glow-primary"
                data-testid="button-seo-demo"
              >
                <a
                  href="https://calendar.app.google/eaufXVmthfypszxw7"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book a Demo
                </a>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-16">
        <section
          className="relative py-16 sm:py-24 overflow-hidden"
          data-testid="section-seo-hero"
        >
          <div className="absolute inset-0 retro-grid opacity-20 pointer-events-none" />
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-[100px] translate-x-1/2 translate-y-1/2" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div
              ref={hero.ref}
              className={`grid lg:grid-cols-2 gap-12 items-center scroll-animate ${hero.isVisible ? "visible" : ""}`}
            >
              <div className="space-y-6">
                <h1
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight"
                  data-testid="text-seo-h1"
                >
                  <span className="glow-text">Autonomous Retail</span>
                  <br />
                  <span className="text-primary glow-text">
                    Technology in Saudi Arabia
                  </span>
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Saudi Arabia is entering a new era of retail innovation.
                  Autonomous retail technology is transforming how people shop,
                  and BYOND is leading the commercial deployment of fully
                  autonomous, AI-powered smart stores across the Kingdom.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  BYOND designs, deploys, and operates 24/7 cashierless retail
                  environments powered by artificial intelligence, IoT sensors,
                  secure tokenized payments, and real-time analytics.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Button
                    asChild
                    size="lg"
                    className="glow-primary"
                    data-testid="button-seo-hero-demo"
                  >
                    <a
                      href="https://calendar.app.google/eaufXVmthfypszxw7"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Talk to BYOND
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    data-testid="link-seo-hero-solutions"
                  >
                    <Link href="/#solution">Our Solutions</Link>
                  </Button>
                </div>
              </div>
              <div className="relative aspect-[4/3] rounded-md overflow-hidden border border-primary/20">
                <img
                  src={heroImg}
                  alt="BYOND autonomous cashierless store in Saudi Arabia"
                  className="w-full h-full object-cover"
                  width={800}
                  height={600}
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
              </div>
            </div>
          </div>
        </section>

        <section
          className="py-16 sm:py-20"
          data-testid="section-what-is"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              ref={whatIs.ref}
              className={`scroll-animate ${whatIs.isVisible ? "visible" : ""}`}
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-6">
                <span className="glow-text">What Is Autonomous Retail?</span>
              </h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Autonomous retail is a store format that allows customers to:
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  { icon: ShoppingCart, text: "Scan to enter" },
                  { icon: Store, text: "Pick up products" },
                  { icon: ArrowRight, text: "Walk out without checkout lines" },
                  { icon: Shield, text: "Be charged automatically" },
                ].map((item) => (
                  <li
                    key={item.text}
                    className="flex items-center gap-3 text-muted-foreground"
                  >
                    <span className="w-8 h-8 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-4 h-4 text-primary" />
                    </span>
                    {item.text}
                  </li>
                ))}
              </ul>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                There are no cashiers and no manual barcode scanning.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                The system uses AI vision and sensor technology to detect
                products taken from shelves and automatically processes secure
                digital payments when the customer exits.
              </p>
            </div>
          </div>
        </section>

        <section
          className="py-16 sm:py-20 relative"
          data-testid="section-how-works"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div
              ref={howWorks.ref}
              className={`scroll-animate ${howWorks.isVisible ? "visible" : ""}`}
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-8">
                <span className="glow-text">
                  How Autonomous Store Technology Works
                </span>
              </h2>
              <div className="grid md:grid-cols-2 gap-8 items-start">
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-primary">
                    BYOND smart stores operate using:
                  </h3>
                  <ul className="space-y-3">
                    {[
                      "AI-powered product detection",
                      "Cloud-based inventory management",
                      "Secure tokenized payment integration",
                      "Real-time sales analytics",
                      "Remote monitoring and system management",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-muted-foreground"
                      >
                        <Cpu className="w-4 h-4 text-primary flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-secondary">
                    This enables:
                  </h3>
                  <ul className="space-y-3">
                    {[
                      "24/7 unmanned operation",
                      "Lower operational costs",
                      "Real-time inventory visibility",
                      "Reduced shrinkage",
                      "Data-driven retail performance",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-muted-foreground"
                      >
                        <BarChart3 className="w-4 h-4 text-secondary flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-10 aspect-[16/9] rounded-md overflow-hidden border border-primary/20 max-w-3xl mx-auto">
                <img
                  src={indoorImg}
                  alt="AI smart store technology in KSA"
                  className="w-full h-full object-cover"
                  width={960}
                  height={540}
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        <section
          className="py-16 sm:py-20"
          data-testid="section-formats"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              ref={formatsRef.ref}
              className={`scroll-animate ${formatsRef.isVisible ? "visible" : ""}`}
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                <span className="glow-text">
                  BYOND Autonomous Retail Formats
                </span>
              </h2>
              <p className="text-muted-foreground mb-8">
                BYOND offers multiple smart retail formats across Saudi Arabia:
              </p>

              <div className="grid sm:grid-cols-2 gap-6 mb-10">
                {formats.map((fmt) => (
                  <Card
                    key={fmt.title}
                    className="p-6 border-primary/10"
                    data-testid={`card-format-${fmt.title.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <div className="flex items-start gap-4">
                      <span className="w-10 h-10 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                        <fmt.icon className="w-5 h-5 text-primary" />
                      </span>
                      <div>
                        <h3 className="font-semibold text-lg mb-2">
                          {fmt.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {fmt.desc}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="aspect-[4/3] rounded-md overflow-hidden border border-primary/20">
                  <img
                    src={interiorImg}
                    alt="Autonomous retail smart store interior in Saudi Arabia"
                    className="w-full h-full object-cover"
                    width={640}
                    height={480}
                    loading="lazy"
                  />
                </div>
                <div className="aspect-[4/3] rounded-md overflow-hidden border border-primary/20">
                  <img
                    src={expressImg}
                    alt="BYOND Express AI smart fridge in Saudi Arabia"
                    className="w-full h-full object-cover"
                    width={640}
                    height={480}
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="py-16 sm:py-20 relative"
          data-testid="section-why-matters"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-secondary/5 to-transparent pointer-events-none" />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div
              ref={whyMatters.ref}
              className={`scroll-animate ${whyMatters.isVisible ? "visible" : ""}`}
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-6">
                <span className="glow-text">
                  Why Autonomous Retail Matters in Saudi Arabia
                </span>
              </h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Saudi Arabia is rapidly advancing digital transformation under
                Vision 2030. Autonomous retail technology supports:
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  "AI adoption across industries",
                  "Smart city development",
                  "Contactless payment growth",
                  "24/7 convenience infrastructure",
                  "Operational efficiency in retail",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-muted-foreground"
                  >
                    <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-muted-foreground leading-relaxed">
                As consumer expectations shift toward speed and convenience,
                autonomous store technology is becoming a critical next step in
                the evolution of Saudi retail.
              </p>
            </div>
          </div>
        </section>

        <section
          className="py-16 sm:py-20"
          data-testid="section-byond-role"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              ref={role.ref}
              className={`scroll-animate ${role.isVisible ? "visible" : ""}`}
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-6">
                <span className="glow-text">
                  BYOND's Role in Saudi Autonomous Retail
                </span>
              </h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                BYOND is a Saudi-founded AI retail technology company
                commercially deploying fully autonomous smart stores in the
                Kingdom.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Unlike self-checkout systems or vending machines, BYOND operates
                fully cashierless environments where:
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  "Entry is digitally controlled",
                  "Products are automatically detected",
                  "Payment is processed without traditional checkout",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-muted-foreground"
                  >
                    <span className="w-2 h-2 rounded-full bg-secondary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-muted-foreground leading-relaxed">
                BYOND's Smart Retail-as-a-Service model allows property owners,
                gyms, universities, and developers to deploy autonomous stores
                without upfront retail complexity.
              </p>
            </div>
          </div>
        </section>

        <section
          className="py-16 sm:py-20 relative"
          data-testid="section-benefits-ksa"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div
              ref={benefits.ref}
              className={`scroll-animate ${benefits.isVisible ? "visible" : ""}`}
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-6">
                <span className="glow-text">
                  Benefits of AI Smart Stores in KSA
                </span>
              </h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Autonomous retail provides measurable advantages:
              </p>
              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                {[
                  { icon: Clock, text: "Reduced manpower dependency" },
                  { icon: BarChart3, text: "Lower operating costs" },
                  { icon: Clock, text: "24/7 availability" },
                  { icon: Cpu, text: "Higher retail efficiency" },
                  { icon: ShoppingCart, text: "Improved customer convenience" },
                  { icon: BarChart3, text: "Real-time business intelligence" },
                ].map((item) => (
                  <div
                    key={item.text}
                    className="flex items-center gap-3 text-muted-foreground"
                  >
                    <span className="w-8 h-8 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-4 h-4 text-primary" />
                    </span>
                    {item.text}
                  </div>
                ))}
              </div>
              <p className="text-muted-foreground leading-relaxed">
                For developers and property operators, autonomous stores
                increase retail value without requiring large physical
                footprints or staffing structures.
              </p>
            </div>
          </div>
        </section>

        <section
          className="py-16 sm:py-20"
          data-testid="section-faq"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              ref={faqRef.ref}
              className={`scroll-animate ${faqRef.isVisible ? "visible" : ""}`}
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-8">
                <span className="glow-text">Frequently Asked Questions</span>
              </h2>
              <div className="space-y-3">
                {faqItems.map((item, i) => (
                  <details
                    key={i}
                    className="group border border-primary/15 rounded-md overflow-hidden"
                    data-testid={`faq-item-${i}`}
                  >
                    <summary className="flex items-center justify-between gap-4 cursor-pointer px-5 py-4 text-left font-medium hover:bg-primary/5 transition-colors">
                      <span>{item.q}</span>
                      <ChevronDown className="w-4 h-4 text-primary flex-shrink-0 transition-transform group-open:rotate-180" />
                    </summary>
                    <div className="px-5 pb-4 text-muted-foreground leading-relaxed">
                      {item.a}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          className="py-16 sm:py-20 relative"
          data-testid="section-future"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-secondary/5 to-transparent pointer-events-none" />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div
              ref={future.ref}
              className={`scroll-animate ${future.isVisible ? "visible" : ""}`}
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-6">
                <span className="glow-text">
                  The Future of Retail in Saudi Arabia
                </span>
              </h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Autonomous retail technology represents the next evolution of
                smart infrastructure in the Kingdom.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                As AI, IoT, and digital payments continue expanding, Saudi
                Arabia is positioned to become a regional leader in intelligent
                retail ecosystems.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                BYOND is committed to advancing this transformation by scaling
                fully autonomous, AI-powered smart stores across Saudi Arabia
                and the GCC.
              </p>
            </div>
          </div>
        </section>

        <section
          className="py-16 sm:py-24 relative overflow-hidden"
          data-testid="section-cta"
        >
          <div className="absolute inset-0 retro-grid opacity-20 pointer-events-none" />
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-[80px]" />
          <div className="absolute top-0 right-1/4 w-64 h-64 bg-secondary/10 rounded-full blur-[80px]" />

          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div
              ref={cta.ref}
              className={`text-center scroll-animate ${cta.isVisible ? "visible" : ""}`}
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                <span className="glow-text">Partner With</span>{" "}
                <span className="text-primary glow-text">BYOND</span>
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
                If you are a property developer, gym operator, university, real
                estate company, or commercial landlord looking to introduce
                autonomous retail technology in Saudi Arabia, contact BYOND to
                explore deployment opportunities.
              </p>
              <Button
                asChild
                size="lg"
                className="glow-primary"
                data-testid="button-seo-cta"
              >
                <a
                  href="https://calendar.app.google/eaufXVmthfypszxw7"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Talk to BYOND
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
                <Link
                  href="/#solution"
                  className="hover:text-primary transition-colors"
                  data-testid="link-cta-solutions"
                >
                  Solutions
                </Link>
                <Link
                  href="/#how-it-works"
                  className="hover:text-primary transition-colors"
                  data-testid="link-cta-how-it-works"
                >
                  How It Works
                </Link>
                <Link
                  href="/#about"
                  className="hover:text-primary transition-colors"
                  data-testid="link-cta-about"
                >
                  About BYOND
                </Link>
                <Link
                  href="/#contact"
                  className="hover:text-primary transition-colors"
                  data-testid="link-cta-contact"
                >
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
