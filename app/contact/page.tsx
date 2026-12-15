"use client";

import { useState } from "react";
import { MapPin, Mail, Clock, CheckCircle2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function ContactPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("visit");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    if (!supabase) {
      setError(
        "Database connection is not configured yet. Please check your environment keys."
      );
      setSubmitting(false);
      return;
    }

    const { error: insertError } = await supabase.from("contact_inquiries").insert({
      full_name: fullName.trim(),
      email: email.trim(),
      interest,
      message: message.trim(),
    });

    setSubmitting(false);

    if (insertError) {
      setError(
        "We could not send your message right now. Please try again shortly."
      );
      return;
    }

    setSubmitted(true);
    setFullName("");
    setEmail("");
    setInterest("visit");
    setMessage("");
  }

  return (
    <main className="w-full">
      {/* 1. UNIFIED DEEP FOREST HERO */}
      <section className="pt-40 pb-24 px-6 md:px-12 bg-forest text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.22em] text-brass uppercase mb-6">
            Connect With Us
          </p>

          <h1 className="font-serif font-normal text-4xl sm:text-6xl md:text-[4.25rem] text-white leading-[1.12] max-w-4xl mb-8">
            We would love to <span className="text-brass">hear from you.</span>
          </h1>

          <p className="text-base md:text-lg font-light text-white/80 max-w-2xl leading-relaxed">
            Whether you are planning a visit, seeking pastoral prayer, or inquiring
            about the ENTREGA Development Community, our team is ready to connect.
          </p>
        </div>
      </section>

      {/* 2. SPLIT CONTACT DIRECTORY & FORM (WHITE & CREAM) */}
      <section className="py-24 px-6 md:px-12 bg-white text-forest">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-brass-dark uppercase mb-3">
                Institutional Office
              </p>
              <h2 className="font-serif font-normal text-3xl text-forest mb-4">
                Reach Out Directly
              </h2>
              <p className="text-sm text-forest/75 leading-relaxed">
                Our pastoral and administrative team welcomes inquiries regarding
                upcoming assemblies, discipleship pathways, and Development Community
                participation.
              </p>
            </div>

            <div className="space-y-6 border-t border-forest/10 pt-8">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-brass-dark shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-forest/60 mb-1">
                    Assembly Location
                  </h3>
                  <p className="text-sm font-medium text-forest">
                    Venue Address Announced Ahead of Inaugural Gathering
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-brass-dark shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-forest/60 mb-1">
                    Direct Inquiries
                  </h3>
                  <p className="text-sm font-medium text-forest">
                    Submit your message using the form and our team will respond
                    promptly.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-brass-dark shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-forest/60 mb-1">
                    Response Window
                  </h3>
                  <p className="text-sm font-medium text-forest">
                    Typically within 24–48 hours
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-cream/70 border border-forest/10 rounded-sm p-8 md:p-12">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-forest mx-auto" />
                <h3 className="font-serif text-3xl text-forest">Message Received</h3>
                <p className="text-sm text-forest/75 max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out to ENTREGA. Your inquiry has been logged
                  and a member of our team will follow up with you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 inline-flex items-center justify-center border border-forest/20 px-6 py-2.5 rounded-md text-xs font-semibold uppercase tracking-widest text-forest hover:bg-forest hover:text-white transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-900 text-xs px-4 py-3 rounded-sm">
                    {error}
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest text-forest/70 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full bg-white border border-forest/15 rounded-sm px-4 py-3 text-sm text-forest placeholder:text-forest/40 focus:outline-none focus:border-forest"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest text-forest/70 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full bg-white border border-forest/15 rounded-sm px-4 py-3 text-sm text-forest placeholder:text-forest/40 focus:outline-none focus:border-forest"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-forest/70 mb-2">
                    Area of Interest
                  </label>
                  <select
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full bg-white border border-forest/15 rounded-sm px-4 py-3 text-sm text-forest focus:outline-none focus:border-forest"
                  >
                    <option value="visit">Planning a Visit</option>
                    <option value="discipleship">Discipleship & Membership</option>
                    <option value="development">ENTREGA Development Community</option>
                    <option value="prayer">Prayer Request / Pastoral Care</option>
                    <option value="general">General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-forest/70 mb-2">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we serve or assist you?"
                    className="w-full bg-white border border-forest/15 rounded-sm px-4 py-3 text-sm text-forest placeholder:text-forest/40 focus:outline-none focus:border-forest"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-forest text-white px-8 py-4 rounded-md text-sm font-semibold hover:bg-obsidian transition-colors disabled:opacity-60"
                >
                  {submitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}