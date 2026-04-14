import { Globe, Award, Shield, Clock } from "lucide-react";

const stats = [
  { icon: Globe, value: "60+", label: "Destinations Worldwide", desc: "Across 6 continents" },
  { icon: Award, value: "25K+", label: "Happy Travelers", desc: "And counting" },
  { icon: Shield, value: "100%", label: "Satisfaction Guaranteed", desc: "Full refund policy" },
  { icon: Clock, value: "24/7", label: "Support Available", desc: "Wherever you are" },
];

const Stats = () => {
  return (
    <section className="py-20 px-6 bg-card border-y border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center group">
              <div className="size-14 rounded-xl gradient-amber mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <stat.icon className="size-7 text-accent-foreground" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-foreground mb-1">{stat.value}</div>
              <div className="font-semibold text-foreground text-sm mb-1">{stat.label}</div>
              <div className="text-muted-foreground text-xs">{stat.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
