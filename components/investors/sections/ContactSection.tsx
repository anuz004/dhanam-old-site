"use client";

import React from "react";
import { handleContactClick } from "../utils";

export default function ContactSection() {
  return (
    <section className="mb-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Investor Relations & Support</h2>
        <div className="w-24 h-1 bg-[#E9AD2C] mx-auto mb-6"></div>
      </div>
      
      <div className="bg-gradient-to-br from-[#E9AD2C]/5 to-white rounded-xl p-4 md:p-8 text-center border border-[#E9AD2C]/10 mx-4">
        <p className="text-base md:text-lg text-slate-600 mb-4 md:mb-6">
          For queries related to NCD investments or payouts:
        </p>
        <div className="space-y-4">
          <div className="text-lg md:text-xl font-semibold text-slate-900">Pramoth</div>
          <div className="space-y-2">
            <a
              href="tel:+919994403255"
              className="block text-[#E9AD2C] hover:text-[#D99D1C] font-medium transition-colors duration-200"
              onClick={handleContactClick}
            >
              +91 99944 03255
            </a>
            <a
              href="mailto:ncd@dhanam.finance"
              className="block text-[#E9AD2C] hover:text-[#D99D1C] font-medium transition-colors duration-200"
              onClick={handleContactClick}
            >
              ncd@dhanam.finance
            </a>
          </div>
          <div className="text-slate-600 mt-4">
            Dhanam Investment And Finance Pvt Ltd
          </div>
        </div>
      </div>
    </section>
  );
}
