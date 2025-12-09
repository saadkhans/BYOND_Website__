import { QrCode, Eye, LogOut, LineChart } from "lucide-react";

const steps = [
  {
    icon: QrCode,
    title: "Enter",
    description: "Customers enter using QR code, mobile app, or contactless card. No barriers, no friction.",
  },
  {
    icon: Eye,
    title: "Shop",
    description: "Our computer vision tracks every item picked up or returned. No scanning required.",
  },
  {
    icon: LogOut,
    title: "Walk Out",
    description: "Simply leave the store. Payment processes automatically through linked payment method.",
  },
  {
    icon: LineChart,
    title: "Operate & Optimize",
    description: "Access real-time analytics dashboard to monitor sales, inventory, and customer patterns.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-20 lg:py-28 bg-muted/30"
      data-testid="section-how-it-works"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            How It Works
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Four simple steps to frictionless shopping. Our technology handles the complexity 
            so your customers enjoy a seamless experience.
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-1/2" />
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative flex flex-col items-center text-center"
                data-testid={`step-${index}`}
              >
                <div className="relative z-10 w-16 h-16 rounded-full bg-primary flex items-center justify-center mb-6 shadow-lg">
                  <step.icon className="w-7 h-7 text-primary-foreground" />
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-card border border-border text-xs font-bold flex items-center justify-center">
                    {index + 1}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
