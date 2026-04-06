import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: "📝",
    title: "Enroll Early",
    sub: "Get Instant Access",
    description: "Secure your seat in the limited batch and receive instant access to all course materials.",
  },
  {
    step: "02",
    icon: "🎥",
    title: "Learn Fast & Easy",
    sub: "No Long Boring Videos",
    description: "Bite-sized, practical lessons you can follow from your kitchen. No overwhelm, just results.",
  },
  {
    step: "03",
    icon: "👩‍🍳",
    title: "Practice with 1:1 Mentor",
    sub: "Gain 100% Confidence",
    description: "Direct access to Morisha for real-time feedback on your baking. Never feel stuck again.",
  },
  {
    step: "04",
    icon: "⏰",
    title: "Learn at Your Time",
    sub: "From Home Comfort",
    description: "Fully flexible schedule. Morning, evening, weekend — you decide when you bake.",
  },
  {
    step: "05",
    icon: "🎓",
    title: "Certify & Unlock Bonuses",
    sub: "Worth ₹9,999+ FREE",
    description: "Graduate with a recognized certificate and unlock exclusive bonus courses and business tools.",
  },
];

export const Roadmap = () => (
  <section className="py-20 md:py-28 bg-cream-dark">
    <div className="max-w-7xl mx-auto px-6 md:px-10">
      <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-start">
        {/* Left: heading + CTA */}
        <div className="lg:sticky lg:top-28">
          <span className="divider-terracotta" />
          <p className="font-sans-clean text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
            Success Roadmap
          </p>
          <h2
            className="text-display font-display font-bold text-espresso mb-5"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Follow the 5-Step Proven Roadmap for Guaranteed Success
          </h2>
          <p className="font-sans-clean text-base text-muted-foreground mb-8 leading-relaxed">
            Simple. Fast. Mentor-Guided. Proven. Every student who follows this roadmap walks away with real skills and real results — in as little as 21 days.
          </p>
          <Button
            asChild
            className="bg-terracotta hover:bg-[hsl(var(--terracotta-dark))] text-primary-foreground font-medium px-7 h-12 rounded-lg shadow-terracotta"
          >
            <a href="#courses">
              Begin Your Journey
              <ArrowRight size={15} className="ml-2" />
            </a>
          </Button>

          {/* Proof */}
          <div className="mt-8 grid grid-cols-3 gap-4">
            {[
              { value: "21", unit: "Days", label: "To Pro Baker" },
              { value: "7,800+", unit: "", label: "Students Trained" },
              { value: "100%", unit: "", label: "Mentor-Guided" },
            ].map((s) => (
              <div key={s.label} className="text-center bg-background rounded-xl p-3 border border-[hsl(var(--border))]">
                <p className="stat-number">
                  {s.value}
                  <span className="text-base ml-0.5">{s.unit}</span>
                </p>
                <p className="font-sans-clean text-xs text-muted-foreground mt-1 leading-tight">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: steps */}
        <div className="flex flex-col gap-5">
          {steps.map((s, i) => (
            <div
              key={s.step}
              className="flex gap-5 bg-background rounded-2xl p-5 border border-[hsl(var(--border))] hover-lift"
            >
              <div className="shrink-0 w-11 h-11 rounded-xl bg-[hsl(var(--terracotta-pale))] flex items-center justify-center">
                <span className="text-xl">{s.icon}</span>
              </div>
              <div className="flex flex-col gap-1">
                <p className="font-sans-clean text-xs font-semibold text-terracotta uppercase tracking-wide">
                  Step {s.step}
                </p>
                <h4
                  className="font-display font-semibold text-base text-espresso"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {s.title}
                </h4>
                <p className="font-sans-clean text-xs font-medium text-muted-foreground">{s.sub}</p>
                <p className="font-sans-clean text-sm text-muted-foreground mt-1 leading-relaxed">
                  {s.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
