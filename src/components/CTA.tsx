import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Mail } from "lucide-react";

export const CTA = () => {
  return (
    <section className="py-24 relative">
      <div className="container px-4 md:px-6">
        <Card className="max-w-4xl mx-auto p-12 bg-gradient-to-br from-card to-secondary/20 border-accent/20 relative overflow-hidden">
          {/* Accent glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-[100px]" />
          
          <div className="relative z-10 text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to Connect Your Data?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Schedule a consultation to discuss your data architecture and explore how custom MCP implementations can unlock AI capabilities for your business.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Button variant="hero" size="lg" className="group">
                <Mail className="mr-2 w-4 h-4" />
                Get In Touch
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button variant="outline" size="lg">
                View Technical Docs
              </Button>
            </div>

            <p className="text-sm text-muted-foreground pt-4">
              Trusted by enterprise teams building production AI systems
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
};
