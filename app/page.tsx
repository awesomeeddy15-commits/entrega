import Link from "next/link";
import { Cross, Layers, BarChart3, Users, ArrowRight, PlayCircle } from "lucide-react";

const PILLARS = [
  {
    title: "Surrender",
    subtitle: "To God's purpose",
    Icon: Cross,
  },
  {
    title: "Formation",
    subtitle: "In character and truth",
    Icon: Layers,
  },
  {
    title: "Development",
    subtitle: "In skills and competency",
    Icon: BarChart3,
  },
  {
    title: "Deployment",
    subtitle: "To serve and influence",
    Icon: Users,
  },
];

const LIFE_TOGETHER = [
  {
    title: "Worship & Encounter",
    description:
      "Reverent, Christ-exalting gatherings centred on prayer, spiritual renewal, and authentic encounter with the living God.",
    image:
      "https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=1000&q=80",
    alt: "Warm light inside a quiet sanctuary",
  },
  {
    title: "Sound Doctrine",
    description:
      "Systematic biblical teaching designed to renew the mind, establish convictions, and anchor believers in unshakeable truth.",
    image:
      "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=1000&q=80",
    alt: "Open Bible in natural light",
  },
  {
    title: "Discipleship & Community",
    description:
      "Intentional spiritual mentorship, accountability, and shared life where believers grow together in maturity and service.",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=80",
    alt: "Community members in meaningful conversation",
  },
];

const SECTORS = [
  "Technology",
  "Agriculture",
  "Entrepreneurship & Business",
  "Education",
  "Media & Creative Arts",
  "Fashion",
  "Automotive",
  "Leadership & Professional Development",
];

export default function Home() {
  return (
    <main className="w-full">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[88vh] flex items-center pt-32 pb-24 px-6 md:px-12 bg-forest overflow-hidden">
        <div
          className="absolute top-20 bottom-0 right-0 pointer-events-none select-none flex justify-end"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 22%, black 48%, black 100%)",
            maskImage:
              "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 22%, black 48%, black 100%)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1777590786056-6c9dca8f7f28?fm=jpg&q=85&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            alt="Deep green botanical foliage"
            className="h-full w-auto max-w-none object-contain object-right"
          />
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-10">
          <p className="text-xs font-semibold tracking-[0.22em] text-brass uppercase mb-6">
            A Place of Encounter
          </p>

          <h1 className="font-serif font-normal text-4xl sm:text-6xl md:text-[4.25rem] text-white leading-[1.12] max-w-2xl mb-6">
            Surrendered to God. <br />
            <span className="text-brass">Formed for purpose.</span> <br />
            Equipped to serve.
          </h1>

          <p className="text-base md:text-lg font-light text-white/85 max-w-lg leading-relaxed mb-10">
            A Christ-centred community committed to spiritual restoration, human
            development, and raising individuals who influence and serve society.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/gather"
              className="inline-flex items-center gap-2.5 bg-cream text-forest px-7 py-3.5 rounded-md text-sm font-semibold hover:bg-white transition-colors"
            >
              <span>Gather With Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center border border-white/30 bg-forest/50 backdrop-blur-sm text-white px-7 py-3.5 rounded-md text-sm font-medium hover:border-brass hover:text-brass transition-colors"
            >
              Our Vision
            </Link>
          </div>
        </div>
      </section>

      {/* 2. FOUR-STAGE DEVELOPMENT FRAMEWORK BAR (WARM CREAM) */}
      <section className="bg-cream text-forest border-b border-forest/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-forest/15">
            {PILLARS.map(({ title, subtitle, Icon }) => (
              <div
                key={title}
                className="flex items-center gap-4 lg:px-8 first:lg:pl-0 last:lg:pr-0"
              >
                <div className="w-11 h-11 flex items-center justify-center text-brass shrink-0">
                  <Icon className="w-7 h-7 stroke-[1.6]" />
                </div>
                <div>
                  <h2 className="font-sans font-semibold text-lg text-forest leading-snug">
                    {title}
                  </h2>
                  <p className="text-sm text-forest/70 font-normal">{subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHO WE ARE — FULL-BLEED ARCHITECTURAL SPLIT SECTION */}
      <section className="bg-white text-forest">
        <div className="grid lg:grid-cols-2 min-h-[580px]">
          <div className="relative min-h-[380px] lg:min-h-full bg-cream overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?auto=format&fit=crop&w=1400&q=80"
              alt="Sunlit architectural concrete colonnade"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex items-center px-6 py-20 md:px-16 lg:px-20">
            <div className="max-w-lg">
              <p className="text-xs font-semibold tracking-[0.22em] text-brass-dark uppercase mb-5">
                Who We Are
              </p>

              <h2 className="font-serif font-normal text-3xl sm:text-4xl md:text-5xl text-forest leading-[1.15] mb-6">
                More than a church… <br />
                it’s a movement.
              </h2>

              <p className="text-base text-forest/75 font-normal leading-relaxed mb-9">
                ENTREGA is a Christ-centred institution dedicated to spiritual
                restoration, discipleship, human development, leadership formation, and
                meaningful societal impact.
              </p>

              <Link
                href="/about"
                className="inline-flex items-center gap-2.5 bg-forest text-white px-7 py-3.5 rounded-md text-sm font-medium hover:bg-obsidian transition-colors"
              >
                <span>Learn About Us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. LIFE TOGETHER (DEEP FOREST GREEN) */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-forest-deep text-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-brass uppercase mb-4">
                Institutional Rhythm
              </p>
              <h2 className="font-serif font-normal text-4xl md:text-5xl text-white">
                Life Together
              </h2>
            </div>
            <Link
              href="/ministries"
              className="inline-flex items-center gap-2 text-sm font-medium text-white/80 hover:text-brass transition-colors mt-6 md:mt-0"
            >
              <span>View All Ministries</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-10 border-t border-white/10 pt-12">
            {LIFE_TOGETHER.map((item) => (
              <div key={item.title} className="group">
                <div className="aspect-[4/3] bg-forest mb-6 overflow-hidden rounded-sm border border-white/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="font-serif font-normal text-2xl text-white mb-3">
                  {item.title}
                </h3>
                <p className="font-light text-white/70 leading-relaxed text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. LATEST MESSAGE (WARM CREAM) */}
      <section className="py-24 md:py-28 px-6 md:px-12 bg-cream text-forest border-b border-forest/10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.22em] text-brass-dark uppercase mb-4">
              Foundational Teaching
            </p>
            <h2 className="font-serif font-normal text-3xl md:text-4xl text-forest leading-tight mb-5">
              Raising a Generation Anchored in Truth
            </h2>
            <p className="text-forest/75 font-normal leading-relaxed mb-8">
              Explore core teachings on spiritual restoration, biblical conviction, and
              walking in Christ-centred maturity across every sphere of life.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <Link
                href="/messages"
                className="inline-flex items-center gap-2.5 bg-forest text-white px-6 py-3.5 rounded-md text-sm font-medium hover:bg-obsidian transition-colors"
              >
                <PlayCircle className="w-4 h-4" />
                <span>Explore Teachings</span>
              </Link>
              <Link
                href="/messages"
                className="inline-flex items-center gap-2 text-sm font-medium text-forest/80 hover:text-forest transition-colors"
              >
                <span>Message Library</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-video bg-forest rounded-sm overflow-hidden relative border border-forest/15">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1519834785169-98be25ec3f84?auto=format&fit=crop&w=1400&q=80"
                alt="Sanctuary teaching session"
                className="w-full h-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-forest/30 flex items-center justify-center">
                <Link
                  href="/messages"
                  aria-label="Open message library"
                  className="w-16 h-16 rounded-full bg-cream/95 text-forest flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <PlayCircle className="w-8 h-8" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. DEVELOPMENT COMMUNITY ECOSYSTEM (ARCHITECTURAL OBSIDIAN BLACK) */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-obsidian text-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.22em] text-brass uppercase mb-4">
              Development Ecosystem
            </p>
            <h2 className="font-serif font-normal text-4xl md:text-5xl text-white leading-tight mb-6">
              Beyond the Gathering
            </h2>
            <p className="text-white/75 font-light leading-relaxed mb-9">
              The ENTREGA Development Community is designed to help individuals discover
              their potential, receive mentorship, access training, and apply their
              competencies across key sectors of society.
            </p>
            <Link
              href="/development"
              className="inline-flex items-center gap-2.5 border border-brass text-brass px-7 py-3.5 rounded-md text-sm font-medium hover:bg-brass hover:text-obsidian transition-colors"
            >
              <span>Explore the Vision</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-7 border-t border-white/10 pt-8 lg:pt-0 lg:border-t-0 lg:border-l lg:pl-14">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-white/45 mb-6">
              Sectors of Influence & Formation
            </p>
            <div className="grid sm:grid-cols-2 gap-3.5 mb-8">
              {SECTORS.map((sector, index) => (
                <div
                  key={sector}
                  className="border border-white/10 bg-white/[0.02] rounded-sm px-5 py-4 flex items-center justify-between"
                >
                  <span className="text-sm font-light text-white/90">{sector}</span>
                  <span className="text-xs font-serif text-brass">0{index + 1}</span>
                </div>
              ))}
            </div>
            <p className="text-xs font-light text-white/50 leading-relaxed">
              These represent long-term areas of development being established
              progressively across the institution.
            </p>
          </div>
        </div>
      </section>

      {/* 7. GATHER & CONNECT (DEEP FOREST GREEN) */}
      <section className="py-24 px-6 md:px-12 bg-forest border-t border-white/10 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.22em] text-brass uppercase mb-4">
            Join Us
          </p>
          <h2 className="font-serif font-normal text-4xl md:text-5xl text-white mb-5">
            Gather With ENTREGA
          </h2>
          <p className="text-white/75 font-light text-base md:text-lg leading-relaxed mb-9">
            Experience Christ-centred worship, sound biblical teaching, and purposeful
            fellowship.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/gather"
              className="inline-flex items-center gap-2.5 bg-cream text-forest px-8 py-3.5 rounded-md text-sm font-semibold hover:bg-white transition-colors"
            >
              <span>Plan a Visit</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center border border-white/30 text-white px-8 py-3.5 rounded-md text-sm font-medium hover:border-brass hover:text-brass transition-colors"
            >
              Connect With Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}