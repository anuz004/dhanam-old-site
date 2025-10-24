"use client";

import React from "react";

export default function StrategicOutlookSection() {
  return (
    <section className="mb-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Dhanam's Vision for Growth</h2>
        <div className="w-24 h-1 bg-[#E9AD2C] mx-auto mb-6"></div>
      </div>
      
      <div className="bg-gradient-to-br from-[#E9AD2C]/5 to-slate-50 rounded-xl p-8 border border-[#E9AD2C]/10">
        <p className="text-lg text-slate-600 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
          By 2028, Dhanam aims to expand its presence across the country with 200 branches and continued 
          emphasis on secured lending and customer-centric products.
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center p-4 bg-white rounded-lg shadow-sm border border-[#E9AD2C]/10 hover:border-[#E9AD2C]/30 transition-colors duration-200">
            <div className="text-2xl font-bold text-[#E9AD2C] mb-2">Scaling AUM</div>
            <p className="text-sm text-slate-600">with diversified loan products</p>
          </div>
          <div className="text-center p-4 bg-white rounded-lg shadow-sm border border-[#E9AD2C]/10 hover:border-[#E9AD2C]/30 transition-colors duration-200">
            <div className="text-2xl font-bold text-[#E9AD2C] mb-2">Technology</div>
            <p className="text-sm text-slate-600">driven underwriting and analytics</p>
          </div>
          <div className="text-center p-4 bg-white rounded-lg shadow-sm border border-[#E9AD2C]/10 hover:border-[#E9AD2C]/30 transition-colors duration-200">
            <div className="text-2xl font-bold text-[#E9AD2C] mb-2">Investor</div>
            <p className="text-sm text-slate-600">ecosystem through structured debentures</p>
          </div>
          <div className="text-center p-4 bg-white rounded-lg shadow-sm border border-[#E9AD2C]/10 hover:border-[#E9AD2C]/30 transition-colors duration-200">
            <div className="text-2xl font-bold text-[#E9AD2C] mb-2">Governance</div>
            <p className="text-sm text-slate-600">transparency in reporting</p>
          </div>
        </div>
      </div>
    </section>
  );
}
