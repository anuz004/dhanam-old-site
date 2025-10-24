"use client";

import React from "react";
import { companyHighlights } from "../data";
import { handleApplyNow, handleDownloadDocument } from "../utils";

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-white via-slate-50 to-white pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#E9AD2C]/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#E9AD2C]/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-[#E9AD2C]/10 border border-[#E9AD2C]/20 mb-6">
            <span className="text-[#E9AD2C] text-sm font-semibold">RBI Registered NBFC – ICC</span>
          </div>
          
          <h1
            className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,var(--color-deep-navy-blue),var(--color-rich-gold),var(--color-primary-text),var(--color-muted-slate-blue),var(--color-deep-navy-blue))] bg-[length:200%_auto] bg-clip-text font-nacelle text-2xl font-semibold text-transparent sm:text-3xl md:text-4xl lg:text-5xl mb-4 sm:mb-6"
            data-aos="fade-up"
            data-aos-delay={200}
          >
            Invest in Dhanam's NCDs
            <span className="block text-[#E9AD2C]">Secure, Stable, and Rewarding</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-3xl mx-auto mb-6 sm:mb-8 px-4">
            Earn attractive fixed returns with monthly interest payouts from an RBI-registered NBFC you can trust.
          </p>
          
          {/* Highlights Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 mb-8 sm:mb-12 max-w-4xl mx-auto px-4">
            {companyHighlights.map((highlight, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl font-bold text-[#E9AD2C]">{highlight.value}</div>
                <div className="text-sm text-slate-600">{highlight.label}</div>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
            <button
              className="bg-[#E9AD2C] hover:bg-[#D89B1F] text-white font-semibold py-3 sm:py-4 px-6 sm:px-8 rounded-lg transition-colors duration-200 text-sm sm:text-base"
              // onClick={handleApplyNow}
            >
              Apply Now
            </button>
            <button
              className="border border-[#E9AD2C] text-[#E9AD2C] hover:bg-[#E9AD2C]/10 font-semibold py-3 sm:py-4 px-6 sm:px-8 rounded-lg transition-colors duration-200 text-sm sm:text-base"
              // onClick={() => handleDownloadDocument('offer_document')}
            >
              Download Offer Document
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
