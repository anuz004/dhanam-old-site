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
      <div className="relative flex items-center justify-center">
        <Image
          src="/images/logoonly-notext.jpeg"
          alt="Dhanam Finance Logo"
          width={72}
          height={72}
          className="rounded-full transition-transform duration-500 group-hover:rotate-6"
        />
      </div>

      {/* Logo Text */}
      <div className="flex flex-col">
        <span
          className="text-3xl font-extrabold leading-tight text-[#8B6B00] uppercase tracking-wide"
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
