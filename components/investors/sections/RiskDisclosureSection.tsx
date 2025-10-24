"use client";

import React from "react";

export default function RiskDisclosureSection() {
  return (
    <section className="mb-20">
      <div className="bg-[#E9AD2C]/10 border border-[#E9AD2C]/30 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-[#E9AD2C] mb-4">Risk Disclosure</h3>
        <div className="space-y-2 text-sm text-slate-700">
          <p>• Investments in Non-Convertible Debentures (NCDs) are subject to credit, liquidity, and market risks.</p>
          <p>• Dhanam NCDs are unlisted and not insured under the Deposit Insurance and Credit Guarantee Corporation (DICGC) scheme.</p>
          <p>• Investors should read the offer document carefully and seek professional advice before investing.</p>
        </div>
      </div>
    </section>
  );
}
