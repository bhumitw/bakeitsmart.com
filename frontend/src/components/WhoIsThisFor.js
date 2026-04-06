export const WhoIsThisFor = () => {
  const audiences = [
    "Home Baker",
    "Cafe Owner",
    "Busy Mom",
    "Student",
    "Startup",
    "Working Professional",
    "Food Entrepreneur",
    "Move Abroad",
    "Bride-to-be",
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
        <div className="flex flex-wrap gap-2">
          {audiences.map((a) => (
            <div
              key={a}
              className="bg-background rounded-lg px-4 py-2.5 border border-[hsl(var(--border))] hover:border-terracotta hover:bg-[hsl(var(--terracotta-pale))] transition-colors duration-200 cursor-default"
            >
              <span className="font-sans-clean text-sm font-medium text-[hsl(var(--espresso-light))]">
                {a}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
