import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const Mentor = () => {
  const stats = [
    { value: "7+", label: "Years of Experience" },
    { value: "7,563", label: "Students Trained" },
    { value: "15+", label: "Countries Reached" },
    { value: "Award", label: "Winning Mentor" },
  ];

  return (
    <section id="mentor" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-lg aspect-[3/4] max-h-[560px] hover-img">
              <img
                src="https://customer-assets.emergentagent.com/job_bakesmart-course/artifacts/q57iyjfa_best-online-baling-classes-mentor-1-1-768x1052.png"
                alt="Morisha Alimchandani — BakeItSmart Mentor"
                className="img-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--espresso))/40] to-transparent" />
            </div>

            {/* Stats overlay */}
            <div className="absolute -bottom-5 left-5 right-5 bg-background rounded-xl p-4 shadow-card border border-[hsl(var(--border))]">
              <div className="grid grid-cols-4 gap-2">
                {stats.map((s) => (
                  <div key={s.label} className="text-center">
                    <p
                      className="font-display font-bold text-xl text-terracotta"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {s.value}
                    </p>
                    <p className="font-sans-clean text-[10px] text-muted-foreground leading-tight mt-0.5">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="lg:pl-6">
            <span className="divider-terracotta" />
            <p className="font-sans-clean text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
              Meet Your Mentor
            </p>
            <h2
              className="text-display font-display font-bold text-espresso mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Morisha Alimchandani
            </h2>
            <p className="font-sans-clean text-base text-muted-foreground leading-relaxed mb-6">
              With 7+ years of hands-on baking & business mentorship, Morisha has trained over 7,500 students across 15+ countries. Her award-winning approach combines practical technique with real-world business strategy — so you don't just learn to bake, you learn to build.
            </p>
            <p className="font-sans-clean text-base text-muted-foreground leading-relaxed mb-8">
              Whether you're a homemaker wanting financial freedom, a cafe owner looking to scale, or someone starting from absolute zero — Morisha's 1:1 support and proven roadmap get you results, fast.
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {[
                "Award-Winning Mentor",
                "1:1 Live Support",
                "Global Students",
                "Pro Skills",
                "Trending",
              ].map((tag) => (
                <span key={tag} className="tag tag-terracotta">{tag}</span>
              ))}
            </div>

            <Button
              asChild
              className="bg-terracotta hover:bg-[hsl(var(--terracotta-dark))] text-primary-foreground font-medium px-7 h-11 rounded-lg shadow-none"
            >
              <a href="#courses">
                Learn with Morisha
                <ArrowRight size={15} className="ml-2" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
