import { HelpCircle } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How long does it take to implement BYOND in my store?",
    answer: "Typical implementation takes 2-4 weeks depending on store size and complexity. Our team handles the entire process from hardware installation to AI calibration, ensuring minimal disruption to your operations.",
  },
  {
    question: "What hardware is required for autonomous checkout?",
    answer: "BYOND uses a combination of ceiling-mounted cameras, edge computing devices, and optional shelf sensors. All hardware is designed for easy installation and can work with your existing store infrastructure.",
  },
  {
    question: "How accurate is the AI in detecting products?",
    answer: "Our computer vision AI achieves 99.5% accuracy in product detection and tracking. The system continuously learns and improves, adapting to new products and store layouts automatically.",
  },
  {
    question: "What happens if the AI makes a mistake?",
    answer: "In the rare case of an error, our system flags transactions for review. Customers can easily dispute charges through the app, and our support team resolves issues within 24 hours. We also have built-in safeguards to prevent incorrect charges.",
  },
  {
    question: "Can BYOND integrate with my existing POS and inventory systems?",
    answer: "Yes, BYOND offers seamless integration with most major POS systems, inventory management platforms, and ERP solutions. Our API allows for custom integrations as needed.",
  },
  {
    question: "What payment methods are supported?",
    answer: "BYOND supports all major credit and debit cards, mobile wallets (Apple Pay, Google Pay, Samsung Pay), and can be configured to work with store-specific payment methods or loyalty programs.",
  },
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
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          ref={ref}
          className={`text-center mb-16 scroll-animate ${isVisible ? "visible" : ""}`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6">
            <HelpCircle className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">FAQ</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="glow-text">Frequently Asked</span>{" "}
            <span className="text-primary glow-text">Questions</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Everything you need to know about BYOND's autonomous retail technology.
          </p>
        </div>

        <div className={`scroll-animate ${isVisible ? "visible" : ""}`}>
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
                className="bg-card/50 border border-border/50 backdrop-blur-sm rounded-lg px-6 data-[state=open]:border-primary/50 transition-all duration-300"
                data-testid={`faq-${index}`}
              >
                <AccordionTrigger className="text-left hover:no-underline py-5">
                  <span className="font-semibold">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
