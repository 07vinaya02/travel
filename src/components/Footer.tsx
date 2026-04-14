import { Globe, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="bg-foreground text-primary-foreground pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <Globe className="size-5 text-amber" />
              <span className="font-semibold tracking-tighter text-xl uppercase">
                Vectra<span className="text-amber">.</span>Travel
              </span>
            </div>
            <p className="text-primary-foreground/60 text-sm leading-relaxed mb-6">
              Precision-crafted travel experiences for the modern explorer. Engineering unforgettable journeys since 2012.
            </p>
            <div className="flex gap-4">
              {["Instagram", "Twitter", "LinkedIn"].map((s) => (
                <a key={s} href="#" className="text-xs uppercase tracking-widest text-primary-foreground/40 hover:text-amber transition-colors">
                  {s}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h5 className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary-foreground/40 mb-6">Explore</h5>
            <ul className="space-y-3 text-sm">
              {["Destinations", "Seasonal Calendar", "Travel Guides", "Group Tours", "Private Expeditions"].map((l) => (
                <li key={l}><a href="#" className="text-primary-foreground/70 hover:text-amber transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary-foreground/40 mb-6">Company</h5>
            <ul className="space-y-3 text-sm">
              {["About Us", "Our Team", "Careers", "Sustainability", "Press Kit"].map((l) => (
                <li key={l}><a href="#" className="text-primary-foreground/70 hover:text-amber transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary-foreground/40 mb-6">Contact</h5>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3 text-primary-foreground/70">
                <Mail className="size-4 text-amber" /> hello@vectra.travel
              </li>
              <li className="flex items-center gap-3 text-primary-foreground/70">
                <Phone className="size-4 text-amber" /> +1 (800) 555-0199
              </li>
              <li className="flex items-center gap-3 text-primary-foreground/70">
                <MapPin className="size-4 text-amber" /> New York • London • Tokyo
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center border-t border-primary-foreground/10 pt-8 gap-4">
          <div className="font-mono text-[10px] text-primary-foreground/30 uppercase">
            © 2026 Vectra Travel Systems. All rights reserved.
          </div>
          <div className="flex gap-6 font-mono text-[10px] text-primary-foreground/30 uppercase">
            <a href="#" className="hover:text-primary-foreground/60">Privacy</a>
            <a href="#" className="hover:text-primary-foreground/60">Terms</a>
            <a href="#" className="hover:text-primary-foreground/60">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
