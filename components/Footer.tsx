import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-forest-deep text-white/70 py-20 px-6 md:px-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-24">
        {/* BRAND */}
        <div className="col-span-1 md:col-span-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/entregalogowhite.png"
            alt="ENTREGA Logo"
            className="h-7 object-contain mb-3"
          />
          <p className="text-[0.65rem] tracking-[0.2em] text-brass uppercase font-semibold mb-6">
            End-Time Restoration Gospel Assembly
          </p>
          <p className="text-sm leading-relaxed max-w-sm font-light text-white/75">
            Surrendered to God. Formed for purpose. Equipped to serve. Raising spiritually
            grounded, competent, and purpose-driven individuals across every sector of society.
          </p>
        </div>

        {/* NAVIGATION */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-white mb-6">
            Institution
          </h4>
          <ul className="space-y-4 text-sm font-light">
            <li>
              <Link href="/about" className="hover:text-brass transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/gather" className="hover:text-brass transition-colors">
                Gather
              </Link>
            </li>
            <li>
              <Link href="/development" className="hover:text-brass transition-colors">
                Development Community
              </Link>
            </li>
            <li>
              <Link href="/messages" className="hover:text-brass transition-colors">
                Messages
              </Link>
            </li>
            <li>
              <Link href="/giving" className="hover:text-brass transition-colors">
                Giving
              </Link>
            </li>
          </ul>
        </div>

        {/* CONTACT PLACEHOLDER */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-white mb-6">
            Connect
          </h4>
          <ul className="space-y-4 text-sm font-light">
            <li>[ Church Address ]</li>
            <li>[ City, Location ]</li>
            <li>[ Phone Number ]</li>
            <li>[ Email Address ]</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs font-light text-white/50">
        <p>&copy; {new Date().getFullYear()} ENTREGA. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <span className="cursor-not-allowed">[ Instagram ]</span>
          <span className="cursor-not-allowed">[ YouTube ]</span>
        </div>
      </div>
    </footer>
  );
}