import Link from "next/link";
import { Calendar, Clock, MapPin, ArrowRight } from "lucide-react";

const UPCOMING_EVENTS = [
  {
    tag: "CONV",
    number: "01",
    category: "Institutional Convocation",
    title: "Inaugural Restoration Gathering",
    time: "Date & Hours Releasing Soon",
    location: "Main Assembly Sanctuary",
    summary:
      "A landmark opening assembly dedicated to worship, corporate prayer, and casting the foundational vision of End-Time Restoration Gospel Assembly.",
  },
  {
    tag: "FORM",
    number: "02",
    category: "Formation & Doctrine",
    title: "Foundations & Discipleship Intensive",
    time: "Date & Hours Releasing Soon",
    location: "Main Assembly Sanctuary",
    summary:
      "A multi-session biblical intensive designed to ground believers in core apostolic doctrine, spiritual discipline, and Christ-centred character.",
  },
  {
    tag: "DEVC",
    number: "03",
    category: "Development Community",
    title: "Purpose, Work & Leadership Forum",
    time: "Date & Hours Releasing Soon",
    location: "ENTREGA Development Hub",
    summary:
      "Bringing together builders, students, and practitioners to explore excellence, stewardship, and ethical leadership across technology, enterprise, and society.",
  },
];

export default function EventsPage() {
  return (
    <main className="w-full">
      {/* 1. UNIFIED WARM CREAM HERO */}
      <section className="pt-40 pb-24 px-6 md:px-12 bg-cream text-forest border-b border-forest/10">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.22em] text-brass-dark uppercase mb-6">
            Calendar & Gatherings
          </p>

          <h1 className="font-serif font-normal text-4xl sm:text-6xl md:text-[4.25rem] text-forest leading-[1.12] max-w-4xl mb-8">
            Upcoming Events & <span className="text-brass-dark">Convocations</span>
          </h1>

          <p className="text-base md:text-lg font-normal text-forest/75 max-w-2xl leading-relaxed">
            Stay informed on special assemblies, teaching intensives, prayer
            gatherings, and Development Community sessions.
          </p>
        </div>
      </section>

      {/* 2. EDITORIAL SCHEDULE LEDGER (WHITE) */}
      <section className="py-20 md:py-28 px-6 md:px-12 bg-white text-forest">
        <div className="max-w-7xl mx-auto">
          <div className="divide-y divide-forest/15 border-y border-forest/15">
            {UPCOMING_EVENTS.map((event) => (
              <div
                key={event.number}
                className="py-10 md:py-12 grid lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-2 flex lg:flex-col items-baseline lg:items-start gap-3">
                  <span className="text-xs font-semibold tracking-[0.22em] text-brass-dark uppercase">
                    {event.tag}
                  </span>
                  <span className="font-serif text-4xl md:text-5xl text-forest leading-none">
                    {event.number}
                  </span>
                </div>

                <div className="lg:col-span-7">
                  <span className="inline-block text-xs font-semibold tracking-[0.18em] uppercase text-forest/55 mb-2">
                    {event.category}
                  </span>
                  <h2 className="font-serif font-normal text-2xl md:text-3xl text-forest mb-3">
                    {event.title}
                  </h2>
                  <p className="text-sm md:text-base text-forest/75 font-normal leading-relaxed mb-5">
                    {event.summary}
                  </p>
                  <div className="flex flex-wrap gap-6 text-xs text-forest/65 font-medium">
                    <span className="inline-flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-brass-dark" />
                      {event.time}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-brass-dark" />
                      {event.location}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-3 flex lg:justify-end items-center">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 border border-forest/20 text-forest px-6 py-3 rounded-md text-xs font-semibold uppercase tracking-widest hover:bg-forest hover:text-white transition-colors"
                  >
                    <span>Notify Me</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WEEKLY RHYTHM BANNER (DEEP FOREST) */}
      <section className="py-24 px-6 md:px-12 bg-forest text-white">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 text-brass text-xs font-semibold tracking-[0.2em] uppercase mb-3">
              <Calendar className="w-4 h-4" />
              <span>Regular Assemblies</span>
            </div>
            <h2 className="font-serif font-normal text-3xl md:text-4xl text-white mb-3">
              Looking for Weekly Service Times?
            </h2>
            <p className="text-white/75 font-light text-sm md:text-base leading-relaxed">
              View our regular Sunday and midweek gathering structure and plan your
              first visit.
            </p>
          </div>

          <Link
            href="/gather"
            className="inline-flex items-center gap-2.5 bg-cream text-forest px-8 py-4 rounded-md text-sm font-semibold hover:bg-white transition-colors shrink-0"
          >
            <span>View Gathering Times</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}