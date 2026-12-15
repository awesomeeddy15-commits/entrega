import Link from "next/link";
import { Calendar, Clock, MapPin, ArrowUpRight } from "lucide-react";
import { supabase } from "@/lib/supabase";

export const revalidate = 60;

interface EventItem {
  id: string;
  tag: string;
  category: string;
  title: string;
  event_time: string;
  location: string;
  summary: string;
}

const FALLBACK_EVENTS: EventItem[] = [
  {
    id: "inaugural-assembly",
    tag: "CONV",
    category: "Assembly Convocation",
    title: "Inaugural Restoration Assembly",
    event_time: "Sundays · 9:00 AM WAT",
    location: "Main Sanctuary (Venue Details Forthcoming)",
    summary:
      "A foundational gathering dedicated to corporate worship, apostolic scripture exposition, and consecration.",
  },
  {
    id: "midweek-formation",
    tag: "FORM",
    category: "Discipleship & Doctrine",
    title: "Midweek Word & Prayer Convocation",
    event_time: "Wednesdays · 6:00 PM WAT",
    location: "Assembly Hall & Livestream",
    summary:
      "Systematic verse-by-verse teaching designed to ground believers in sound biblical theology and intercession.",
  },
  {
    id: "development-summit",
    tag: "DEV",
    category: "ENTREGA Development Community",
    title: "Kingdom Marketplace & Sector Orientation",
    event_time: "Monthly · First Saturday · 10:00 AM WAT",
    location: "Innovation & Training Annex",
    summary:
      "Equipping builders, professionals, and entrepreneurs across technology, agriculture, education, and enterprise.",
  },
];

async function getEvents(): Promise<EventItem[]> {
  if (!supabase) return FALLBACK_EVENTS;

  const { data, error } = await supabase
    .from("events")
    .select("id, tag, category, title, event_time, location, summary")
    .eq("published", true)
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) {
    return FALLBACK_EVENTS;
  }

  return data;
}

export default async function EventsPage() {
  const events = await getEvents();

  return (
    <main className="w-full">
      {/* 1. UNIFIED DEEP FOREST HERO */}
      <section className="pt-40 pb-24 px-6 md:px-12 bg-forest text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.22em] text-brass uppercase mb-6">
            Calendar & Convocations
          </p>

          <h1 className="font-serif font-normal text-4xl sm:text-6xl md:text-[4.25rem] text-white leading-[1.12] max-w-4xl mb-8">
            Gatherings for <span className="text-brass">worship and equipping.</span>
          </h1>

          <p className="text-base md:text-lg font-light text-white/80 max-w-2xl leading-relaxed">
            Explore upcoming assembly services, doctrinal studies, and ENTREGA
            Development Community cohorts.
          </p>
        </div>
      </section>

      {/* 2. EVENTS DIRECTORY (CREAM & WHITE) */}
      <section className="py-24 px-6 md:px-12 bg-cream text-forest">
        <div className="max-w-7xl mx-auto space-y-6">
          {events.map((event) => (
            <article
              key={event.id}
              className="bg-white border border-forest/10 rounded-sm p-8 md:p-10 grid lg:grid-cols-12 gap-8 items-center transition-colors hover:border-forest/30"
            >
              <div className="lg:col-span-2 flex items-center gap-4">
                <span className="inline-flex items-center justify-center w-14 h-14 rounded-sm bg-forest text-brass font-mono text-xs font-semibold tracking-widest">
                  {event.tag}
                </span>
                <span className="lg:hidden text-xs font-semibold uppercase tracking-widest text-brass-dark">
                  {event.category}
                </span>
              </div>

              <div className="lg:col-span-6 space-y-2">
                <p className="hidden lg:block text-xs font-semibold uppercase tracking-[0.2em] text-brass-dark">
                  {event.category}
                </p>
                <h2 className="font-serif font-normal text-2xl md:text-3xl text-forest">
                  {event.title}
                </h2>
                <p className="text-sm text-forest/75 leading-relaxed">
                  {event.summary}
                </p>
              </div>

              <div className="lg:col-span-4 space-y-3 border-t lg:border-t-0 lg:border-l border-forest/10 pt-6 lg:pt-0 lg:pl-8 text-xs text-forest/80">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-brass-dark shrink-0" />
                  <span>{event.event_time}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-brass-dark shrink-0" />
                  <span>{event.location}</span>
                </div>
                <div className="pt-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-widest text-forest hover:text-brass-dark transition-colors"
                  >
                    <span>RSVP / Inquire</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}