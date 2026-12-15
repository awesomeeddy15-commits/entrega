import { Play, Headphones, FileText } from "lucide-react";
import { supabase } from "@/lib/supabase";

export const revalidate = 60;

interface MessageItem {
  id: string;
  series: string;
  title: string;
  description: string;
  meta: string;
  video_url: string | null;
  audio_url: string | null;
  notes_url: string | null;
  featured: boolean;
}

const FALLBACK_MESSAGES: MessageItem[] = [
  {
    id: "foundations-of-restoration",
    series: "Foundational Series · Part I",
    title: "Surrendered to God: The Pattern of End-Time Restoration",
    description:
      "An exposition on biblical alignment, consecrated living, and the restoration of apostolic order in the local assembly.",
    meta: "Inaugural Teaching · 54 mins",
    video_url: null,
    audio_url: null,
    notes_url: null,
    featured: true,
  },
  {
    id: "formed-for-purpose",
    series: "Spiritual Formation",
    title: "Formed for Purpose: Character Before Assignment",
    description:
      "Examining how Scripture shapes inner maturity, spiritual discipline, and steadfastness before public deployment.",
    meta: "Doctrine & Formation · 48 mins",
    video_url: null,
    audio_url: null,
    notes_url: null,
    featured: false,
  },
  {
    id: "equipped-to-serve",
    series: "Kingdom Stewardship",
    title: "Equipped to Serve: Faithfulness in Society and Enterprise",
    description:
      "Bridging sound theology with excellence, competence, and redemptive influence across every sphere of human endeavor.",
    meta: "Development Mandate · 51 mins",
    video_url: null,
    audio_url: null,
    notes_url: null,
    featured: false,
  },
];

async function getMessages(): Promise<MessageItem[]> {
  if (!supabase) return FALLBACK_MESSAGES;

  const { data, error } = await supabase
    .from("messages")
    .select(
      "id, series, title, description, meta, video_url, audio_url, notes_url, featured"
    )
    .eq("published", true)
    .order("featured", { ascending: false })
    .order("created_at", { ascending: false });

  if (error || !data || data.length === 0) {
    return FALLBACK_MESSAGES;
  }

  return data;
}

export default async function MessagesPage() {
  const messages = await getMessages();
  const featuredMessage = messages.find((m) => m.featured) ?? messages[0];
  const archiveMessages = messages.filter((m) => m.id !== featuredMessage?.id);

  return (
    <main className="w-full">
      {/* 1. UNIFIED DEEP FOREST HERO */}
      <section className="pt-40 pb-24 px-6 md:px-12 bg-forest text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.22em] text-brass uppercase mb-6">
            Teaching & Media Archive
          </p>

          <h1 className="font-serif font-normal text-4xl sm:text-6xl md:text-[4.25rem] text-white leading-[1.12] max-w-4xl mb-8">
            Sound doctrine for <span className="text-brass">enduring growth.</span>
          </h1>

          <p className="text-base md:text-lg font-light text-white/80 max-w-2xl leading-relaxed">
            Access full-length sermons, doctrinal expositions, and study notes
            from ENTREGA assemblies.
          </p>
        </div>
      </section>

      {/* 2. FEATURED TEACHING + ARCHIVE GRID (WHITE & CREAM) */}
      <section className="py-24 px-6 md:px-12 bg-white text-forest">
        <div className="max-w-7xl mx-auto space-y-16">
          {featuredMessage && (
            <div className="bg-cream border border-forest/10 rounded-sm p-8 md:p-12 grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-8 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brass-dark">
                  Featured · {featuredMessage.series}
                </p>
                <h2 className="font-serif font-normal text-3xl md:text-4xl text-forest leading-snug">
                  {featuredMessage.title}
                </h2>
                <p className="text-sm md:text-base text-forest/75 leading-relaxed max-w-2xl">
                  {featuredMessage.description}
                </p>
                <p className="text-xs font-medium uppercase tracking-widest text-forest/55 pt-1">
                  {featuredMessage.meta}
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-wrap lg:flex-col gap-3">
                {featuredMessage.video_url ? (
                  <a
                    href={featuredMessage.video_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-forest text-white px-6 py-3.5 rounded-md text-xs font-semibold uppercase tracking-widest hover:bg-obsidian transition-colors"
                  >
                    <Play className="w-4 h-4" />
                    <span>Watch Video</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center justify-center gap-2 bg-forest/10 text-forest/60 px-6 py-3.5 rounded-md text-xs font-semibold uppercase tracking-widest">
                    <Play className="w-4 h-4" />
                    <span>Video Forthcoming</span>
                  </span>
                )}

                {featuredMessage.audio_url && (
                  <a
                    href={featuredMessage.audio_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-forest/20 text-forest px-6 py-3.5 rounded-md text-xs font-semibold uppercase tracking-widest hover:bg-forest hover:text-white transition-colors"
                  >
                    <Headphones className="w-4 h-4" />
                    <span>Listen Audio</span>
                  </a>
                )}

                {featuredMessage.notes_url && (
                  <a
                    href={featuredMessage.notes_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-forest/20 text-forest px-6 py-3.5 rounded-md text-xs font-semibold uppercase tracking-widest hover:bg-forest hover:text-white transition-colors"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Study Notes</span>
                  </a>
                )}
              </div>
            </div>
          )}

          {archiveMessages.length > 0 && (
            <div className="grid md:grid-cols-2 gap-8">
              {archiveMessages.map((msg) => (
                <article
                  key={msg.id}
                  className="bg-cream/50 border border-forest/10 rounded-sm p-8 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-dark">
                      {msg.series}
                    </p>
                    <h3 className="font-serif font-normal text-2xl text-forest">
                      {msg.title}
                    </h3>
                    <p className="text-sm text-forest/75 leading-relaxed">
                      {msg.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-forest/10 flex items-center justify-between text-xs">
                    <span className="font-medium text-forest/60">{msg.meta}</span>
                    <div className="flex items-center gap-4 font-semibold uppercase tracking-wider text-forest">
                      {msg.video_url && (
                        <a
                          href={msg.video_url}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:text-brass-dark transition-colors"
                        >
                          Watch
                        </a>
                      )}
                      {msg.audio_url && (
                        <a
                          href={msg.audio_url}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:text-brass-dark transition-colors"
                        >
                          Audio
                        </a>
                      )}
                      {msg.notes_url && (
                        <a
                          href={msg.notes_url}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:text-brass-dark transition-colors"
                        >
                          Notes
                        </a>
                      )}
                      {!msg.video_url && !msg.audio_url && !msg.notes_url && (
                        <span className="text-forest/45">Archive Release</span>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}