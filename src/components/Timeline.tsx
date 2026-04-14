import { Plane } from "lucide-react";

const months = [
  { month: "JAN", country: "Thailand", highlight: "Golden temples & tropical beaches", temp: "28°C", tag: "Peak Season" },
  { month: "FEB", country: "New Zealand", highlight: "Summer hiking & vineyard tours", temp: "22°C", tag: "Adventure" },
  { month: "MAR", country: "Japan", highlight: "Cherry blossom season begins", temp: "14°C", tag: "Cultural" },
  { month: "APR", country: "Morocco", highlight: "Desert expeditions & medina walks", temp: "24°C", tag: "Explorer" },
  { month: "MAY", country: "Greece", highlight: "Island hopping before the crowds", temp: "25°C", tag: "Coastal" },
  { month: "JUN", country: "Iceland", highlight: "Midnight sun & volcanic landscapes", temp: "12°C", tag: "Unique" },
  { month: "JUL", country: "Switzerland", highlight: "Alpine meadows & glacier treks", temp: "20°C", tag: "Mountain" },
  { month: "AUG", country: "Croatia", highlight: "Adriatic coastline sailing", temp: "30°C", tag: "Coastal" },
  { month: "SEP", country: "Peru", highlight: "Inca Trail & cloud forest", temp: "18°C", tag: "Heritage" },
  { month: "OCT", country: "Canada", highlight: "Fall foliage & wildlife safaris", temp: "10°C", tag: "Nature" },
  { month: "NOV", country: "Bali", highlight: "Rice terraces & temple festivals", temp: "28°C", tag: "Spiritual" },
  { month: "DEC", country: "Norway", highlight: "Northern lights & fjord cruises", temp: "-2°C", tag: "Arctic" },
];

const Timeline = () => {
  return (
    <section id="timeline" className="py-24 px-6 gradient-navy">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6">
          <div>
            <div className="font-mono text-xs text-amber uppercase tracking-[0.4em] mb-3">Seasonal Calendar</div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-primary-foreground">
              When To Go Where
            </h2>
          </div>
          <p className="text-primary-foreground/60 max-w-sm text-sm leading-relaxed">
            Our travel experts have mapped the ideal destinations for every month, optimized for weather, events, and crowd levels.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {months.map((item, i) => (
            <div
              key={item.month}
              className="group p-5 border border-primary-foreground/10 rounded-lg hover:bg-primary-foreground/5 transition-all duration-300 cursor-default"
            >
              <div className="flex justify-between items-start mb-4">
                <span className="font-mono text-3xl font-bold text-amber tabular-nums">{item.month}</span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-primary-foreground/30 bg-primary-foreground/5 px-2 py-1 rounded">
                  {item.tag}
                </span>
              </div>
              <h4 className="text-xl font-semibold text-primary-foreground mb-2 flex items-center gap-2">
                <Plane className="size-4 text-amber opacity-0 group-hover:opacity-100 transition-opacity" />
                {item.country}
              </h4>
              <p className="text-primary-foreground/50 text-sm leading-relaxed mb-3">{item.highlight}</p>
              <div className="flex justify-between items-center pt-3 border-t border-primary-foreground/10">
                <span className="font-mono text-xs text-primary-foreground/40">AVG {item.temp}</span>
                <span className="text-xs font-semibold text-amber opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-widest">
                  View →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
