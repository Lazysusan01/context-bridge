import { Card } from "@/components/ui/card";
import { AlertCircle, Lock, Workflow } from "lucide-react";

export const Problem = () => {
  const problems = [
    {
      icon: Lock,
      title: "Data Silos",
      description: "Your valuable company data is locked away in databases, APIs, and internal systems - inaccessible to AI agents.",
    },
    {
      icon: Workflow,
      title: "Integration Complexity",
      description: "Building custom integrations between AI systems and your data infrastructure is time-consuming and error-prone.",
    },
    {
      icon: AlertCircle,
      title: "Generic Solutions Don't Fit",
      description: "Off-the-shelf AI tools can't understand your unique data structures, business logic, and API requirements.",
    },
  ];

  return (
    <section className="py-24 relative">
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            The Challenge
          </h2>
          <p className="text-lg text-muted-foreground">
            Most companies struggle to make their data AI-ready
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {problems.map((problem, index) => (
            <Card
              key={index}
              className="p-6 bg-card border-border hover:border-accent/50 hover:opacity-80 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center mb-4 group-hover:bg-accent/10 transition-colors">
                <problem.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{problem.title}</h3>
              <p className="text-muted-foreground">{problem.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
