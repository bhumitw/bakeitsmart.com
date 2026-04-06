import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export const Footer = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-[hsl(var(--espresso))] text-[hsl(var(--cream))]">
      {/* Newsletter */}
      <div className="border-b border-[hsl(var(--cream))/10]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 md:py-14">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3
                className="font-display font-semibold text-xl text-[hsl(var(--cream))] mb-2"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Start Your Baking Journey Today
              </h3>
              <p className="font-sans-clean text-sm text-[hsl(var(--cream))/60]">
                Learn, Bake & Grow. Private Live Support · Flexible Timings · Lifetime Access.
              </p>
            </div>
            {submitted ? (
              <div className="flex items-center gap-2 text-terracotta">
                <span className="font-sans-clean text-sm font-medium">Thank you! We'll be in touch soon.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-[hsl(var(--cream))/8] border-[hsl(var(--cream))/15] text-[hsl(var(--cream))] placeholder:text-[hsl(var(--cream))/40] focus-visible:ring-terracotta h-10"
                />
                <Button
                  type="submit"
                  className="bg-terracotta hover:bg-[hsl(var(--terracotta-dark))] text-primary-foreground shrink-0 h-10 px-5 rounded-lg shadow-none"
                >
                  Join
                  <ArrowRight size={14} className="ml-1.5" />
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-8 h-8 rounded-lg bg-terracotta flex items-center justify-center text-primary-foreground font-display font-bold text-sm">
                B
              </span>
              <span
                className="font-display font-semibold text-lg text-[hsl(var(--cream))]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                BakeItSmart
              </span>
            </div>
            <p className="font-sans-clean text-sm text-[hsl(var(--cream))/55] leading-relaxed max-w-xs">
              From Home to Profitable Business Mastery. Award-winning baking courses trusted by 7,800+ students across 15+ countries.
            </p>
          </div>

          {/* Courses */}
          <div>
            <p className="font-sans-clean text-xs font-semibold uppercase tracking-widest text-[hsl(var(--cream))/50] mb-4">
              Courses
            </p>
            <ul className="flex flex-col gap-2">
              {[
                "Home Baking Mastery",
                "Cafe & Bakery Mastery",
                "Sugar-Free Baking",
                "Home Business Mastery",
                "Complete Bundle",
              ].map((c) => (
                <li key={c}>
                  <a
                    href="#courses"
                    className="font-sans-clean text-sm text-[hsl(var(--cream))/60] hover:text-[hsl(var(--cream))] transition-colors duration-200"
                  >
                    {c}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Links */}
          <div>
            <p className="font-sans-clean text-xs font-semibold uppercase tracking-widest text-[hsl(var(--cream))/50] mb-4">
              Quick Links
            </p>
            <ul className="flex flex-col gap-2">
              {[
                { label: "About", href: "#mentor" },
                { label: "Student Results", href: "#results" },
                { label: "Enroll Now", href: "#courses" },
                { label: "Contact", href: "#contact" },
              ].map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="font-sans-clean text-sm text-[hsl(var(--cream))/60] hover:text-[hsl(var(--cream))] transition-colors duration-200"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-[hsl(var(--cream))/10] pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-sans-clean text-xs text-[hsl(var(--cream))/40]">
            &copy; {new Date().getFullYear()} BakeItSmart. All rights reserved.
          </p>
          <div className="flex gap-5">
            {["Privacy Policy", "Terms of Service"].map((l) => (
              <a
                key={l}
                href="#"
                className="font-sans-clean text-xs text-[hsl(var(--cream))/40] hover:text-[hsl(var(--cream))/70] transition-colors duration-200"
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
