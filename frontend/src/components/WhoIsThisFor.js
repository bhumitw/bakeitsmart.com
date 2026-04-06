export const WhoIsThisFor = () => {
  const audiences = [
    { icon: "👩‍🍳", label: "Home Baker" },
    { icon: "☕", label: "Cafe Owner" },
    { icon: "👩", label: "Busy Mom" },
    { icon: "🎓", label: "Student" },
    { icon: "🚀", label: "Startup" },
    { icon: "💼", label: "Working Professional" },
    { icon: "🥖", label: "Food Entrepreneur" },
    { icon: "🌍", label: "Move Abroad" },
    { icon: "💍", label: "Bride-to-be" },
  ];

  return (
    <section className="bg-cream-dark py-16 md:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="mb-10">
          <span className="divider-terracotta" />
          <p className="font-sans-clean text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
            No Prior Experience Needed
          </p>
          <h2
            className="text-display font-display font-bold text-espresso max-w-xl"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Who Is This For?
          </h2>
        </div>

        {/* Audience grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-9 gap-3">
          {audiences.map((a) => (
            <div
              key={a.label}
              className="flex flex-col items-center gap-2 bg-background rounded-xl p-4 border border-[hsl(var(--border))] hover-lift cursor-default"
            >
              <span className="text-2xl">{a.icon}</span>
              <span className="font-sans-clean text-xs font-medium text-center text-espresso leading-tight">
                {a.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
