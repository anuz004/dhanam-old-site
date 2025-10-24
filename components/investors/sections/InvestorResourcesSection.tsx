"use client";

import React from "react";
import { DocumentIcon } from "@heroicons/react/24/outline";
import { investorResources } from "../data";
import { handleDownloadDocument } from "../utils";

export default function InvestorResourcesSection() {
  return (
    <section className="mb-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Investor Resources</h2>
        <div className="w-24 h-1 bg-[#E9AD2C] mx-auto mb-6"></div>
      </div>
      
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 px-4">
        {investorResources.map((resource, index) => (
          <div key={index} className="bg-white p-4 md:p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 text-center border border-[#E9AD2C]/10 hover:border-[#E9AD2C]/30">
            <div className="w-16 h-16 bg-[#E9AD2C]/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-[#E9AD2C]/20">
              <DocumentIcon className="w-8 h-8 text-[#E9AD2C]" />
            </div>
            <h3 className="text-sm md:text-base font-semibold text-slate-900 mb-2">{resource.title}</h3>
            <p className="text-xs md:text-sm text-slate-600 mb-4">{resource.description}</p>
            <button
              className="text-[#E9AD2C] hover:text-[#D99D1C] font-medium text-sm transition-colors duration-200"
              // onClick={() => handleDownloadDocument(resource.type)}
            >
              Download PDF →
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
