import { Card } from "@/components/ui/card";
import { Building2, ShoppingCart, TrendingUp, Users } from "lucide-react";

export const UseCases = () => {
  const useCases = [
    {
      icon: Building2,
      industry: "Enterprise SaaS",
      title: "Customer Data Intelligence",
      description: "Enable AI agents to analyze customer behavior across your entire product suite, CRM, and support systems.",
    },
    {
      icon: ShoppingCart,
      industry: "E-commerce",
      title: "Inventory & Analytics",
      description: "Connect product catalogs, inventory systems, and sales data for AI-powered insights and automation.",
    },
    {
      icon: TrendingUp,
      industry: "Financial Services",
      title: "Trading & Risk Analysis",
      description: "Integrate market data providers, internal risk models, and compliance systems for AI-assisted decision making.",
    },
    {
      icon: Users,
      industry: "Healthcare",
      title: "Patient Data Access",
      description: "Securely connect EHR systems, lab databases, and patient portals while maintaining HIPAA compliance.",
    },
  ];

  return (
    <section className="py-24 relative bg-gradient-to-b from-background to-secondary/10">
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Use Cases
          </h2>
          <p className="text-lg text-muted-foreground">
            Tailored solutions for your industry
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {useCases.map((useCase, index) => (
            <Card
              key={index}
              className="p-8 bg-card border-border hover:border-accent/50 transition-all duration-300 group"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <useCase.icon className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <div className="text-xs font-mono text-accent mb-2">{useCase.industry}</div>
                  <h3 className="text-xl font-semibold mb-2">{useCase.title}</h3>
                  <p className="text-muted-foreground">{useCase.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
