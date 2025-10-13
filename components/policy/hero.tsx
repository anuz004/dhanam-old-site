"use client";

export default function Hero() {
  return (
    <div className="text-center mb-8 px-4 sm:px-0">
      <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-[#D85622] to-[#E9AD2C] rounded-2xl mb-4 sm:mb-6">
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      </div>
      
  <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-[#0A1C36] mb-4 sm:mb-6">
        Policy on Code of Conduct
      </h1>
      
      <p className="text-base sm:text-lg text-[#0A1C36]/70 max-w-4xl mx-auto">
        Dhanam Investment and Finance Pvt. Ltd. is committed to maintaining the highest standards of ethical conduct and professional integrity in all our business operations.
        
      </p>
    </div>
  );
}