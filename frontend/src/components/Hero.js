import { Button } from "@/components/ui/button";
import { ArrowRight, Star, Users, Globe } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative min-h-screen bg-gradient-hero flex items-center overflow-hidden pt-20">
      {/* Subtle background texture */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-10 w-full py-16 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text content */}
          <div className="flex flex-col gap-6 animate-fade-up">
            {/* Eyebrow */}
            <div className="flex items-center gap-2">
              <span className="tag tag-terracotta">Globally Loved & Trusted</span>
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} className="text-[hsl(var(--gold))] fill-[hsl(var(--gold))]" />
                ))}
              </div>
            </div>

            {/* Headline */}
            <div>
              <p className="font-sans-clean text-sm font-medium text-muted-foreground uppercase tracking-widest mb-3">
                Stop Struggling.
              </p>
              <h1
                className="text-hero font-display font-bold text-espresso leading-[1.08]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Step Into 2026 With{" "}
                <em className="text-terracotta not-italic">Unstoppable</em> You
              </h1>
            </div>

            {/* Sub-taglines */}
            <div className="flex flex-col gap-2">
              <p
                className="font-display italic text-subheading text-[hsl(var(--espresso-light))]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                &ldquo;From Home to Profitable Business Mastery In Just 7 Weeks&rdquo;
              </p>
              <p className="font-sans-clean text-base text-muted-foreground">
                Become the most loved & popular baker in your city &mdash; even if you're just starting.
              </p>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-6 pt-1">
              <div className="flex items-center gap-2">
                <Users size={16} className="text-terracotta" />
                <span className="font-sans-clean text-sm font-medium text-foreground">7,800+ Happy Students</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe size={16} className="text-terracotta" />
                <span className="font-sans-clean text-sm font-medium text-foreground">15+ Countries</span>
              </div>
              <div className="flex items-center gap-2">
                <Star size={16} className="text-[hsl(var(--gold))] fill-[hsl(var(--gold))]" />
                <span className="font-sans-clean text-sm font-medium text-foreground">Award-Winning Mentor</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button
                asChild
                className="bg-terracotta hover:bg-[hsl(var(--terracotta-dark))] text-primary-foreground font-medium px-7 h-12 rounded-lg shadow-terracotta transition-colors duration-200 text-base"
              >
                <a href="#courses">
                  Start My Baking Journey
                  <ArrowRight size={16} className="ml-2" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-[hsl(var(--border))] text-espresso hover:bg-secondary h-12 px-6 rounded-lg text-base font-medium"
              >
                <a href="#results">See Student Results</a>
              </Button>
            </div>

            {/* Proof badges */}
            <div className="flex flex-wrap gap-3 pt-1">
              {[
                "Private Live Trainings",
                "Lifetime Access",
                "1:1 Mentor Support",
                "Flexible Timing",
              ].map((badge) => (
                <span
                  key={badge}
                  className="tag tag-sand text-[hsl(var(--espresso-light))]"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Image */}
          <div className="relative animate-fade-up delay-200">
            <div className="relative overflow-hidden rounded-2xl shadow-lg aspect-[4/5] max-h-[580px]">
              <img
                src="https://bakeitsmart.com/wp-content/uploads/2025/08/bakeitsmart-1-2.jpg"
                alt="BakeItSmart — home baking courses"
                className="img-cover"
                loading="eager"
                onError={(e) => {
                  e.target.src =
                    "https://images.unsplash.com/photo-1765451490469-099b47124cdb?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=900";
                }}
              />
              {/* Overlay card */}
              <div className="absolute bottom-5 left-5 right-5 bg-background/90 backdrop-blur-sm rounded-xl p-4 shadow-card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-sans-clean text-xs text-muted-foreground mb-0.5">Limited Batch</p>
                    <p
                      className="font-display font-semibold text-base text-espresso"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      Only 50 Seats Left!
                    </p>
                  </div>
                  <Button
                    asChild
                    size="sm"
                    className="bg-terracotta hover:bg-[hsl(var(--terracotta-dark))] text-primary-foreground text-xs h-8 px-4 rounded-md"
                  >
                    <a href="#courses">Enroll Now</a>
                  </Button>
                </div>
              </div>
            </div>

            {/* Floating stat */}
            <div className="absolute -top-4 -right-4 md:-right-6 bg-background rounded-xl p-3 shadow-card border border-[hsl(var(--border))]">
              <p className="font-sans-clean text-xs text-muted-foreground">Bonuses worth</p>
              <p
                className="font-display font-bold text-lg text-terracotta"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                &#8377;9,999+
              </p>
              <p className="font-sans-clean text-xs text-muted-foreground">free for early birds</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
