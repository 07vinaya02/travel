import { Star } from "lucide-react";

const reviews = [
  {
    id: 1,
    text: "Vectra didn't just plan our trip — they engineered an experience that exceeded every expectation. The attention to detail was remarkable, from airport transfers to hidden local gems.",
    author: "Sarah Mitchell",
    role: "Creative Director, London",
    rating: 5,
    trip: "Santorini & Mykonos",
  },
  {
    id: 2,
    text: "The precision of their itinerary is unmatched. Every transition felt effortless. We explored Kyoto's temples, hiked sacred trails, and never once felt rushed. Pure magic.",
    author: "James Chen",
    role: "Tech Executive, Singapore",
    rating: 5,
    trip: "Japan Cultural Tour",
  },
  {
    id: 3,
    text: "From the Northern Lights to fjord cruises, every moment was curated to perfection. The guides were phenomenal and the accommodations were world-class.",
    author: "Elena Vasquez",
    role: "Photographer, Barcelona",
    rating: 5,
    trip: "Arctic Norway Expedition",
  },
  {
    id: 4,
    text: "Our family of five had the most seamless travel experience thanks to Vectra. They handled every logistical challenge with grace. We're booking our third trip already!",
    author: "David & Lisa Park",
    role: "Family Travelers, Toronto",
    rating: 5,
    trip: "Peru & Machu Picchu",
  },
];

const Reviews = () => {
  return (
    <section id="reviews" className="py-24 px-6 bg-secondary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="font-mono text-xs text-accent uppercase tracking-[0.4em] mb-3">Verified Testimonials</div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            What Our Travelers Say
          </h2>
          <div className="flex items-center justify-center gap-2 mt-6">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="size-5 fill-accent text-accent" />
              ))}
            </div>
            <span className="text-muted-foreground text-sm font-medium ml-2">4.9/5 from 2,400+ reviews</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((review) => (
            <div key={review.id} className="bg-card p-8 md:p-10 rounded-lg border border-border hover:shadow-lg transition-shadow duration-300 relative">
              <div className="absolute top-6 right-6 font-mono text-[10px] text-muted-foreground/50 uppercase tracking-widest">
                Verified
              </div>
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="size-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-foreground text-lg leading-relaxed mb-8">
                "{review.text}"
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="size-12 rounded-full gradient-amber flex items-center justify-center text-accent-foreground font-bold text-sm">
                    {review.author.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{review.author}</div>
                    <div className="text-sm text-muted-foreground">{review.role}</div>
                  </div>
                </div>
                <div className="hidden sm:block text-right">
                  <div className="font-mono text-[10px] text-muted-foreground/60 uppercase tracking-widest">Trip</div>
                  <div className="text-sm font-medium text-accent">{review.trip}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
