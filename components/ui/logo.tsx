"use client";

import Link from "next/link";
import Image from "next/image";

export default function Logo() {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2 sm:gap-3 group transition-transform duration-500 hover:scale-105 flex-wrap"
      aria-label="Dhanam Finance"
    >
      {/* Logo Icon */}
      <Image
        src="/images/logoonly-notext.jpeg"
        alt="Dhanam Finance Logo"
        width={64}
        height={64}
        className="object-contain w-12 h-12 sm:w-16 sm:h-16 transition-transform duration-300 group-hover:scale-105"
        priority
        quality={100}
      />

      {/* Logo Text */}
      <div className="flex flex-col">
        <span className="logo-text">DHANAM</span>
      </div>

      {/* Responsive styles and animation */}
      <style jsx>{`
        .logo-text {
          font-family: Palatino, "Palatino Linotype", "Book Antiqua", Georgia, serif;
          font-weight: 800;
          font-size: 1.25rem; /* Base font for small screens */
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
        }

        @media (min-width: 640px) {
          .logo-text {
        font-size: 1.875rem; /* text-3xl on sm+ screens */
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
