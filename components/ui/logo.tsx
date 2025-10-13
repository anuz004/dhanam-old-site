"use client";

import Link from "next/link";
import Image from "next/image";

export default function Logo() {
  return (
    <Link
      href="/"
      className="inline-flex items-center space-x-3 group transition-transform duration-500 hover:scale-105"
      aria-label="Dhanam Finance"
    >
      {/* Logo Icon */}
      <div
        className="relative flex items-center justify-center rounded-full shadow-lg"
        style={{
          padding: "6px",
          background: "linear-gradient(180deg, #FFFFFF, #FBF9F6)",
        }}
      >
        {/* Subtle decorative glow */}
        <div
          aria-hidden
          className="absolute -z-10 rounded-full"
          style={{
            width: "96px",
            height: "96px",
            background: "rgba(216,86,34,0.12)",
            top: "-12px",
            left: "18px",
            filter: "blur(22px)",
          }}
        />

        <Image
          src="/images/logoonly-notext.jpeg"
          alt="Dhanam Finance circular logo"
          width={64}
          height={64}
          className="rounded-full object-cover transition-transform duration-500 group-hover:rotate-6"
          style={{ background: "transparent" }}
          priority
        />
      </div>

      {/* Logo Text */}
      <div className="flex flex-col leading-tight relative">
        <span
          className="text-3xl font-extrabold uppercase tracking-wide bg-gradient-to-r from-[#1E3A8A] via-[#FFD700] to-[#1E3A8A] bg-clip-text text-transparent animate-shimmer pulse-glow"
          style={{
            fontFamily:
              'Palatino, "Palatino Linotype", "Book Antiqua", Georgia, serif',
            backgroundSize: "300% auto",
            // NO backgroundPosition here — it's controlled by animation
          }}
        >
          DHANAM
        </span>
      </div>

      <style jsx>{`
        /* Animate the background-position */
        @keyframes shimmer {
          0% {
            background-position: -150% 0;
          }
          100% {
            background-position: 150% 0;
          }
        }

        .animate-shimmer {
          animation: shimmer 4s ease-in-out infinite;
          /* background-position starts automatically from keyframes */
          background-size: 300% auto; /* Ensure big enough for animation */
        }

        @keyframes pulse {
          0%, 100% {
            text-shadow: 0 0 6px rgba(255, 215, 0, 0.2);
          }
          50% {
            text-shadow: 0 0 12px rgba(255, 215, 0, 0.5);
          }
        }

        .pulse-glow {
          animation: pulse 4s ease-in-out infinite;
        }
      `}</style>
    </Link>
  );
}
