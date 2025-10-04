import { Card } from "@/components/ui/card";
import { Code2, Cog, Plug } from "lucide-react";

export const Solution = () => {
  const steps = [
    {
      icon: Code2,
      number: "01",
      title: "Analyze Your Data",
      description: "We audit your existing data sources, APIs, and internal systems to understand your unique architecture.",
    },
    {
      icon: Cog,
      title: "Build Custom MCPs",
      number: "02",
      description: "Our team develops tailored Model Context Protocol implementations specific to your data structures and business logic.",
    },
    {
      icon: Plug,
      number: "03",
      title: "Seamless Integration",
      description: "Deploy production-ready MCPs that enable AI agents to securely access and interact with your data in real-time.",
    },
  ];

  return (
    <section className="py-24 relative bg-gradient-to-b from-background to-secondary/20">
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground">
            A proven process to unlock your data for AI
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-20 left-[60%] w-full h-[2px] bg-gradient-to-r from-accent/50 to-transparent" />
              )}
              <Card className="p-8 bg-card border-border hover:border-accent/50 transition-all duration-300 relative">
                <div className="text-6xl font-bold text-accent/20 mb-4 font-mono">
                  {step.number}
                </div>
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <step.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
