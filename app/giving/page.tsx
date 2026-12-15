import Link from "next/link";
import { ArrowRight, ShieldCheck, HeartHandshake, Landmark } from "lucide-react";

const STEWARDSHIP_AREAS = [
  {
    Icon: Landmark,
    title: "Assembly & Sanctuary Operations",
    description:
      "Sustaining weekly worship gatherings, teaching resources, and a welcoming environment for spiritual encounter.",
  },
  {
    Icon: HeartHandshake,
    title: "Discipleship & Benevolence",
    description:
      "Supporting pastoral care, community outreach, and practical assistance for families and individuals in need.",
  },
  {
    Icon: ShieldCheck,
    title: "Human Development Initiatives",
    description:
      "Funding mentorship programmes, skill acquisition tracks, and leadership formation through the Development Community.",
  },
];

export default function GivingPage() {
  return (
    <main className="w-full">
      {/* 1. UNIFIED WARM CREAM HERO */}
      <section className="pt-40 pb-24 px-6 md:px-12 bg-cream text-forest border-b border-forest/10">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.22em] text-brass-dark uppercase mb-6">
            Stewardship & Generosity
          </p>

          <h1 className="font-serif font-normal text-4xl sm:text-6xl md:text-[4.25rem] text-forest leading-[1.12] max-w-4xl mb-8">
            Partnering with the{" "}
            <span className="text-brass-dark">mission of restoration</span> and
            development.
          </h1>

          <p className="text-base md:text-lg font-normal text-forest/75 max-w-2xl leading-relaxed">
            Generosity is an act of worship and joyful obedience. Every seed sown
            supports sound biblical ministry, compassionate outreach, and the
            equipping of purpose-driven lives.
          </p>
        </div>
      </section>

      {/* 2. WHERE GENEROSITY GOES & INSTITUTIONAL ACCOUNTABILITY (CRISP WHITE) */}
      <section className="py-24 px-6 md:px-12 bg-white text-forest">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {STEWARDSHIP_AREAS.map(({ Icon, title, description }) => (
              <div
                key={title}
                className="border border-forest/10 bg-cream/50 rounded-sm p-8"
              >
                <Icon className="w-7 h-7 text-brass-dark stroke-[1.6] mb-6" />
                <h2 className="font-serif font-normal text-2xl text-forest mb-3">
                  {title}
                </h2>
                <p className="text-sm text-forest/75 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>

          <div className="max-w-4xl mx-auto bg-cream/60 border border-forest/15 rounded-sm p-8 md:p-12">
            <p className="text-xs font-semibold tracking-[0.22em] text-brass-dark uppercase mb-6">
              Official Giving Channels
            </p>

            <h3 className="font-serif font-normal text-2xl md:text-3xl text-forest mb-4">
              End-Time Restoration Gospel Assembly
            </h3>
            <p className="text-sm md:text-base text-forest/75 leading-relaxed mb-8">
              Official institutional banking details and digital giving channels are
              currently being finalized under our treasury governance framework and
              will be published here ahead of public launch.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-forest/10 pt-6">
              <p className="text-xs text-forest/65">
                For partnership inquiries or treasury confirmation, contact our
                administration directly.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-forest hover:text-brass-dark transition-colors shrink-0"
              >
                <span>Contact Administration</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}