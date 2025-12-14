import Navigation from "@/components/landing/Navigation";
import Hero from "@/components/landing/Hero";
import ValueProposition from "@/components/landing/ValueProposition";
import HowItWorks from "@/components/landing/HowItWorks";
import UseCases from "@/components/landing/UseCases";
import Deployments from "@/components/landing/Deployments";
import Benefits from "@/components/landing/Benefits";
import Technology from "@/components/landing/Technology";
import SocialProof from "@/components/landing/SocialProof";
import Resources from "@/components/landing/Resources";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main>
        <Hero />
        <ValueProposition />
        <HowItWorks />
        <UseCases />
        <Deployments />
        <Benefits />
        <Technology />
        <SocialProof />
        <Resources />
      </main>
      <Footer />
    </div>
  );
}
