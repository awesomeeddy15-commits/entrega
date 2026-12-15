import Link from "next/link";
import { PlayCircle, Headphones, BookOpen, ArrowRight } from "lucide-react";

const ARCHIVE_MESSAGES = [
  {
    series: "Foundations of Restoration",
    title: "Surrendered Lives, Restored Purpose",
    description:
      "Why genuine transformation begins with total yielding to Christ and how God rebuilds broken foundations.",
    meta: "Series 01 • Part I",
  },
  {
    series: "Foundations of Restoration",
    title: "Sound Doctrine in an Unsteady Age",
    description:
      "Anchoring the mind and conscience in the unshakeable truth of Scripture amid cultural drift.",
    meta: "Series 01 • Part II",
  },
  {
    series: "Kingdom Formation",
    title: "Character, Work, and Public Integrity",
    description:
      "Bridging private devotion and public competence so believers reflect Christ in every vocation.",
    meta: "Series 02 • Part I",
  },
];

export default function MessagesPage() {
  return (
    <main className="w-full">
      {/* 1. UNIFIED WARM CREAM HERO */}
      <section className="pt-40 pb-24 px-6 md:px-12 bg-cream text-forest border-b border-forest/10">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.22em] text-brass-dark uppercase mb-6">
            Teaching Archive
          </p>

          <h1 className="font-serif font-normal text-4xl sm:text-6xl md:text-[4.25rem] text-forest leading-[1.12] max-w-4xl mb-8">
            Message <span className="text-brass-dark">Library</span>
          </h1>

          <p className="text-base md:text-lg font-normal text-forest/75 max-w-2xl leading-relaxed">
            Systematic biblical exposition, doctrinal series, and teachings on
            spiritual formation, restoration, and purposeful living.
          </p>
        </div>
      </section>

      {/* 2. FEATURED & ARCHIVE TEACHINGS (WHITE) */}
      <section className="py-24 px-6 md:px-12 bg-white text-forest">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-10 items-center bg-cream/60 border border-forest/10 rounded-sm p-8 md:p-12 mb-20">
            <div className="lg:col-span-6">
              <span className="text-xs font-semibold tracking-[0.2em] text-brass-dark uppercase block mb-3">
                Foundational Series
              </span>
              <h2 className="font-serif font-normal text-3xl md:text-4xl text-forest leading-tight mb-4">
                Raising a Generation Anchored in Truth
              </h2>
              <p className="text-sm md:text-base text-forest/75 font-normal leading-relaxed mb-6">
                An introductory exposition on the spiritual mandate of ENTREGA—calling
                believers out of passive religion into surrendered devotion, doctrinal
                clarity, and purposeful service.
              </p>
              <p className="text-xs text-forest/60 font-medium mb-8">
                Foundations of Restoration • Video & Audio Archive Launching Soon
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 bg-forest text-white px-7 py-3.5 rounded-md text-sm font-semibold hover:bg-obsidian transition-colors"
              >
                <PlayCircle className="w-4 h-4 text-brass" />
                <span>Subscribe for Releases</span>
              </Link>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-video bg-forest rounded-sm overflow-hidden relative border border-forest/15">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1519834785169-98be25ec3f84?auto=format&fit=crop&w=1400&q=80"
                  alt="Featured message cover"
                  className="w-full h-full object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-forest/25 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-cream/95 text-forest flex items-center justify-center">
                    <PlayCircle className="w-8 h-8" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-12">
            <p className="text-xs font-semibold tracking-[0.22em] text-brass-dark uppercase mb-2">
              Curriculum & Series
            </p>
            <h2 className="font-serif font-normal text-3xl md:text-4xl text-forest">
              Core Teaching Tracks
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {ARCHIVE_MESSAGES.map((msg) => (
              <div
                key={msg.title}
                className="border border-forest/10 bg-cream/50 rounded-sm p-8 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-semibold tracking-[0.18em] text-brass-dark uppercase block mb-3">
                    {msg.series}
                  </span>
                  <h3 className="font-serif font-normal text-2xl text-forest mb-3 leading-snug">
                    {msg.title}
                  </h3>
                  <p className="text-sm text-forest/75 leading-relaxed mb-5">
                    {msg.description}
                  </p>
                  <p className="text-xs text-forest/55 font-medium mb-6">{msg.meta}</p>
                </div>

                <div className="flex items-center gap-5 pt-4 border-t border-forest/10 text-xs font-semibold uppercase tracking-widest text-forest/65">
                  <span className="inline-flex items-center gap-1.5">
                    <PlayCircle className="w-4 h-4 text-brass-dark" />
                    <span>Video</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Headphones className="w-4 h-4 text-brass-dark" />
                    <span>Audio</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-brass-dark" />
                    <span>Study Guide</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CLOSING CTA (DEEP FOREST) */}
      <section className="py-20 px-6 md:px-12 bg-forest text-white border-t border-white/10 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-serif font-normal text-3xl md:text-4xl text-white mb-4">
            Experience the Word in Person
          </h2>
          <p className="text-white/75 font-light text-base leading-relaxed mb-8">
            Join our weekly gatherings for live teaching, corporate prayer, and
            fellowship.
          </p>
          <Link
            href="/gather"
            className="inline-flex items-center gap-2.5 bg-cream text-forest px-8 py-3.5 rounded-md text-sm font-semibold hover:bg-white transition-colors"
          >
            <span>Plan a Visit</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}