import { ArrowRight } from "lucide-react";

const CTA = () => {
  return (
    <section className="py-24 px-6 gradient-navy relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-accent/5 blur-3xl" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="font-mono text-xs text-amber uppercase tracking-[0.4em] mb-4">Ready To Explore?</div>
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-primary-foreground mb-6">
          Your Next Adventure<br />
          <span className="text-gradient-amber">Starts Here</span>
        </h2>
        <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          Let our expert travel architects design your perfect itinerary. From boutique stays to once-in-a-lifetime experiences, we handle every detail.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-10 py-4 gradient-amber text-accent-foreground font-semibold uppercase tracking-widest text-sm rounded-md hover:opacity-90 transition-opacity flex items-center gap-3 justify-center">
            Book a Free Consultation <ArrowRight className="size-4" />
          </button>
          <button className="px-10 py-4 border border-primary-foreground/30 text-primary-foreground font-semibold uppercase tracking-widest text-sm rounded-md hover:bg-primary-foreground/10 transition-colors">
            Call +1 (800) 555-0199
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTA;
