"use client";

import Link from "next/link";
import Logo from "./logo";
import { useState } from "react";

export default function Header() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
  <header className="z-30 mt-2 w-full md:mt-5 sticky top-0 left-0 bg-transparent">
      <div className="mx-auto max-w-[1500px] xl:px-4 sm:px-6">
        <div className="relative flex h-16 items-center justify-between gap-3 rounded-2xl bg-[#D85622]/90 px-4 before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-transparent before:[background:linear-gradient(to_right,#4A4A4A,#708090,#4A4A4A)_border-box] before:[mask-composite:exclude_!important] before:[mask:linear-gradient(white_0_0)_padding-box,_linear-gradient(white_0_0)] after:absolute after:inset-0 after:-z-10 after:backdrop-blur-xs">
          {/* Site branding */}
          <div className="flex flex-1 items-center">
            <Logo />
          </div>

          {/* Desktop navigation */}
          <nav className="hidden md:flex flex-1 items-center justify-center">
            <ul className="flex items-center gap-6">
              <li>
                <Link
                  href="/"
                  className="text-[#F8F6F4] hover:text-[#2C69E9] transition-colors duration-200 text-lg font-semibold"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-[#F8F6F4] hover:text-[#2C69E9] transition-colors duration-200 text-lg font-semibold"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/policy"
                  className="text-[#F8F6F4] hover:text-[#2C69E9] transition-colors duration-200 text-lg font-semibold"
                >
                  Policy
                </Link>
              </li>
            </ul>
          </nav>

          {/* Desktop sign in links */}
          <ul className="hidden md:flex flex-1 items-center justify-end gap-3">
            <li>
              <Link
                href="/signin"
                className="btn-sm relative bg-white py-[5px] text-black font-medium hover:bg-gray-100 transition-colors duration-200"
              >
                Sign In
              </Link>
            </li>
            <li>
              <Link
                href="/signup"
                className="btn-sm relative bg-white py-[5px] text-black font-medium hover:bg-gray-100 transition-colors duration-200"
              >
                Register
              </Link>
            </li>
          </ul>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              className="text-[#F8F6F4] hover:text-[#2C69E9] transition-all duration-200 p-1 hover:bg-white/10 rounded-lg transform hover:scale-110"
              aria-label="Toggle mobile menu"
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
            >
              <svg
                className="h-8 w-8 transition-transform duration-300 ease-in-out"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                style={{ transform: mobileNavOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
              >
                {!mobileNavOpen ? (
                  <g className="transition-opacity duration-200">
                    <path d="M4 6h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="transition-all duration-200"/>
                    <path d="M4 12h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="transition-all duration-200"/>
                    <path d="M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="transition-all duration-200"/>
                  </g>
                ) : (
                  <g className="transition-opacity duration-200">
                    <path d="M6 18L18 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="transition-all duration-200"/>
                    <path d="M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="transition-all duration-200"/>
                  </g>
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        <div className={`md:hidden mt-2 transition-all duration-300 ease-in-out ${
          mobileNavOpen 
            ? 'opacity-100 max-h-96 translate-y-0' 
            : 'opacity-0 max-h-0 -translate-y-2 pointer-events-none'
        }`}>
          <div className="rounded-2xl bg-[#D85622]/95 backdrop-blur-sm px-4 py-4 shadow-lg">
            <nav className="space-y-3">
              <Link
                href="/"
                className="block text-[#F8F6F4] hover:text-[#2C69E9] transition-all duration-200 text-lg font-semibold py-2 px-2 rounded-lg hover:bg-white/10 transform hover:translate-x-1"
                onClick={() => setMobileNavOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/about"
                className="block text-[#F8F6F4] hover:text-[#2C69E9] transition-all duration-200 text-lg font-semibold py-2 px-2 rounded-lg hover:bg-white/10 transform hover:translate-x-1"
                onClick={() => setMobileNavOpen(false)}
              >
                About Us
              </Link>
              <Link
                href="/policy"
                className="block text-[#F8F6F4] hover:text-[#2C69E9] transition-all duration-200 text-lg font-semibold py-2 px-2 rounded-lg hover:bg-white/10 transform hover:translate-x-1"
                onClick={() => setMobileNavOpen(false)}
              >
                Policy
              </Link>
              <div className="flex flex-col gap-2 pt-2 border-t border-[#F8F6F4]/20">
                <Link
                  href="/signin"
                  className="btn-sm bg-white text-black font-medium hover:bg-gray-100 transition-all duration-200 text-center py-2 transform hover:scale-[1.02] hover:shadow-md"
                  onClick={() => setMobileNavOpen(false)}
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  className="btn-sm bg-white text-black font-medium hover:bg-gray-100 transition-all duration-200 text-center py-2 transform hover:scale-[1.02] hover:shadow-md"
                  onClick={() => setMobileNavOpen(false)}
                >
                  Register
                </Link>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
