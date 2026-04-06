import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, ArrowRight } from "lucide-react";

const courses = [
  {
    id: 1,
    badge: "Most Popular",
    badgeVariant: "terracotta",
    title: "Home Baking Mastery",
    subtitle: "Full Course",
    tagline: "\u201cOrdinary to Pro Baker In Just 21 Days\u201d",
    description:
      "Learn whipped-cream cakes, fondant, cookies, brownies, tea cakes, cupcakes & more. The complete A-to-Z for aspiring home bakers.",
    features: [
      "Basic to Advanced — Beginner Friendly",
      "5+ Bonus Courses",
      "Private Smart Mentorship",
      "Lifetime Access",
      "Business & Start-Up Guide",
    ],
    priceOriginal: "\u20b935,999",
    priceCurrent: "\u20b95,999",
    discount: "70% OFF",
    seats: "3 of 35 seats left",
    bonus: "Bonuses worth \u20b99,999+ FREE",
    image: "https://images.unsplash.com/photo-1765451490469-099b47124cdb?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=800",
    href: "https://bakeitsmart.com/product/exotic-pasteries-masterclass/",
  },
  {
    id: 2,
    badge: "Trending",
    badgeVariant: "espresso",
    title: "Commercial Cafe & Bakery Mastery",
    subtitle: "Full Course",
    tagline: "\u201cStart Your Dream Business In 5 Weeks\u201d",
    description:
      "Master profitable recipes for cafés, cloud kitchens & bakeries. Complete commercial guide from setup to scaling.",
    features: [
      "7+ Bonus Courses",
      "Master Profitable Recipes",
      "Private Smart Mentorship",
      "Lifetime Access",
      "Complete Business Guide",
    ],
    priceOriginal: "\u20b955,999",
    priceCurrent: "\u20b97,999",
    discount: "70% OFF",
    seats: "5 of 21 seats left",
    bonus: "Bonuses worth \u20b99,999+ FREE",
    image: "https://images.pexels.com/photos/192933/pexels-photo-192933.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    href: "https://bakeitsmart.com/product/exotic-pasteries-masterclass/",
  },
  {
    id: 3,
    badge: "Wellness",
    badgeVariant: "sand",
    title: "Sugar-Free & Gluten-Free Baking",
    subtitle: "Full Course",
    tagline: "\u201cHealthy Celebrations, Zero Compromise\u201d",
    description:
      "Master celebration cakes & premium desserts — all sugar-free & gluten-free. Cookies, brownies, cheesecakes, artisan chocolates & more.",
    features: [
      "Basic to Pro — Beginner Friendly",
      "7+ Bonus Recipes",
      "Private Smart Mentorship",
      "Lifetime Access",
      "Complete Start-Up Guide",
    ],
    priceOriginal: "\u20b921,999",
    priceCurrent: "\u20b97,999",
    discount: "70% OFF",
    seats: "9 of 12 seats left",
    bonus: "Bonuses worth \u20b99,999+ FREE",
    image: "https://images.unsplash.com/photo-1762922425478-7049c54bfbec?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=800",
    href: "https://bakeitsmart.com/product/exotic-pasteries-masterclass/",
  },
  {
    id: 4,
    badge: "Financial Freedom",
    badgeVariant: "sand",
    title: "Home Business Mastery",
    subtitle: "For Homemakers & Moms",
    tagline: "\u201cMaster Your Financial Freedom in 31 Days\u201d",
    description:
      "Grow any business from the comfort of your home — even with zero experience. Covers tiffin services, restaurants, jewellery, retail, coaching & more.",
    features: [
      "7+ Proven Business Ideas",
      "Complete Passive Income Guide",
      "Private Smart Mentorship",
      "Lifetime Access",
      "Multi & Passive Income Guide",
    ],
    priceOriginal: "\u20b975,000",
    priceCurrent: "\u20b95,999",
    discount: "70% OFF",
    seats: "3 of 50 seats left",
    bonus: "Bonuses worth \u20b919,999+ FREE",
    image: "https://images.unsplash.com/photo-1752652015532-ab8f793bdaf4?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=800",
    href: "https://bakeitsmart.com/product/exotic-pasteries-masterclass/",
  },
  {
    id: 5,
    badge: "Best Value",
    badgeVariant: "terracotta",
    title: "Complete Mastery Bundle",
    subtitle: "All 4 Courses + 5 Free Bonuses",
    tagline: "\u201cFrom Home to Pan-India Success\u201d",
    description:
      "Get instant access to all 4 power-packed exclusive courses plus 17+ passive income ideas for homemakers. Online + Offline business mastery.",
    features: [
      "Home Baking Business — FREE",
      "Cafe Business — FREE",
      "Proven Roadmaps — FREE",
      "Complete Business Mastery (Setup to Scaling) — FREE",
      "Tools to Save Time & Cut Costs — FREE",
    ],
    priceOriginal: "\u20b91,50,999",
    priceCurrent: "\u20b917,999",
    discount: "70% OFF",
    seats: "2 of 17 seats left",
    bonus: "Bonuses worth \u20b950,999+ FREE",
    image: "https://images.unsplash.com/photo-1760447528604-7878bb0940eb?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=800",
    href: "https://bakeitsmart.com/product/fondant-1-masterclass/",
    featured: true,
  },
];

const badgeClasses = {
  terracotta: "bg-[hsl(var(--terracotta-pale))] text-[hsl(var(--terracotta-dark))] border-0",
  espresso: "bg-[hsl(var(--espresso))] text-[hsl(var(--cream))] border-0",
  sand: "bg-[hsl(var(--sand))] text-[hsl(var(--espresso-light))] border-0",
};

export const Courses = () => {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section id="courses" className="py-20 md:py-28 bg-cream-dark">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="mb-14">
          <span className="divider-terracotta" />
          <p className="font-sans-clean text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
            Choose Your Path
          </p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2
              className="text-display font-display font-bold text-espresso max-w-lg"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Top 5 Proven & Popular Bundle Courses
            </h2>
            <p className="text-sm text-muted-foreground md:text-right max-w-xs">
              Valid for first 17 enrollments only.{" "}
              <span className="text-terracotta font-medium">70% OFF — Early Bird</span>
            </p>
          </div>
        </div>

        {/* Bento grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {courses.slice(0, 4).map((course, i) => (
            <CourseCard
              key={course.id}
              course={course}
              hovered={hoveredId === course.id}
              onHover={() => setHoveredId(course.id)}
              onLeave={() => setHoveredId(null)}
            />
          ))}
          {/* Bundle — full width */}
          <div className="md:col-span-2 lg:col-span-3">
            <CourseCard
              course={courses[4]}
              hovered={hoveredId === courses[4].id}
              onHover={() => setHoveredId(courses[4].id)}
              onLeave={() => setHoveredId(null)}
              wide
            />
          </div>
        </div>

        {/* Urgency bar */}
        <div className="mt-10 bg-[hsl(var(--espresso))] rounded-2xl px-7 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p
              className="font-display font-semibold text-lg text-[hsl(var(--cream))]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Bonuses Valid for 1st–17 Enrollments Only!
            </p>
            <p className="font-sans-clean text-sm text-[hsl(var(--cream))/70]">Only 50 seats left across all batches. Claim your seat now.</p>
          </div>
          <Button
            asChild
            className="bg-terracotta hover:bg-[hsl(var(--terracotta-dark))] text-primary-foreground shrink-0 font-medium px-6 h-11 rounded-lg shadow-terracotta"
          >
            <a href="https://bakeitsmart.com/product/exotic-pasteries-masterclass/" target="_blank" rel="noreferrer">
              Grab Early-Bird Offer
              <ArrowRight size={15} className="ml-2" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

const CourseCard = ({ course, hovered, onHover, onLeave, wide }) => (
  <div
    className={`group bg-background rounded-2xl border border-[hsl(var(--border))] overflow-hidden flex flex-col hover-lift transition-shadow duration-300 ${
      course.featured ? "border-[hsl(var(--terracotta))/30] ring-1 ring-[hsl(var(--terracotta))/20]" : ""
    } ${wide ? "md:flex-row" : ""}`}
    onMouseEnter={onHover}
    onMouseLeave={onLeave}
  >
    {/* Image */}
    <div className={`overflow-hidden hover-img shrink-0 ${wide ? "md:w-72 md:h-auto h-52" : "h-48"}`}>
      <img
        src={course.image}
        alt={course.title}
        className="img-cover w-full h-full"
        loading="lazy"
      />
    </div>

    {/* Content */}
    <div className="flex flex-col p-6 flex-1">
      {/* Top */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <Badge className={`tag ${badgeClasses[course.badgeVariant]} text-[0.65rem]`}>
          {course.badge}
        </Badge>
        <div className="text-right shrink-0">
          <p className="price-original">{course.priceOriginal}</p>
          <p className="price-current" style={{ fontFamily: "'Playfair Display', serif" }}>
            {course.priceCurrent}
          </p>
        </div>
      </div>

      {/* Title */}
      <div className="mb-3">
        <p className="font-sans-clean text-xs text-muted-foreground mb-1 uppercase tracking-wide">{course.subtitle}</p>
        <h3
          className="font-display font-semibold text-lg text-espresso leading-snug"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {course.title}
        </h3>
        <p className="font-display italic text-sm text-muted-foreground mt-1" style={{ fontFamily: "'Playfair Display', serif" }}>
          {course.tagline}
        </p>
      </div>

      {/* Description */}
      <p className="font-sans-clean text-sm text-muted-foreground mb-4 leading-relaxed">
        {course.description}
      </p>

      {/* Features */}
      <ul className="flex flex-col gap-1.5 mb-5">
        {course.features.slice(0, wide ? course.features.length : 3).map((f) => (
          <li key={f} className="flex items-start gap-2">
            <Check size={13} className="text-terracotta mt-0.5 shrink-0" />
            <span className="font-sans-clean text-xs text-muted-foreground">{f}</span>
          </li>
        ))}
      </ul>

      {/* Bottom */}
      <div className="mt-auto flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="font-sans-clean text-xs font-medium text-terracotta">{course.discount}</span>
          <span className="font-sans-clean text-xs text-muted-foreground">{course.seats}</span>
        </div>
        <Button
          asChild
          className="w-full bg-terracotta hover:bg-[hsl(var(--terracotta-dark))] text-primary-foreground font-medium h-10 rounded-lg shadow-none"
        >
          <a href={course.href} target="_blank" rel="noreferrer">
            Enroll Now
            <ArrowRight size={14} className="ml-2" />
          </a>
        </Button>
        <p className="font-sans-clean text-xs text-center text-muted-foreground">{course.bonus}</p>
      </div>
    </div>
  </div>
);
