import { Card } from "@/components/ui/card";
import { Globe, Database, Shield, Boxes } from "lucide-react";

export const Capabilities = () => {
  const capabilities = [
    {
      icon: Globe,
      title: "External APIs",
      items: [
        "Salesforce, HubSpot, SAP",
        "Financial data providers",
        "Industry-specific platforms",
        "Custom REST/GraphQL APIs",
      ],
    },
    {
      icon: Database,
      title: "Database Integration",
      items: [
        "PostgreSQL, MySQL, MongoDB",
        "Data warehouses (Snowflake, BigQuery)",
        "Legacy systems",
        "Real-time data pipelines",
      ],
    },
    {
      icon: Shield,
      title: "Security & Compliance",
      items: [
        "Enterprise-grade authentication",
        "Row-level security policies",
        "Audit logging",
        "SOC 2 compliant architecture",
      ],
    },
    {
      icon: Boxes,
      title: "Custom Solutions",
      items: [
        "Multi-tenant architectures",
        "Hybrid cloud deployments",
        "On-premise integrations",
        "Industry-specific protocols",
      ],
    },
  ];

  return (
    <section className="py-24 relative">
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Technical Capabilities
          </h2>
          <p className="text-lg text-muted-foreground">
            We integrate with any data source your business relies on
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {capabilities.map((capability, index) => (
            <Card
              key={index}
              className="p-6 bg-card border-border hover:border-accent/50 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <capability.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold mb-4">{capability.title}</h3>
              <ul className="space-y-2">
                {capability.items.map((item, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start">
                    <span className="text-accent mr-2 mt-1">→</span>
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
