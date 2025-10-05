import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowRight, Mail } from "lucide-react";
import { toast } from "@/hooks/use-toast";

export const CTA = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.email || !formData.name) {
      toast({
        title: "Missing information",
        description: "Please provide your name and email.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Request received!",
      description: "We'll get back to you within 24 hours.",
    });
    
    setIsModalOpen(false);
    setFormData({ name: "", email: "", message: "" });
  };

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
              <Button variant="hero" size="lg" className="group" onClick={() => setIsModalOpen(true)}>
                <Mail className="mr-2 w-4 h-4" />
                Get In Touch
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button variant="outline" size="lg" onClick={() => window.open('https://modelcontextprotocol.io/docs', '_blank')}>
                View Technical Docs
              </Button>
            </div>

            <p className="text-sm text-muted-foreground pt-4">
              Trusted by enterprise teams building production AI systems
            </p>
          </div>
        </Card>
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[500px] bg-card border-accent/20">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Schedule a Consultation</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Tell us about your data infrastructure and we'll get back to you within 24 hours.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-6 pt-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="john@company.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message (Optional)</Label>
              <Textarea
                id="message"
                placeholder="Tell us about your data sources and AI use cases..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="min-h-[100px]"
              />
            </div>
            <Button type="submit" variant="hero" className="w-full">
              Send Request
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
};
