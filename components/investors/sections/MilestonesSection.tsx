"use client";

import React from "react";
import { milestones } from "../data";

export default function MilestonesSection() {
  return (
    <section className="mb-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-slate-900 mb-2">Our Journey & Milestones</h2>
        <p className="text-slate-600 mb-4">WOW, !!! WHAT A JOURNEY SO FAR...!!!</p>
        <div className="w-24 h-1 bg-[#E9AD2C] mx-auto"></div>
      </div>
      
      <div className="relative py-8">
        {/* Central timeline line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-[#E9AD2C] via-[#E9AD2C]/50 to-[#E9AD2C]"></div>
        
        <div className="space-y-12">
          {milestones.map((milestone, index) => (
            <div 
              key={milestone.year} 
              className="relative flex items-center"
            >
              {/* Timeline dot - centered */}
              <div className="absolute left-1/2 transform -translate-x-1/2 z-27">
                <div className={`w-10 h-10 rounded-full border-4 border-white shadow-lg flex items-center justify-center ${
                  milestone.status === 'completed' ? 'bg-[#E9AD2C]' : 'bg-orange-500'
                }`}>
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
              </div>

              {/* Content card - left side (even indices) */}
              {index % 2 === 0 && (
                <div className="w-full flex justify-end pr-4">
                  <div className="w-5/12">
                    <div className="bg-white p-6 rounded-lg shadow-lg border border-[#E9AD2C]/10 hover:shadow-xl hover:border-[#E9AD2C]/30 transition-all duration-300 group text-right">
                      <h3 className="text-lg font-semibold text-slate-900 mb-2 group-hover:text-[#E9AD2C] transition-colors duration-200">
                        {milestone.milestone}
                      </h3>
                      {/* {milestone.description && (
                        <p className="text-sm text-slate-600 mb-4">{milestone.description}</p>
                      )} */}
                      <div className="text-xs text-slate-500">{milestone.year}</div>
                      {/* <div className="flex flex-col items-end gap-1">
                        <div className={`text-sm font-semibold ${milestone.status === 'completed' ? 'text-[#E9AD2C]' : 'text-orange-600'}`}>
                          {milestone.month}
                        </div>
                        <div className="text-2xl font-bold text-slate-900">{milestone.day}</div>
                      </div> */}
                    </div>
                  </div>
                </div>
              )}

              {/* Content card - right side (odd indices) */}
              {index % 2 === 1 && (
                <div className="w-full flex justify-start pl-4">
                  <div className="w-5/12">
                    <div className="bg-white p-6 rounded-lg shadow-lg border border-[#E9AD2C]/10 hover:shadow-xl hover:border-[#E9AD2C]/30 transition-all duration-300 group">
                      <h3 className="text-lg font-semibold text-slate-900 mb-2 group-hover:text-[#E9AD2C] transition-colors duration-200">
                        {milestone.milestone}
                      </h3>
                      {/* {milestone.description && (
                        <p className="text-sm text-slate-600 mb-4">{milestone.description}</p>
                      )} */}
                      <div className="text-xs text-slate-500">{milestone.year}</div>
                      {/* <div className="flex flex-col items-start gap-1">
                        <div className={`text-sm font-semibold ${milestone.status === 'completed' ? 'text-[#E9AD2C]' : 'text-orange-600'}`}>
                          {milestone.month}
                        </div>
                        <div className="text-2xl font-bold text-slate-900">{milestone.day}</div>
                      </div> */}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
