"use client";

import Link from "next/link";
import Image from "next/image";

export default function Logo() {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-1 sm:gap-2 lg:gap-3 group transition-transform duration-500 hover:scale-105 shrink-0"
      aria-label="Dhanam Finance"
    >
      {/* Logo Icon */}
      <Image
        src="/images/logoonly-notext.jpeg"
        alt="Dhanam Finance Logo"
        width={64}
        height={64}
        className="object-contain w-8 h-8 sm:w-12 sm:h-12 lg:w-16 lg:h-16 transition-transform duration-300 group-hover:scale-105 shrink-0"
        priority
        quality={100}
      />

      {/* Logo Text */}
      <span className="logo-text shrink-0">DHANAM</span>

      {/* Responsive styles and animation */}
      <style jsx>{`
        .logo-text {
          font-family: Palatino, "Palatino Linotype", "Book Antiqua", Georgia, serif;
          font-weight: 800;
          font-size: 0.875rem; /* Smaller base font for tight screens */
          text-transform: uppercase;
          letter-spacing: 0.1em;
          background: linear-gradient(to right, #1E3A8A, #FFD700, #1E3A8A);
          background-size: 300% 100%;
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
          animation: shimmer 8s ease-in-out infinite;
          text-shadow: 0 0 6px rgba(255, 215, 0, 0.3);
          display: inline-block;
          white-space: nowrap;
        }

        @media (min-width: 640px) {
          .logo-text {
            font-size: 1.125rem; /* text-lg on sm+ screens */
          }
        }

        @media (min-width: 1024px) {
          .logo-text {
            font-size: 1.5rem; /* text-2xl on lg+ screens */
          }
        }

        @keyframes shimmer {
          0% {
        background-position: 0% 50%;
          }
          100% {
        background-position: 200% 50%;
          }
        }
      `}</style>
    </Link>
  );
}
