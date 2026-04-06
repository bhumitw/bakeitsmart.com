import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Transformation = () => {
  const before = [
    { icon: "❌", text: "Just a hobby baker" },
    { icon: "😩", text: "Tried many courses, still confused" },
    { icon: "🧍‍♀️", text: "No mentor to guide you" },
    { icon: "🕒", text: "Busy schedule, no time" },
    { icon: "😕", text: "Confused about how to sell" },
    { icon: "💸", text: "Budget fear holding you back" },
  ];

  const after = [
    { icon: "✅", text: "Proud baker identity" },
    { icon: "🎯", text: "Right guidance, clear roadmap" },
    { icon: "🤝", text: "1:1 Mentor support always" },
    { icon: "🏠", text: "Learn from home, on your time" },
    { icon: "🧭", text: "Clear business growth path" },
    { icon: "💰", text: "Profitable, in-demand skills" },
  ];

  return (
    <section id="results" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <span className="divider-terracotta" />
            <h2
              className="text-display font-display font-bold text-espresso max-w-lg"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Ordinary Homemaker{" "}
              <ArrowRight className="inline-block text-terracotta" size={32} />{" "}
              Pro Baker
            </h2>
            <p className="mt-3 text-base text-muted-foreground max-w-md">
              In just 21 days. Students who once doubted themselves now bake with confidence from home & cafés.
            </p>
          </div>
          <Button
            asChild
            className="self-start bg-terracotta hover:bg-[hsl(var(--terracotta-dark))] text-primary-foreground font-medium px-6 h-11 rounded-lg shadow-none"
          >
            <a href="#courses">Join Now & Transform</a>
          </Button>
        </div>

        {/* Before / After grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* BEFORE */}
          <div className="bg-[hsl(var(--muted))] rounded-2xl p-7 md:p-9">
            <p className="font-sans-clean text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">Before</p>
            <h3
              className="font-display font-semibold text-xl text-espresso mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Recipe Fails & Frustration
            </h3>
            <ul className="flex flex-col gap-3">
              {before.map((item) => (
                <li key={item.text} className="flex items-start gap-3">
                  <span className="text-base mt-0.5 shrink-0">{item.icon}</span>
                  <span className="font-sans-clean text-sm text-muted-foreground">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* AFTER */}
          <div className="bg-[hsl(var(--terracotta-pale))] rounded-2xl p-7 md:p-9 border border-[hsl(var(--terracotta))/20]">
            <p className="font-sans-clean text-xs font-semibold uppercase tracking-widest text-terracotta mb-2">After</p>
            <h3
              className="font-display font-semibold text-xl text-espresso mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Confident Culinary Creator
            </h3>
            <ul className="flex flex-col gap-3">
              {after.map((item) => (
                <li key={item.text} className="flex items-start gap-3">
                  <span className="text-base mt-0.5 shrink-0">{item.icon}</span>
                  <span className="font-sans-clean text-sm text-espresso font-medium">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
