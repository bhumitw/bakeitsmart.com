import { Button } from "@/components/ui/button";
import { ArrowRight, Clock } from "lucide-react";

export const CTA = () => (
  <section
    id="contact"
    className="py-20 md:py-28 bg-gradient-terracotta relative overflow-hidden"
  >
    {/* Subtle overlay */}
    <div className="absolute inset-0 opacity-[0.06] pointer-events-none"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'%3E%3Ccircle cx='3' cy='3' r='3'/%3E%3Ccircle cx='13' cy='13' r='3'/%3E%3C/g%3E%3C/svg%3E")`,
      }}
    />

    <div className="max-w-7xl mx-auto px-6 md:px-10 relative">
      <div className="max-w-2xl">
        <span className="tag bg-[hsl(36,33%,97%)/15] text-[hsl(36,33%,90%)] border border-[hsl(36,33%,97%)/20] mb-6 inline-block">
          Limited Edition Batch
        </span>
        <h2
          className="text-display font-display font-bold text-[hsl(36,33%,97%)] mb-5 leading-tight"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Checkout Now & Begin Your Journey Today
        </h2>
        <p className="font-sans-clean text-base text-[hsl(36,33%,97%)/80] mb-8 leading-relaxed">
          Join the most practical online smart training program with a proven roadmap and real results. Only 50 seats left across all batches.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          <Button
            asChild
            className="bg-[hsl(var(--cream))] hover:bg-[hsl(36,33%,92%)] text-espresso font-semibold px-8 h-12 rounded-lg text-base shadow-lg transition-colors duration-200"
          >
            <a href="https://bakeitsmart.com/product/exotic-pasteries-masterclass/" target="_blank" rel="noreferrer">
              Book Now — Early Bird
              <ArrowRight size={16} className="ml-2" />
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-[hsl(36,33%,97%)/30] text-[hsl(36,33%,97%)] hover:bg-[hsl(36,33%,97%)/10] h-12 px-6 rounded-lg text-base font-medium"
          >
            <a href="#courses">View All Courses</a>
          </Button>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { icon: <Clock size={16} />, text: "Flexible Timing — Learn Anytime" },
            { icon: "🎓", text: "Certificate + 7+ Bonuses FREE" },
            { icon: "🤝", text: "1:1 Private Live Support" },
          ].map((f, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="text-[hsl(36,33%,97%)/70] shrink-0">
                {typeof f.icon === "string" ? (
                  <span className="text-base">{f.icon}</span>
                ) : (
                  f.icon
                )}
              </span>
              <span className="font-sans-clean text-sm text-[hsl(36,33%,97%)/85]">{f.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
