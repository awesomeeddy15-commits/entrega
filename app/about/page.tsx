import Link from "next/link";
import { ArrowRight } from "lucide-react";

const CONVICTIONS = [
  {
    number: "01",
    title: "Christ-Centred Restoration",
    description:
      "We believe true restoration begins with surrender to Jesus Christ—reconciling lives to God, renewing minds through Scripture, and establishing spiritual wholeness.",
  },
  {
    number: "02",
    title: "Intentional Discipleship",
    description:
      "Faith is meant to mature into character, integrity, and wisdom. We cultivate disciplined believers who walk in truth both privately and publicly.",
  },
  {
    number: "03",
    title: "Holistic Human Development",
    description:
      "Spiritual depth and practical competence belong together. We equip individuals to discover their gifts, master their craft, and steward their potential.",
  },
  {
    number: "04",
    title: "Redemptive Societal Impact",
    description:
      "The Church exists not in isolation from society, but as a light within it—raising leaders who build, serve, and influence every sector with excellence.",
  },
];

const FRAMEWORK = [
  {
    stage: "Stage 01",
    title: "Surrender",
    description:
      "Individuals yield their lives to God, experiencing salvation, spiritual awakening, and foundational alignment with His purpose.",
  },
  {
    stage: "Stage 02",
    title: "Formation",
    description:
      "Through sound biblical teaching, prayer, and accountability, character, values, and a Christ-centred worldview are established.",
  },
  {
    stage: "Stage 03",
    title: "Development",
    description:
      "Members identify their God-given abilities and acquire relevant knowledge, leadership capacity, and practical competencies.",
  },
  {
    stage: "Stage 04",
    title: "Deployment",
    description:
      "Equipped individuals step into their professions, enterprises, communities, and institutions to serve and lead with integrity.",
  },
];

const STEWARDSHIP_PILLARS = [
  {
    pillar: "01 / Doctrine & Teaching",
    title: "Pastoral Oversight",
    description:
      "Dedicated to faithful exposition of Scripture, prayerful shepherding, and guarding the doctrinal integrity of the assembly.",
  },
  {
    pillar: "02 / Character & Care",
    title: "Discipleship & Formation",
    description:
      "Focused on spiritual mentorship, small-group accountability, and walking alongside believers through every season of growth.",
  },
  {
    pillar: "03 / Skills & Deployment",
    title: "Development Stewardship",
    description:
      "Coordinating industry mentorship, practical training pathways, and leadership initiatives across the ENTREGA Development Community.",
  },
];

export default function AboutPage() {
  return (
    <main className="w-full">
      {/* 1. UNIFIED DEEP FOREST HERO */}
      <section className="pt-40 pb-24 px-6 md:px-12 bg-forest text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.22em] text-brass uppercase mb-6">
            About ENTREGA
          </p>

          <h1 className="font-serif font-normal text-4xl sm:text-6xl md:text-[4.25rem] text-white leading-[1.12] max-w-4xl mb-8">
            An institution built for{" "}
            <span className="text-brass">spiritual restoration</span> and human
            flourishing.
          </h1>

          <p className="text-base md:text-lg font-light text-white/80 max-w-2xl leading-relaxed">
            End-Time Restoration Gospel Assembly (ENTREGA) is a Christ-centred
            institution committed to raising spiritually grounded, intellectually
            developed, and purpose-driven individuals who influence society.
          </p>
        </div>
      </section>

      {/* 2. INSTITUTIONAL IDENTITY SPLIT (WHITE) */}
      <section className="bg-white text-forest">
        <div className="grid lg:grid-cols-2 min-h-[540px]">
          <div className="relative min-h-[360px] lg:min-h-full bg-cream overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?auto=format&fit=crop&w=1400&q=80"
              alt="Clean architectural concrete columns in sunlight"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex items-center px-6 py-20 md:px-16 lg:px-20">
            <div className="max-w-lg">
              <p className="text-xs font-semibold tracking-[0.22em] text-brass-dark uppercase mb-5">
                Our Mandate
              </p>

              <h2 className="font-serif font-normal text-3xl sm:text-4xl text-forest leading-[1.18] mb-6">
                Raising a generation anchored in truth, walking in power, and living with
                purpose.
              </h2>

              <p className="text-base text-forest/75 font-normal leading-relaxed mb-5">
                ENTREGA was birthed with a clear conviction: the Gospel restores the
                whole person. When people encounter Christ authentically, it should
                transform their spiritual walk, sharpen their thinking, strengthen their
                character, and elevate the quality of their work in the world.
              </p>

              <p className="text-base text-forest/75 font-normal leading-relaxed">
                Alongside our core life as a worshiping and teaching assembly, we are
                building a structured development ecosystem that equips individuals to
                serve faithfully in their vocations, enterprises, and communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE CONVICTIONS & VALUES (WARM CREAM) */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-cream text-forest border-y border-forest/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-16">
            <p className="text-xs font-semibold tracking-[0.22em] text-brass-dark uppercase mb-4">
              Beliefs & Values
            </p>
            <h2 className="font-serif font-normal text-4xl md:text-5xl text-forest leading-tight">
              What Anchors Us
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {CONVICTIONS.map((item) => (
              <div
                key={item.number}
                className="bg-white border border-forest/10 rounded-sm p-8 md:p-10"
              >
                <span className="text-xs font-semibold tracking-[0.2em] text-brass-dark uppercase block mb-3">
                  {item.number}
                </span>
                <h3 className="font-serif font-normal text-2xl text-forest mb-3">
                  {item.title}
                </h3>
                <p className="text-sm md:text-base text-forest/75 font-normal leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DEVELOPMENT FRAMEWORK (DEEP FOREST) */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-forest-deep text-white">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-16">
            <p className="text-xs font-semibold tracking-[0.22em] text-brass uppercase mb-4">
              Our Philosophy
            </p>
            <h2 className="font-serif font-normal text-4xl md:text-5xl text-white leading-tight mb-5">
              The Fourfold Pathway
            </h2>
            <p className="text-white/75 font-light leading-relaxed">
              Every initiative at ENTREGA follows a deliberate progression from spiritual
              surrender to societal deployment.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-white/10 pt-12">
            {FRAMEWORK.map((item) => (
              <div key={item.stage}>
                <span className="text-xs font-semibold tracking-[0.2em] text-brass uppercase block mb-3">
                  {item.stage}
                </span>
                <h3 className="font-serif font-normal text-2xl text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-sm font-light text-white/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. GOVERNANCE & STEWARDSHIP (WHITE) */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-white text-forest">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-16">
            <p className="text-xs font-semibold tracking-[0.22em] text-brass-dark uppercase mb-4">
              Stewardship & Order
            </p>
            <h2 className="font-serif font-normal text-4xl md:text-5xl text-forest leading-tight mb-4">
              Institutional Leadership
            </h2>
            <p className="text-forest/70 font-normal leading-relaxed">
              ENTREGA is governed by a commitment to biblical accountability, pastoral
              integrity, and disciplined institutional stewardship across three core
              areas of responsibility.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {STEWARDSHIP_PILLARS.map((item) => (
              <div
                key={item.pillar}
                className="border border-forest/10 bg-cream/60 rounded-sm p-8 md:p-10"
              >
                <p className="text-xs font-semibold tracking-[0.2em] text-brass-dark uppercase mb-4">
                  {item.pillar}
                </p>
                <h3 className="font-serif font-normal text-2xl text-forest mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-forest/75 font-normal leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CLOSING CTA (DEEP FOREST) */}
      <section className="py-24 px-6 md:px-12 bg-forest text-white border-t border-white/10 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-serif font-normal text-4xl md:text-5xl text-white mb-5">
            Step Into the Story
          </h2>
          <p className="text-white/75 font-light text-base md:text-lg leading-relaxed mb-9">
            Join us at an upcoming gathering or explore how the Development Community is
            equipping believers for purpose.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/gather"
              className="inline-flex items-center gap-2.5 bg-cream text-forest px-8 py-3.5 rounded-md text-sm font-semibold hover:bg-white transition-colors"
            >
              <span>Gather With Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/development"
              className="inline-flex items-center justify-center border border-white/30 text-white px-8 py-3.5 rounded-md text-sm font-medium hover:border-brass hover:text-brass transition-colors"
            >
              Development Community
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}