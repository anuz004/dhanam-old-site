"use client";

import React from "react";
import { ncdDetails } from "../data";
import { handleApplyNow, handleDownloadDocument } from "../utils";

export default function NCDDetailsSection() {
  const tableData = [
    { parameter: "Interest Rate", details: ncdDetails.interestRate },
    { parameter: "Tenure", details: ncdDetails.tenure },
    { parameter: "Minimum Investment", details: ncdDetails.minimumInvestment },
    { parameter: "Interest Payout", details: ncdDetails.interestPayout },
    { parameter: "Issue Type", details: ncdDetails.issueType },
    { parameter: "Redemption", details: ncdDetails.redemption },
    { parameter: "Trustees", details: ncdDetails.trustees },
    { parameter: "Security", details: ncdDetails.security },
    { parameter: "Investor Category", details: ncdDetails.investorCategory },
  ];

  return (
    <section className="mb-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">NCD Investment Details</h2>
        <div className="w-24 h-1 bg-[#E9AD2C] mx-auto mb-6"></div>
      </div>
      
      <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-[#E9AD2C]/10">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#E9AD2C]/5 border-b border-[#E9AD2C]/20">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Parameter</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {tableData.map((row, index) => (
                <tr key={index} className="hover:bg-[#E9AD2C]/2 transition-colors duration-150">
                  <td className="px-6 py-4 text-sm font-medium text-slate-900">{row.parameter}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{row.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="px-6 py-6 bg-[#E9AD2C]/5 flex flex-col sm:flex-row gap-4 justify-center border-t border-[#E9AD2C]/10">
          <button
            className="bg-[#E9AD2C] hover:bg-[#D99D1C] text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
            // onClick={handleApplyNow}
          >
            Apply Now
          </button>
          <button
            className="border-2 border-[#E9AD2C] text-[#E9AD2C] hover:bg-[#E9AD2C]/5 font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
            // onClick={() => handleDownloadDocument('application_form')}
          >
            Download Application Form
          </button>
        </div>
      </div>
    </section>
  );
}
