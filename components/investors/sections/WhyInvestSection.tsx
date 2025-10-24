"use client";

import React from "react";
import { DocumentIcon, ShieldCheckIcon, ArrowTrendingUpIcon, BuildingOfficeIcon, UserGroupIcon, CalendarIcon } from "@heroicons/react/24/outline";
import { whyInvestFeatures } from "../data";

const iconMap = {
  ArrowTrendingUp: ArrowTrendingUpIcon,
  Calendar: CalendarIcon,
  ShieldCheck: ShieldCheckIcon,
  BuildingOffice: BuildingOfficeIcon,
  UserGroup: UserGroupIcon,
  Document: DocumentIcon,
};

export default function WhyInvestSection() {
  return (
    <section className="mb-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Why Invest with Dhanam</h2>
        <div className="w-24 h-1 bg-[#E9AD2C] mx-auto mb-6"></div>
      </div>
      
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 px-4">
        {whyInvestFeatures.map((feature, index) => {
          const IconComponent = iconMap[feature.icon as keyof typeof iconMap];
          
          return (
            <div key={index} className="text-center p-4 md:p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:border-[#E9AD2C]/30 border border-transparent">
              <div className="w-16 h-16 bg-[#E9AD2C]/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-[#E9AD2C]/20">
                <IconComponent className="w-8 h-8 text-[#E9AD2C]" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-sm md:text-base text-slate-600">{feature.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
