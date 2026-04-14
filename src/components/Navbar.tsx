import { useState } from "react";
import { Menu, X, Globe } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-card/90 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Globe className="size-5 text-accent" />
          <span className="font-semibold tracking-tighter text-xl uppercase text-foreground">
            Vectra<span className="text-accent">.</span>Travel
          </span>
        </div>

        <div className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-widest text-muted-foreground">
          <a href="#destinations" className="hover:text-accent transition-colors">Destinations</a>
          <a href="#timeline" className="hover:text-accent transition-colors">Calendar</a>
          <a href="#reviews" className="hover:text-accent transition-colors">Reviews</a>
          <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button className="px-6 py-2.5 gradient-amber text-accent-foreground text-xs font-semibold uppercase tracking-widest rounded-md hover:opacity-90 transition-opacity">
            Plan Your Trip
          </button>
        </div>

        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-card border-t border-border px-6 py-6 space-y-4">
          <a href="#destinations" className="block text-sm font-medium uppercase tracking-widest text-muted-foreground hover:text-accent">Destinations</a>
          <a href="#timeline" className="block text-sm font-medium uppercase tracking-widest text-muted-foreground hover:text-accent">Calendar</a>
          <a href="#reviews" className="block text-sm font-medium uppercase tracking-widest text-muted-foreground hover:text-accent">Reviews</a>
          <a href="#contact" className="block text-sm font-medium uppercase tracking-widest text-muted-foreground hover:text-accent">Contact</a>
          <button className="w-full px-6 py-2.5 gradient-amber text-accent-foreground text-xs font-semibold uppercase tracking-widest rounded-md">
            Plan Your Trip
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
