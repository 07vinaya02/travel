import { ArrowUpRight } from "lucide-react";
import destGreece from "@/assets/dest-greece.jpg";
import destJapan from "@/assets/dest-japan.jpg";
import destPeru from "@/assets/dest-peru.jpg";
import destNorway from "@/assets/dest-norway.jpg";
import destBali from "@/assets/dest-bali.jpg";
import destSwitzerland from "@/assets/dest-switzerland.jpg";

const destinations = [
  { id: 1, name: "Santorini, Greece", tag: "SITE_01", coords: "36.39° N / 25.46° E", desc: "Sun-drenched cliffs and azure waters of the Aegean, where ancient culture meets breathtaking sunsets.", image: destGreece, price: "From $2,400" },
  { id: 2, name: "Kyoto, Japan", tag: "SITE_02", coords: "35.01° N / 135.76° E", desc: "Cherry blossom trails and sacred temples nestled among misty mountains and serene bamboo groves.", image: destJapan, price: "From $3,100" },
  { id: 3, name: "Machu Picchu, Peru", tag: "SITE_03", coords: "13.16° S / 72.54° W", desc: "Ancient Incan citadel perched above the clouds, surrounded by dramatic Andean peaks and lush valleys.", image: destPeru, price: "From $2,800" },
  { id: 4, name: "Lofoten, Norway", tag: "SITE_04", coords: "68.16° N / 13.75° E", desc: "Northern lights dancing over dramatic fjords and snow-capped peaks in the Arctic wilderness.", image: destNorway, price: "From $3,500" },
  { id: 5, name: "Ubud, Bali", tag: "SITE_05", coords: "8.50° S / 115.26° E", desc: "Emerald rice terraces and tropical landscapes where spirituality meets natural beauty.", image: destBali, price: "From $1,900" },
  { id: 6, name: "Zermatt, Switzerland", tag: "SITE_06", coords: "46.02° N / 7.74° E", desc: "Alpine grandeur beneath the iconic Matterhorn, with wildflower meadows and pristine mountain air.", image: destSwitzerland, price: "From $4,200" },
];

const Destinations = () => {
  return (
    <section id="destinations" className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <div className="font-mono text-xs text-accent uppercase tracking-[0.4em] mb-3">Featured Collection</div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              Active Expedition<br />Destinations
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md text-lg leading-relaxed">
            Hand-selected locations across the globe, each offering a unique blend of culture, adventure, and unforgettable moments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((dest) => (
            <div key={dest.id} className="group bg-card border border-border rounded-lg overflow-hidden hover:shadow-xl hover:shadow-accent/10 transition-all duration-500 hover:-translate-y-1">
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                  width={800}
                  height={1000}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-4 left-4 font-mono text-[10px] text-accent font-medium tracking-widest bg-foreground/80 px-3 py-1.5 rounded">
                  {dest.tag}
                </div>
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="size-10 rounded-full bg-accent flex items-center justify-center">
                    <ArrowUpRight className="size-5 text-accent-foreground" />
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-semibold text-foreground">{dest.name}</h3>
                  <span className="font-mono text-xs text-muted-foreground">{dest.coords}</span>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{dest.desc}</p>
                <div className="flex justify-between items-center pt-4 border-t border-border">
                  <span className="font-semibold text-accent">{dest.price}</span>
                  <button className="text-xs font-semibold uppercase tracking-widest text-foreground hover:text-accent transition-colors">
                    Explore →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;
