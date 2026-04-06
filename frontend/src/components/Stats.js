const stats = [
  { value: "7,800+", label: "Happy Students" },
  { value: "15+", label: "Countries" },
  { value: "7+", label: "Years Experience" },
  { value: "5", label: "Course Bundles" },
];

export const Stats = () => (
  <section className="py-14 md:py-16 bg-[hsl(var(--espresso))]">
    <div className="max-w-7xl mx-auto px-6 md:px-10">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col gap-1 md:items-center">
            <span
              className="font-display font-bold text-[hsl(var(--terracotta))] leading-none"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2rem, 3vw, 2.75rem)",
              }}
            >
              {s.value}
            </span>
            <span className="font-sans-clean text-sm text-[hsl(var(--cream))/70]">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);
