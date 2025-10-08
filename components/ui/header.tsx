"use client";

import Link from "next/link";
import Logo from "./logo";
import { useState, useEffect } from "react";

export default function Header() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 5);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
  <header className="fixed top-4 left-1/2 z-[9999] -translate-x-1/2 w-[92%] transition-all duration-500">
      <div
        className={`relative flex items-center justify-between h-20 px-6 md:px-10 rounded-3xl backdrop-blur-xl border transition-all duration-500 ${
          isScrolled
            ? "bg-white/85 border-white/50 shadow-[0_8px_30px_rgba(0,0,0,0.08)]"
            : "bg-white/70 border-transparent shadow-[0_4px_20px_rgba(0,0,0,0.04)]"
        }`}
      >
        {/* 🔥 Animated orange glow behind navbar */}
        <div className="absolute inset-0 -z-10 overflow-hidden rounded-3xl">
          <div className="absolute w-64 h-64 bg-[#D85622]/25 rounded-full blur-[120px] top-[-100px] left-[30%] animate-[float_14s_ease-in-out_infinite]" />
          <div className="absolute w-72 h-72 bg-[#D85622]/20 rounded-full blur-[140px] bottom-[-100px] right-[30%] animate-[float-rev_18s_ease-in-out_infinite]" />
        </div>

        <style jsx>{`
          @keyframes float {
            0% {
              transform: translate(0, 0);
            }
            50% {
              transform: translate(25px, -25px);
            }
            100% {
              transform: translate(0, 0);
            }
          }
          @keyframes float-rev {
            0% {
              transform: translate(0, 0);
            }
            50% {
              transform: translate(-25px, 25px);
            }
            100% {
              transform: translate(0, 0);
            }
          }
        `}</style>

        {/* ✅ Logo */}
  <div className="flex items-center flex-1 basis-0">
          <Logo />
        </div>

        {/* ✅ Center Navigation */}
  <nav className="hidden md:flex flex-1 basis-0 justify-center">
          <ul className="flex items-center gap-10">
            {[
              { name: "Home", href: "/" },
              { name: "About Us", href: "/about" },
              { name: "Policy", href: "/policy" },
              // { name: "Investors", href: "/investors" },
              {name: "Our Branches", href: "/branch"}
            ].map((link) => (
              <li key={link.name} className="relative group">
                <Link
                  href={link.href}
                  className="text-[#1a1a1a] text-lg font-medium tracking-wide transition-all duration-300 group-hover:text-[#D85622]"
                >
                  {link.name}
                </Link>
                <span className="absolute left-0 bottom-0 h-[2px] w-0 bg-[#D85622] rounded-full transition-all duration-300 group-hover:w-full"></span>
              </li>
            ))}
          </ul>
        </nav>

        {/* ✅ Right Side Buttons */}
  <div className="hidden md:flex flex-1 basis-0 justify-end gap-4">
          <Link
            href="/signin"
            className="text-[#1a1a1a] font-medium px-4 py-2 rounded-lg hover:text-[#D85622] transition-colors duration-200"
          >
            Sign In
          </Link>
          <Link
            href="/signup"
            className="bg-[#D85622] text-white px-5 py-2 rounded-full font-semibold shadow-[0_4px_14px_rgba(216,86,34,0.4)] hover:shadow-[0_6px_20px_rgba(216,86,34,0.5)] transition-all duration-300 hover:scale-[1.03]"
          >
            Register
          </Link>
        </div>

        {/* ✅ Mobile Toggle */}
        <div className="flex md:hidden">
          <button
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
            className="p-2 rounded-lg text-[#1a1a1a] hover:text-[#D85622] transition-colors duration-200"
            aria-label="Toggle menu"
          >
            <svg
              className="h-7 w-7"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              {mobileNavOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* ✅ Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out mt-2 rounded-3xl ${
          mobileNavOpen
            ? "max-h-96 opacity-100 translate-y-0"
            : "max-h-0 opacity-0 -translate-y-4"
        }`}
      >
        <div className="bg-white/90 backdrop-blur-xl shadow-xl p-4 space-y-3 border border-white/40">
          {[
            { name: "Home", href: "/" },
            { name: "About Us", href: "/about" },
            { name: "Policy", href: "/policy" },
            // { name: "Investors", href: "/investors" },
            { name: "Our Branches", href: "/branch" },
            { name: "Sign In", href: "/signin" },
            { name: "Register", href: "/signup" },
          ].map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="block text-center text-[#1a1a1a] font-medium py-2 rounded-lg hover:bg-[#D85622]/10 transition-all"
              onClick={() => setMobileNavOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
