const works = [
  {
    label: "Cheesecake Swirls",
    student: "Ritu — Cafe Style",
    src: "https://images.unsplash.com/photo-1764380746818-18c01e96df12?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=600",
    span: "row-span-2",
  },
  {
    label: "Tea Cakes",
    student: "Aisha — Batch #21",
    src: "https://images.pexels.com/photos/31459831/pexels-photo-31459831.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    span: "",
  },
  {
    label: "GF Brownies",
    student: "Neha — UAE",
    src: "https://images.unsplash.com/photo-1762922425478-7049c54bfbec?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=600",
    span: "",
  },
  {
    label: "Pro Cupcakes",
    student: "Sana — Sold Out!",
    src: "https://images.pexels.com/photos/192933/pexels-photo-192933.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    span: "col-span-2",
  },
];

export const StudentWork = () => (
  <section className="py-20 md:py-24 bg-cream-dark overflow-hidden">
    <div className="max-w-7xl mx-auto px-6 md:px-10">
      {/* Header */}
      <div className="mb-10">
        <span className="divider-terracotta" />
        <p className="font-sans-clean text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
          Real Results
        </p>
        <h2
          className="text-display font-display font-bold text-espresso"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Students' Work
        </h2>
      </div>

      {/* Gallery grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[220px]">
        {works.map((w) => (
          <div
            key={w.label}
            className={`group relative overflow-hidden rounded-xl hover-img ${w.span}`}
          >
            <img
              src={w.src}
              alt={w.label}
              className="img-cover w-full h-full"
              loading="lazy"
            />
            {/* Caption overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--espresso))/60] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
              <p
                className="font-display font-semibold text-[hsl(var(--cream))] text-sm"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {w.label}
              </p>
              <p className="font-sans-clean text-xs text-[hsl(var(--cream))/80]">{w.student}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
