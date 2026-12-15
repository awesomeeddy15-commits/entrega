import Link from "next/link";
import { ArrowRight } from "lucide-react";

const MINISTRIES = [
  {
    code: "01",
    title: "Worship & Prayer",
    description:
      "Cultivating a reverent, Christ-exalting atmosphere of corporate worship, intercession, and spiritual renewal.",
  },
  {
    code: "02",
    title: "Biblical Teaching & Doctrine",
    description:
      "Systematic study of Scripture designed to establish unshakeable faith, sound doctrine, and spiritual maturity.",
  },
  {
    code: "03",
    title: "Discipleship & Mentorship",
    description:
      "Small-group accountability, spiritual guidance, and intentional walk-alongside formation for new and growing believers.",
  },
  {
    code: "04",
    title: "Youth & Campus Formation",
    description:
      "Equipping students and young adults to stand firm in Christ while excelling in academic and early career pursuits.",
  },
  {
    code: "05",
    title: "Family & Marriage Stewardship",
    description:
      "Strengthening households with biblical wisdom, relational integrity, and multigenerational faithfulness.",
  },
  {
    code: "06",
    title: "Outreach & Community Service",
    description:
      "Extending the compassion and truth of Christ into surrounding neighbourhoods through practical service.",
  },
];

export default function MinistriesPage() {
  return (
    <main className="w-full">
      {/* 1. UNIFIED DEEP FOREST HERO */}
      <section className="pt-40 pb-24 px-6 md:px-12 bg-forest text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.22em] text-brass uppercase mb-6">
            Life Together
          </p>

          <h1 className="font-serif font-normal text-4xl sm:text-6xl md:text-[4.25rem] text-white leading-[1.12] max-w-4xl mb-8">
            Ministries & <span className="text-brass">Spiritual Formation</span>
          </h1>

          <p className="text-base md:text-lg font-light text-white/80 max-w-2xl leading-relaxed">
            Every ministry at ENTREGA exists to nurture spiritual depth, build healthy
            Christian community, and prepare members for faithful service.
          </p>
        </div>
      </section>

      {/* 2. MINISTRIES GRID (WARM CREAM) */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-cream text-forest">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MINISTRIES.map((ministry) => (
            <div
              key={ministry.code}
              className="bg-white border border-forest/10 rounded-sm p-8 md:p-10 flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-semibold tracking-[0.2em] text-brass-dark uppercase block mb-3">
                  {ministry.code}
                </span>
                <h2 className="font-serif font-normal text-2xl text-forest mb-3">
                  {ministry.title}
                </h2>
                <p className="text-sm text-forest/75 font-normal leading-relaxed">
                  {ministry.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. CLOSING CTA (DEEP FOREST) */}
      <section className="py-24 px-6 md:px-12 bg-forest text-white border-t border-white/10 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-serif font-normal text-3xl md:text-4xl text-white mb-4">
            Find Your Place to Serve
          </h2>
          <p className="text-white/75 font-light text-base leading-relaxed mb-8">
            Reach out to learn more about serving teams, discipleship groups, and
            ministry involvement.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 bg-cream text-forest px-8 py-3.5 rounded-md text-sm font-semibold hover:bg-white transition-colors"
          >
            <span>Connect With Us</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}