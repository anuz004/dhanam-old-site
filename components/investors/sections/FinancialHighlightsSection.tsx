"use client";

import React from "react";

export default function FinancialHighlightsSection() {
  return (
    <section className="mb-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Consistent Financial Growth</h2>
        <div className="w-24 h-1 bg-[#E9AD2C] mx-auto mb-6"></div>
        <p className="text-lg text-slate-600 max-w-3xl mx-auto">
          Dhanam Investment & Finance has demonstrated steady and sustainable growth over the years, 
          with continued expansion in branch coverage, AUM, and profitability.
        </p>
      </div>
      
      <div className="bg-white rounded-xl shadow-lg p-8 border border-[#E9AD2C]/10">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 mb-6 md:mb-8 px-4">
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-[#E9AD2C] mb-2">Consistent</div>
            <p className="text-sm md:text-base text-slate-600">Income Growth</p>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-[#E9AD2C] mb-2">Expanding</div>
            <p className="text-sm md:text-base text-slate-600">AUM Portfolio</p>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-[#E9AD2C] mb-2">Growing</div>
            <p className="text-sm md:text-base text-slate-600">Debenture Base</p>
          </div>
        </div>
        
        <div className="bg-[#E9AD2C]/5 p-4 md:p-6 rounded-lg border border-[#E9AD2C]/20 mx-4">
          <h4 className="font-semibold text-slate-900 mb-4">Key Growth Highlights:</h4>
          <ul className="space-y-2 text-sm md:text-base text-slate-600">
            <li className="flex items-center">
              <div className="w-2 h-2 bg-[#E9AD2C] rounded-full mr-3"></div>
              Consistent increase in income and lending portfolio since inception
            </li>
            <li className="flex items-center">
              <div className="w-2 h-2 bg-[#E9AD2C] rounded-full mr-3"></div>
              Growing shareholder value supported by prudent credit practices
            </li>
            <li className="flex items-center">
              <div className="w-2 h-2 bg-[#E9AD2C] rounded-full mr-3"></div>
              Steady expansion in branch network across Tamil Nadu
            </li>
            <li className="flex items-center">
              <div className="w-2 h-2 bg-[#E9AD2C] rounded-full mr-3"></div>
              Upgraded to NBFC–ICC classification in 2025
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
