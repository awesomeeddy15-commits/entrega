import Link from "next/link";
import { Clock, MapPin, BookOpen, Users, ArrowRight } from "lucide-react";

const GATHERINGS = [
  {
    day: "Sundays",
    title: "Main Celebration & Word Service",
    time: "Morning Assembly • Exact Hours Announced Ahead of Launch",
    description:
      "Our primary weekly assembly featuring reverent worship, corporate prayer, and foundational teaching from Scripture.",
  },
  {
    day: "Midweek",
    title: "Doctrine, Prayer & Formation",
    time: "Evening Gathering • Schedule Announced Ahead of Launch",
    description:
      "A focused midweek gathering dedicated to deeper biblical study, intercession, and spiritual growth.",
  },
];

const VISITOR_EXPECTATIONS = [
  {
    Icon: BookOpen,
    title: "Christ-Centred Teaching",
    description:
      "Expect clear, unhurried, Scripture-rooted exposition aimed at genuine transformation rather than superficial hype.",
  },
  {
    Icon: Users,
    title: "Warm, Intentional Welcome",
    description:
      "Our hospitality team is available to greet you, answer questions, and help you and your family settle in comfortably.",
  },
  {
    Icon: Clock,
    title: "Reverent Atmosphere",
    description:
      "Gatherings are structured with order, sincerity, and space for reflection, worship, and meaningful fellowship.",
  },
];

export default function GatherPage() {
  return (
    <main className="w-full">
      {/* 1. UNIFIED DEEP FOREST HERO */}
      <section className="pt-40 pb-24 px-6 md:px-12 bg-forest text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.22em] text-brass uppercase mb-6">
            Gather With Us
          </p>

          <h1 className="font-serif font-normal text-4xl sm:text-6xl md:text-[4.25rem] text-white leading-[1.12] max-w-4xl mb-8">
            A place of encounter, <span className="text-brass">worship</span>, and
            purposeful fellowship.
          </h1>

          <p className="text-base md:text-lg font-light text-white/80 max-w-2xl leading-relaxed">
            Whether you are visiting for the first time or looking for a spiritual home
            committed to truth and formation, we look forward to welcoming you.
          </p>
        </div>
      </section>

      {/* 2. SERVICE TIMES & LOCATION (WARM CREAM) */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-cream text-forest border-b border-forest/10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.22em] text-brass-dark uppercase mb-4">
              Location & Schedule
            </p>
            <h2 className="font-serif font-normal text-3xl md:text-5xl text-forest leading-tight mb-6">
              When & Where We Meet
            </h2>
            <p className="text-forest/75 font-normal leading-relaxed mb-8">
              As we prepare to open our doors for public assemblies, full venue
              directions and service hours are being finalized and will be shared
              directly with registered guests.
            </p>

            <div className="bg-white border border-forest/10 rounded-sm p-7 space-y-4">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-brass-dark shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-forest/60 mb-1">
                    Assembly Venue
                  </h3>
                  <p className="text-sm font-medium text-forest">
                    Venue Address Releasing Soon — Register via Connect for Priority
                    Updates
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            {GATHERINGS.map((gathering) => (
              <div
                key={gathering.title}
                className="bg-white border border-forest/10 rounded-sm p-8 md:p-10"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-semibold tracking-[0.2em] text-brass-dark uppercase">
                    {gathering.day}
                  </span>
                  <span className="text-xs font-medium text-forest/65 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-brass-dark" />
                    {gathering.time}
                  </span>
                </div>
                <h3 className="font-serif font-normal text-2xl md:text-3xl text-forest mb-3">
                  {gathering.title}
                </h3>
                <p className="text-sm md:text-base text-forest/75 font-normal leading-relaxed">
                  {gathering.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHAT TO EXPECT (WHITE) */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-white text-forest">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-16">
            <p className="text-xs font-semibold tracking-[0.22em] text-brass-dark uppercase mb-4">
              First-Time Guests
            </p>
            <h2 className="font-serif font-normal text-4xl md:text-5xl text-forest leading-tight">
              What to Expect
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {VISITOR_EXPECTATIONS.map(({ Icon, title, description }) => (
              <div
                key={title}
                className="border border-forest/10 bg-cream/50 rounded-sm p-8"
              >
                <Icon className="w-7 h-7 text-brass-dark stroke-[1.6] mb-6" />
                <h3 className="font-serif font-normal text-2xl text-forest mb-3">
                  {title}
                </h3>
                <p className="text-sm text-forest/75 font-normal leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PLAN A VISIT CTA (DEEP FOREST) */}
      <section className="py-24 px-6 md:px-12 bg-forest text-white border-t border-white/10 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.22em] text-brass uppercase mb-4">
            Let Us Know You’re Coming
          </p>
          <h2 className="font-serif font-normal text-4xl md:text-5xl text-white mb-5">
            Plan Your Visit
          </h2>
          <p className="text-white/75 font-light text-base md:text-lg leading-relaxed mb-9">
            Have questions before you visit or want to receive official launch dates and
            venue details directly? Reach out to our team.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 bg-cream text-forest px-8 py-3.5 rounded-md text-sm font-semibold hover:bg-white transition-colors"
          >
            <span>Connect With Our Team</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}