"use client";

import React from "react";
import SectionHeader from "./SectionHeader";

export default function AboutSection() {
  return (
    <section className="mb-20">
      <SectionHeader title="About Dhanam Investment & Finance" />
      
      <div className="grid md:grid-cols-2 gap-6 md:gap-12 items-center px-4">
        <div>
          <p className="text-base md:text-lg text-slate-600 leading-relaxed mb-4 md:mb-6">
            Founded in 2016, Dhanam Investment And Finance Pvt Ltd is a Reserve Bank of India–registered 
            Non-Banking Financial Company (NBFC) engaged in providing secured and asset-backed lending solutions.
          </p>
          <p className="text-base md:text-lg text-slate-600 leading-relaxed mb-4 md:mb-6">
            Over the past nine years, the company has built a reputation for reliability, strong governance, 
            and prudent risk management. Dhanam's operations are headquartered in Tamil Nadu with an expanding 
            branch network and a growing investor base.
          </p>
          <div className="grid grid-cols-2 gap-3 md:gap-4 text-center">
            <div className="p-3 md:p-4 bg-[#E9AD2C]/10 rounded-lg border border-[#E9AD2C]/20">
              <div className="text-xl md:text-2xl font-bold text-[#E9AD2C]">2016</div>
              <div className="text-xs md:text-sm text-slate-600">Founded</div>
            </div>
            <div className="p-3 md:p-4 bg-[#E9AD2C]/10 rounded-lg border border-[#E9AD2C]/20">
              <div className="text-xl md:text-2xl font-bold text-[#E9AD2C]">NBFC-ICC</div>
              <div className="text-xs md:text-sm text-slate-600">RBI Registered</div>
            </div>
          </div>
        </div>
        
        <div className="bg-slate-50 p-4 md:p-8 rounded-xl border border-[#E9AD2C]/10">
          <h3 className="text-lg md:text-xl font-semibold text-slate-900 mb-4 md:mb-6">Key Milestones</h3>
          <ul className="space-y-2 md:space-y-3">
            <li className="flex items-center text-sm md:text-base text-slate-600">
              <div className="w-2 h-2 bg-[#E9AD2C] rounded-full mr-3"></div>
              Steady growth in Assets Under Management (AUM)
            </li>
            <li className="flex items-center text-slate-600">
              <div className="w-2 h-2 bg-[#E9AD2C] rounded-full mr-3"></div>
              Successful completion of multiple NCD series since 2018
            </li>
            <li className="flex items-center text-slate-600">
              <div className="w-2 h-2 bg-[#E9AD2C] rounded-full mr-3"></div>
              Long-standing partnerships with leading banks and NBFCs
            </li>
            <li className="flex items-center text-slate-600">
              <div className="w-2 h-2 bg-[#E9AD2C] rounded-full mr-3"></div>
              Expansion into secured business and personal lending segments
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
