import { ArrowRight, MapPin, Calendar, Users } from "lucide-react";
import heroImage from "@/assets/hero-travel.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Stunning coastal landscape with turquoise waters"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 w-full">
        <div className="max-w-2xl">
          <div className="font-mono text-xs text-amber font-medium mb-6 uppercase tracking-[0.3em]">
            Precision-Crafted Expeditions Since 2012
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.9] mb-8 text-primary-foreground">
            Explore The World's Most
            <span className="text-gradient-amber block mt-2">Extraordinary</span>
            Destinations.
          </h1>
          <p className="text-primary-foreground/80 text-lg md:text-xl max-w-[45ch] mb-12 leading-relaxed">
            Curating immersive travel experiences across 60+ countries. We engineer every detail so you can focus on the adventure.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <button className="px-8 py-4 gradient-amber text-accent-foreground font-semibold uppercase tracking-widest text-sm rounded-md hover:opacity-90 transition-opacity flex items-center gap-3">
              Start Your Journey <ArrowRight className="size-4" />
            </button>
            <button className="px-8 py-4 border border-primary-foreground/30 text-primary-foreground font-semibold uppercase tracking-widest text-sm rounded-md hover:bg-primary-foreground/10 transition-colors">
              View Destinations
            </button>
          </div>

          <div className="flex gap-8 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-lg bg-accent/20 flex items-center justify-center">
                <MapPin className="size-5 text-amber" />
              </div>
              <div>
                <div className="font-mono text-xs text-primary-foreground/50 uppercase">Destinations</div>
                <div className="text-primary-foreground font-semibold text-lg">60+</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-lg bg-accent/20 flex items-center justify-center">
                <Users className="size-5 text-amber" />
              </div>
              <div>
                <div className="font-mono text-xs text-primary-foreground/50 uppercase">Happy Travelers</div>
                <div className="text-primary-foreground font-semibold text-lg">25K+</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-lg bg-accent/20 flex items-center justify-center">
                <Calendar className="size-5 text-amber" />
              </div>
              <div>
                <div className="font-mono text-xs text-primary-foreground/50 uppercase">Years Active</div>
                <div className="text-primary-foreground font-semibold text-lg">12+</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
