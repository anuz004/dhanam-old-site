"use client";

import React, { useState } from "react";

type Year = "2024" | "2023" | "2022";

export default function InvestorsPage() {
  const [selectedYear, setSelectedYear] = useState<Year>("2024");

  const annualReturnsData: Record<Year, string> = {
    "2024": "/documents/annual-return-2024.pdf",
    "2023": "/documents/annual-return-2023.pdf",
    "2022": "/documents/annual-return-2022.pdf",
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 text-gray-800 pt-28 pb-20 px-6 overflow-hidden">
      {/* Background Gradient Glow */}
      <div className="absolute top-[-150px] left-[-100px] w-[400px] h-[400px] bg-gradient-to-br from-pink-300 via-purple-300 to-blue-300 opacity-30 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-150px] right-[-100px] w-[400px] h-[400px] bg-gradient-to-br from-blue-300 via-cyan-300 to-teal-300 opacity-25 blur-[120px] rounded-full"></div>

      {/* Page Header */}
      <div className="text-center relative z-10 mb-16">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight relative inline-block">
          <span className="relative z-10 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500">
            Investor Relations
          </span>
          <span className="absolute inset-0 blur-3xl bg-gradient-to-r from-blue-400 via-purple-500 to-pink-400 opacity-40 animate-pulse-slow"></span>
        </h1>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          Discover essential investor information, performance highlights, and contact details — all in one elegant space.
        </p>
      </div>

      {/* Section Container */}
      <div className="max-w-6xl mx-auto space-y-16 relative z-10">
        {/* Company Secretary */}
        <SectionCard title="Company Secretary">
          <Info label="Name" value="John Doe" />
          <Info label="Designation" value="Company Secretary" />
          <Info label="Email" value="cs@dhanam.finance" link="mailto:cs@dhanam.finance" />
          <Info label="Phone" value="+91 73050 22272" link="tel:+917305022272" />
        </SectionCard>

        {/* Investor Grievance */}
        <SectionCard title="Investor Grievance Contact">
          <Info label="Contact Person" value="Jane Smith" />
          <Info label="Email" value="investors@dhanam.finance" link="mailto:investors@dhanam.finance" />
          <Info label="Phone" value="+91 73050 22273" link="tel:+917305022273" />
          <Info label="Address" value="Dhanam Finance HQ, 123 Finance Street, Chennai, India" />
        </SectionCard>

        {/* Debenture Trustees */}
        <SectionCard title="Debenture Trustees">
          <div className="space-y-6">
            <div>
              <Info label="Name" value="Trustee Company A" />
              <Info label="Address" value="45 Trustee Street, Mumbai, India" />
              <Info label="Phone" value="+91 98765 43210" />
              <Info label="Email" value="trustee@companyA.com" link="mailto:trustee@companyA.com" />
            </div>
            <div className="pt-4 border-t border-gray-200">
              <Info label="Name" value="Trustee Company B" />
              <Info label="Address" value="78 Trustee Avenue, Delhi, India" />
              <Info label="Phone" value="+91 91234 56789" />
              <Info label="Email" value="trustee@companyB.com" link="mailto:trustee@companyB.com" />
            </div>
          </div>
        </SectionCard>

        {/* Rating & Grading */}
        <SectionCard title="Rating & Grading">
          <Info label="Credit Rating" value="AAA by XYZ Rating Agency" />
          <Info label="Grading" value="High Safety & Stability" />
        </SectionCard>

        {/* Annual Returns */}
        <SectionCard title="Annual Returns">
          <div className="space-y-4">
            <label className="font-medium">Select Year:</label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value as Year)}
              className="w-full md:w-1/3 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white"
            >
              {Object.keys(annualReturnsData).map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
            <p className="text-gray-600">
              Annual Return for {selectedYear}:{" "}
              <a href={annualReturnsData[selectedYear]} className="text-purple-600 underline hover:text-purple-800">
                View / Download
              </a>
            </p>
          </div>
        </SectionCard>

        {/* CTA Section */}
        <div className="text-center pt-12">
          <p className="text-lg text-gray-700 mb-6">
            Want to be a part of our growth story?  
            Join our investor community and shape the financial future.
          </p>
          <MagicButton text="Contact Us" />
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center mt-20 text-gray-500 text-sm">
        © {new Date().getFullYear()} Dhanam Finance. All rights reserved.
      </footer>

      {/* Inline Magic CSS */}
      <style>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.05); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 6s ease-in-out infinite;
        }

        /* Glowing borders for cards */
        .glow-card {
          position: relative;
          overflow: hidden;
          transition: box-shadow 0.4s ease;
        }
        .glow-card::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: 1rem;
          background: linear-gradient(45deg, rgba(99,102,241,0.5), rgba(236,72,153,0.5), rgba(139,92,246,0.5));
          opacity: 0;
          transition: opacity 0.6s ease;
          filter: blur(8px);
        }
        .glow-card:hover::before {
          opacity: 1;
        }

        /* Animated Button */
        .magic-button {
          position: relative;
          overflow: hidden;
          border-radius: 9999px;
          background: linear-gradient(90deg, #6366F1, #8B5CF6, #EC4899);
          color: white;
          padding: 0.8rem 2.5rem;
          font-weight: 600;
          transition: transform 0.3s ease;
          box-shadow: 0 0 20px rgba(139,92,246,0.5);
        }
        .magic-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 0 30px rgba(236,72,153,0.6);
        }
        .magic-button::after {
          content: "";
          position: absolute;
          inset: 0;
          background: conic-gradient(from 0deg, #60A5FA, #A78BFA, #F472B6, #60A5FA);
          animation: spin 6s linear infinite;
          opacity: 0;
          transition: opacity 0.6s ease;
          z-index: 0;
        }
        .magic-button:hover::after {
          opacity: 1;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .magic-button span {
          position: relative;
          z-index: 10;
        }
      `}</style>
    </div>
  );
}

/* --- Small reusable subcomponents --- */

type SectionCardProps = {
  title: string;
  children: React.ReactNode;
};

function SectionCard({ title, children }: SectionCardProps) {
  return (
    <div className="glow-card bg-white rounded-2xl p-8 shadow-lg relative z-10">
      <h2 className="text-2xl font-semibold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500">
        {title}
      </h2>
      <div className="space-y-2 text-gray-700">{children}</div>
    </div>
  );
}

type InfoProps = {
  label: string;
  value: string;
  link?: string;
};

function Info({ label, value, link }: InfoProps) {
  return (
    <p>
      <strong>{label}:</strong>{" "}
      {link ? (
        <a href={link} className="text-purple-600 hover:underline">
          {value}
        </a>
      ) : (
        value
      )}
    </p>
  );
}

type MagicButtonProps = {
  text: string;
};

function MagicButton({ text }: MagicButtonProps) {
  return (
    <button className="magic-button">
      <span>{text}</span>
    </button>
  );
}
