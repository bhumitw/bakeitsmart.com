import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Ritu",
    location: "India",
    rating: 5,
    text: "Private 1:1 support made me super confident. I went from zero to selling cakes from home in just 4 weeks!",
    initials: "RI",
  },
  {
    name: "Aisha",
    location: "UAE",
    rating: 5,
    text: "My cafe sales doubled within weeks of applying what I learned. The commercial baking course is absolutely worth it.",
    initials: "AI",
  },
  {
    name: "Neha",
    location: "US",
    rating: 4,
    text: "Launched my home bakery in just 6 weeks. The gluten-free course gave me a unique niche that customers love.",
    initials: "NE",
  },
  {
    name: "Shanaiya",
    location: "Mumbai",
    rating: 5,
    text: "No long boring videos. Learned easily and quickly. The mentor is incredibly patient and supportive.",
    initials: "SH",
  },
  {
    name: "Prianka",
    location: "Delhi",
    rating: 5,
    text: "I'm a working mom and I got fully trained with flexible timings. This program fits into any lifestyle.",
    initials: "PR",
  },
  {
    name: "Manya",
    location: "Pune",
    rating: 5,
    text: "The business guide alone is worth 10x the price. I now run a profitable home bakery while managing my household.",
    initials: "MA",
  },
];

export const Testimonials = () => (
  <section className="py-20 md:py-28 bg-background">
    <div className="max-w-7xl mx-auto px-6 md:px-10">
      {/* Header */}
      <div className="mb-14">
        <span className="divider-terracotta" />
        <p className="font-sans-clean text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
          Real Students
        </p>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <h2
            className="text-display font-display font-bold text-espresso max-w-lg"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            What Our Students Say
          </h2>
          <p className="font-sans-clean text-sm text-muted-foreground">
            7,800+ happy students across 15+ countries
          </p>
        </div>
      </div>

      {/* Masonry-style grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
        {testimonials.map((t) => (
          <TestimonialCard key={t.name + t.location} t={t} />
        ))}
      </div>
    </div>
  </section>
);

const TestimonialCard = ({ t }) => (
  <div className="break-inside-avoid bg-[hsl(var(--muted))] rounded-2xl p-6 border border-[hsl(var(--border))] hover-lift">
    {/* Stars */}
    <div className="flex gap-0.5 mb-4">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={13}
          className={i < t.rating ? "text-[hsl(var(--gold))] fill-[hsl(var(--gold))]" : "text-[hsl(var(--border))]"}
        />
      ))}
    </div>

    {/* Quote */}
    <p className="font-sans-clean text-sm text-muted-foreground leading-relaxed mb-5">
      &ldquo;{t.text}&rdquo;
    </p>

    {/* Author */}
    <div className="flex items-center gap-3">
      <div className="w-9 h-9 rounded-full bg-[hsl(var(--terracotta-pale))] flex items-center justify-center shrink-0">
        <span className="font-sans-clean text-xs font-semibold text-terracotta">{t.initials}</span>
      </div>
      <div>
        <p className="font-sans-clean text-sm font-semibold text-espresso">{t.name}</p>
        <p className="font-sans-clean text-xs text-muted-foreground">{t.location}</p>
      </div>
    </div>
  </div>
);
