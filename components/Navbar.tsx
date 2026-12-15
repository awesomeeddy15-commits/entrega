"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/gather", label: "Gather" },
  { href: "/development", label: "Development" },
  { href: "/events", label: "Events" },
  { href: "/messages", label: "Messages" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-forest/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between relative">
          {/* LOGO */}
          <Link
            href="/"
            className="flex items-center relative z-50"
            onClick={() => setIsOpen(false)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/entregalogowhite.png"
              alt="ENTREGA — End-Time Restoration Gospel Assembly"
              className="h-12 md:h-14 object-contain"
            />
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden lg:flex items-center space-x-8 text-sm font-medium text-white/85">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`py-1 transition-colors border-b-2 ${
                    isActive
                      ? "text-white border-brass"
                      : "border-transparent hover:text-brass"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="hidden lg:flex items-center gap-5 relative z-50">
            <Link
              href="/giving"
              className="text-sm font-medium text-white/80 hover:text-brass transition-colors"
            >
              Give
            </Link>
            <Link
              href="/contact"
              className="bg-cream text-forest px-6 py-2.5 rounded-md text-sm font-semibold hover:bg-white transition-colors"
            >
              Connect
            </Link>
          </div>

          {/* MOBILE MENU TOGGLE */}
          <button
            className="lg:hidden text-white relative z-50 p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </nav>

      {/* MOBILE NAVIGATION OVERLAY */}
      {isOpen && (
        <div className="fixed top-0 left-0 w-full h-screen bg-forest z-40 flex flex-col pt-32 px-8 pb-12 lg:hidden overflow-y-auto">
          <div className="flex flex-col space-y-6 text-2xl font-serif text-white">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="hover:text-brass transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/ministries"
              onClick={() => setIsOpen(false)}
              className="hover:text-brass transition-colors"
            >
              Ministries
            </Link>
            <Link
              href="/giving"
              onClick={() => setIsOpen(false)}
              className="hover:text-brass transition-colors"
            >
              Give
            </Link>
          </div>
          <div className="pt-8 border-t border-white/10 mt-8">
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="block bg-cream text-forest px-8 py-4 rounded-md text-sm font-semibold text-center w-full"
            >
              Connect
            </Link>
          </div>
        </div>
      )}
    </>
  );
}