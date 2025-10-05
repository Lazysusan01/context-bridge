import { useRef } from "react";
import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { Solution } from "@/components/Solution";
import { Capabilities } from "@/components/Capabilities";
import { UseCases } from "@/components/UseCases";
import { CTA } from "@/components/CTA";
import { Particles } from "@/components/Particles";

const Index = () => {
  const ctaRef = useRef<HTMLDivElement>(null);

  const handleConsultationClick = () => {
    ctaRef.current?.scrollIntoView({ behavior: 'smooth' });
    // Trigger the modal after scrolling
    setTimeout(() => {
      const ctaButton = ctaRef.current?.querySelector('button') as HTMLButtonElement;
      ctaButton?.click();
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background relative">
      <Particles />
      <Hero onConsultationClick={handleConsultationClick} />
      <Problem />
      <Solution />
      <Capabilities />
      <UseCases />
      <div ref={ctaRef}>
        <CTA />
      </div>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-2xl font-bold font-mono">
              Context<span className="text-accent">Bridge</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 Context Bridge. Enterprise MCP Solutions.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
