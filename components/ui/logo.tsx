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
        {/* subtle decorative glow behind the white border */}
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
          alt="Dhanam Finance Logo"
          width={64}
          height={64}
          className="rounded-full object-cover transition-transform duration-500 group-hover:rotate-6"
          style={{ background: "transparent" }}
        />
      </div>

      {/* Logo Text */}
      <div className="flex flex-col">
        <span
          className="text-3xl font-extrabold leading-tight text-[#FFD700] uppercase tracking-wide"
          style={{ fontFamily: 'Palatino, "Palatino Linotype", "Book Antiqua", Georgia, serif' }}
        >
          DHANAM
        </span>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% {
            background-position: 0% 50%;
          }
          100% {
            background-position: 200% 50%;
          }
        }

        .animate-shimmer {
          background-size: 200% auto;
          animation: shimmer 3s linear infinite;
        }

        @keyframes gradient {
          0% {
            filter: brightness(1);
            transform: translateY(0px);
          }
          50% {
            filter: brightness(1.2);
            transform: translateY(-2px);
          }
          100% {
            filter: brightness(1);
            transform: translateY(0px);
          }
        }

        .animate-gradient {
          animation: gradient 5s ease-in-out infinite;
        }
      `}</style>
    </Link>
  );
}
