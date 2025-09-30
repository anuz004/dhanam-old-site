"use client";

interface FairPracticeCodeProps {
  readonly language: string;
}

export default function FairPracticeCode({ language }: FairPracticeCodeProps) {
  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold text-[#0A1C36] mb-6 flex items-center">
          <div className="w-8 h-8 bg-gradient-to-br from-[#D85622] to-[#E9AD2C] rounded-lg flex items-center justify-center mr-3">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16l3-1m-3 1l-3-1" />
            </svg>
          </div>
          {language === 'english' ? 'Fair Practice Code - Tamil' : 'நியாயமான நடைமுறை கொள்கை'}
        </h2>

        <div className="prose prose-lg max-w-none text-[#0A1C36]/80 space-y-6">
          <p className="text-lg leading-relaxed">
            {language === 'english' 
              ? 'Our Fair Practice Code ensures transparent, fair, and ethical treatment of all our customers throughout their relationship with us.'
              : 'எங்கள் நியாயமான நடைமுறை கொள்கை எங்களுடன் உள்ள அனைத்து வாடிக்கையாளர்களுக்கும் வெளிப்படையான, நியாயமான மற்றும் நெறிமுறை சிகிச்சையை உறுதி செய்கிறது.'
            }
          </p>

          <div className="bg-gradient-to-r from-[#F8F6F4] to-[#E9AD2C]/10 p-6 rounded-xl border-l-4 border-[#D85622]">
            <h3 className="text-xl font-semibold text-[#0A1C36] mb-4">
              {language === 'english' ? 'Core Principles' : 'முக்கிய கொள்கைகள்'}
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#D85622] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-[#0A1C36]/70">
                    {language === 'english' ? 'Transparent pricing and terms' : 'வெளிப்படையான விலை மற்றும் நிபந்தனைகள்'}
                  </span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#D85622] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-[#0A1C36]/70">
                    {language === 'english' ? 'Non-discriminatory practices' : 'பாரபட்சமற்ற நடைமுறைகள்'}
                  </span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#D85622] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-[#0A1C36]/70">
                    {language === 'english' ? 'Timely service delivery' : 'சரியான நேரத்தில் சேவை வழங்கல்'}
                  </span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#D85622] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-[#0A1C36]/70">
                    {language === 'english' ? 'Customer data protection' : 'வாடிக்கையாளர் தரவு பாதுகாப்பு'}
                  </span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#D85622] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-[#0A1C36]/70">
                    {language === 'english' ? 'Appropriate debt collection' : 'பொருத்தமான கடன் வசூல்'}
                  </span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#D85622] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-[#0A1C36]/70">
                    {language === 'english' ? 'Clear communication' : 'தெளிவான தொடர்பு'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-[#0A1C36] mb-3 flex items-center">
              <svg className="w-5 h-5 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {language === 'english' ? 'Customer Rights' : 'வாடிக்கையாளர் உரிமைகள்'}
            </h3>
            <p className="text-sm text-[#0A1C36]/70">
              {language === 'english' 
                ? 'All customers have the right to fair treatment, transparent pricing, and prompt grievance redressal as per RBI guidelines.'
                : 'RBI வழிகாட்டுதல்களின் படி அனைத்து வாடிக்கையாளர்களுக்கும் நியாயமான சிகிச்சை, வெளிப்படையான விலை நிர்ணயம் மற்றும் உடனடி குறைதீர்த்தல் உரிமை உண்டு.'
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}