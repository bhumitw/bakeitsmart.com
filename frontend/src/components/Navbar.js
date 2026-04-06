import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Home", href: "#" },
    { label: "Courses", href: "#courses" },
    { label: "About", href: "#mentor" },
    { label: "Results", href: "#results" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-[0_1px_0_hsl(var(--border))]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <span
            className="w-8 h-8 rounded-lg bg-terracotta flex items-center justify-center text-primary-foreground font-display font-bold text-sm"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            B
          </span>
          <span
            className="font-display font-semibold text-lg text-espresso tracking-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            BakeItSmart
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="font-sans-clean text-sm font-medium text-muted-foreground hover:text-espresso transition-colors duration-200"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Button
            asChild
            className="bg-terracotta hover:bg-[hsl(var(--terracotta-dark))] text-primary-foreground font-medium text-sm px-5 h-9 rounded-lg shadow-none transition-colors duration-200"
          >
            <a href="#courses">Enroll Now</a>
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-1.5 rounded-md text-muted-foreground hover:text-espresso"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-background border-t border-border px-6 py-5 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="text-sm font-medium text-foreground py-1 border-b border-border/50 last:border-0"
            >
              {l.label}
            </a>
          ))}
          <Button
            asChild
            className="mt-2 bg-terracotta hover:bg-[hsl(var(--terracotta-dark))] text-primary-foreground w-full"
          >
            <a href="#courses">Enroll Now</a>
          </Button>
        </div>
      )}
    </header>
  );
};
