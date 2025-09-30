"use client";

interface HeroProps {
  readonly language: string;
  readonly toggleLanguage: () => void;
}

export default function Hero({ language, toggleLanguage }: HeroProps) {
  return (
    <div className="text-center mb-12">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#D85622] to-[#E9AD2C] rounded-2xl mb-6">
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      </div>
      
      <h1 className="text-4xl md:text-5xl font-bold text-[#0A1C36] mb-6">
        {language === 'english' ? 'Policy on Code of Conduct' : 'நெறிமுறை கொள்கை'}
      </h1>
      
      {/* Language Toggle */}
      <div className="flex items-center justify-center mb-8">
        <div className="bg-white rounded-full p-1 shadow-lg border border-[#E9AD2C]/20">
          <button
            onClick={toggleLanguage}
            className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${
              language === 'english' 
                ? 'bg-[#D85622] text-white shadow-md' 
                : 'text-[#0A1C36] hover:bg-[#F8F6F4]'
            }`}
          >
            English
          </button>
          <button
            onClick={toggleLanguage}
            className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${
              language === 'tamil' 
                ? 'bg-[#D85622] text-white shadow-md' 
                : 'text-[#0A1C36] hover:bg-[#F8F6F4]'
            }`}
          >
            தமிழ்
          </button>
        </div>
      </div>

      <p className="text-lg text-[#0A1C36]/70 max-w-4xl mx-auto">
        {language === 'english' 
          ? 'Dhanam Investment and Finance Pvt. Ltd. is committed to maintaining the highest standards of ethical conduct and professional integrity in all our business operations.'
          : 'தனம் முதலீடு மற்றும் நிதி நிறுவனம் அனைத்து வணிக நடவடிக்கைகளிலும் உயர்ந்த நெறிமுறை தரங்களை பராமரிக்க உறுதிபூண்டுள்ளது.'
        }
      </p>
    </div>
  );
}