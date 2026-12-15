import Link from "next/link";
import { ArrowRight, Compass, Layers, Wrench, Globe } from "lucide-react";

const ECOSYSTEM_CAPABILITIES = [
  {
    Icon: Compass,
    title: "Discovery & Direction",
    description:
      "Helping individuals identify their God-given strengths, aptitudes, and vocational calling early.",
  },
  {
    Icon: Layers,
    title: "Structured Training & Mentorship",
    description:
      "Guided learning pathways led by experienced practitioners who combine spiritual maturity with domain mastery.",
  },
  {
    Icon: Wrench,
    title: "Practical Projects & Experience",
    description:
      "Hands-on assignments and real-world builds that bridge the gap between theoretical knowledge and competence.",
  },
  {
    Icon: Globe,
    title: "Deployment & Opportunities",
    description:
      "Connecting equipped members to enterprises, leadership roles, partnerships, and societal initiatives.",
  },
];

const SECTORS = [
  {
    code: "01",
    name: "Technology",
    focus: "Software engineering, digital infrastructure, product building, and ethical innovation.",
  },
  {
    code: "02",
    name: "Agriculture",
    focus: "Modern agribusiness, food production systems, sustainability, and value-chain development.",
  },
  {
    code: "03",
    name: "Entrepreneurship & Business",
    focus: "Enterprise creation, stewardship, governance, financial discipline, and value-driven commerce.",
  },
  {
    code: "04",
    name: "Education",
    focus: "Curriculum design, mentorship, teaching excellence, and intellectual formation.",
  },
  {
    code: "05",
    name: "Media & Creative Arts",
    focus: "Storytelling, visual communication, design, film, and culture-shaping creative work.",
  },
  {
    code: "06",
    name: "Fashion",
    focus: "Craftsmanship, garment production, brand building, and design enterprise.",
  },
  {
    code: "07",
    name: "Automotive",
    focus: "Technical diagnostics, engineering maintenance, mobility solutions, and trade mastery.",
  },
  {
    code: "08",
    name: "Leadership & Professional Development",
    focus: "Executive character, organizational leadership, public service, and workplace integrity.",
  },
];

export default function DevelopmentPage() {
  return (
    <main className="w-full">
      {/* 1. WARM CREAM DAYLIGHT HERO */}
      <section className="pt-40 pb-24 px-6 md:px-12 bg-cream text-forest border-b border-forest/10">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.22em] text-brass-dark uppercase mb-6">
            ENTREGA Development Community
          </p>

          <h1 className="font-serif font-normal text-4xl sm:text-6xl md:text-[4.25rem] text-forest leading-[1.12] max-w-4xl mb-8">
            Spiritually grounded.{" "}
            <span className="text-brass-dark">Practically competent.</span>
          </h1>

          <p className="text-base md:text-lg font-normal text-forest/75 max-w-2xl leading-relaxed mb-10">
            The ENTREGA Development Community is the developmental arm of our
            institution—designed to help individuals discover their potential, acquire
            relevant skills, receive mentorship, and contribute meaningfully to
            society.
          </p>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 bg-forest text-white px-7 py-3.5 rounded-md text-sm font-semibold hover:bg-obsidian transition-colors"
          >
            <span>Express Interest</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 2. HOW THE ECOSYSTEM WORKS (WHITE) */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-white text-forest border-b border-forest/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-16">
            <p className="text-xs font-semibold tracking-[0.22em] text-brass-dark uppercase mb-4">
              The Model
            </p>
            <h2 className="font-serif font-normal text-3xl md:text-5xl text-forest leading-tight mb-5">
              From Spiritual Formation to Societal Deployment
            </h2>
            <p className="text-base text-forest/75 font-normal leading-relaxed">
              Our developmental mandate rests on a simple premise: when character and
              competency grow together, individuals become reliable builders in
              their families, workplaces, and industries.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {ECOSYSTEM_CAPABILITIES.map(({ Icon, title, description }) => (
              <div
                key={title}
                className="bg-cream/60 border border-forest/10 rounded-sm p-8 flex flex-col justify-between"
              >
                <div>
                  <Icon className="w-7 h-7 text-brass-dark stroke-[1.6] mb-6" />
                  <h3 className="font-serif font-normal text-2xl text-forest mb-3">
                    {title}
                  </h3>
                  <p className="text-sm text-forest/75 font-normal leading-relaxed">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SECTOR DIRECTORY (WARM CREAM) */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-cream text-forest">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.22em] text-brass-dark uppercase mb-4">
                Focus Areas
              </p>
              <h2 className="font-serif font-normal text-4xl md:text-5xl text-forest leading-tight">
                Target Sectors of Development
              </h2>
            </div>
            <p className="text-xs text-forest/65 max-w-xs leading-relaxed">
              Sectors are being developed progressively as training tracks, mentors,
              and institutional partnerships are established.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-x-12 gap-y-8 border-t border-forest/15 pt-10">
            {SECTORS.map((sector) => (
              <div
                key={sector.code}
                className="border-b border-forest/10 pb-8 flex items-start gap-6"
              >
                <span className="font-serif text-2xl text-brass-dark shrink-0 pt-0.5">
                  {sector.code}
                </span>
                <div>
                  <h3 className="font-serif font-normal text-2xl text-forest mb-2">
                    {sector.name}
                  </h3>
                  <p className="text-sm text-forest/75 font-normal leading-relaxed">
                    {sector.focus}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CLOSING INVITATION (DEEP FOREST) */}
      <section className="py-24 px-6 md:px-12 bg-forest text-white border-t border-white/10">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-brass uppercase mb-3">
              Partner or Participate
            </p>
            <h2 className="font-serif font-normal text-3xl md:text-4xl text-white mb-3">
              Build With the Development Community
            </h2>
            <p className="text-white/75 font-light text-sm md:text-base leading-relaxed">
              Whether you are looking to grow in a discipline or serve as a mentor and
              industry practitioner, connect with our team.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 bg-cream text-forest px-8 py-4 rounded-md text-sm font-semibold hover:bg-white transition-colors shrink-0"
          >
            <span>Get Involved</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}