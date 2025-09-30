"use client";

interface LoanPricingPolicyProps {
  readonly language: string;
}

export default function LoanPricingPolicy({ language }: LoanPricingPolicyProps) {
  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold text-[#0A1C36] mb-6 flex items-center">
          <div className="w-8 h-8 bg-gradient-to-br from-[#D85622] to-[#E9AD2C] rounded-lg flex items-center justify-center mr-3">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          {language === 'english' ? 'Loan Pricing Policy' : 'கடன் விலை நிர்ணய கொள்கை'}
        </h2>

        <div className="prose prose-lg max-w-none text-[#0A1C36]/80 space-y-6">
          <p className="text-lg leading-relaxed">
            {language === 'english' 
              ? 'Our loan pricing policy ensures fair, transparent, and competitive pricing for all our financial products and services.'
              : 'எங்கள் கடன் விலை நிர்ணய கொள்கை எங்கள் அனைத்து நிதி தயாரிப்புகள் மற்றும் சேவைகளுக்கு நியாயமான, வெளிப்படையான மற்றும் போட்டித்தன்மையான விலை நிர்ணயத்தை உறுதி செய்கிறது.'
            }
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-r from-[#F8F6F4] to-[#E9AD2C]/10 p-6 rounded-xl border-l-4 border-[#D85622]">
              <h3 className="text-xl font-semibold text-[#0A1C36] mb-4">
                {language === 'english' ? 'Pricing Factors' : 'விலை நிர்ணய காரணிகள்'}
              </h3>
              
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#D85622] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-[#0A1C36]/70">
                    {language === 'english' ? 'Credit risk assessment' : 'கடன் ஆபத்து மதிப்பீடு'}
                  </span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#D85622] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-[#0A1C36]/70">
                    {language === 'english' ? 'Market conditions' : 'சந்தை நிலைமைகள்'}
                  </span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#D85622] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-[#0A1C36]/70">
                    {language === 'english' ? 'Loan amount and tenure' : 'கடன் தொகை மற்றும் காலம்'}
                  </span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#D85622] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-[#0A1C36]/70">
                    {language === 'english' ? 'Customer relationship' : 'வாடிக்கையாளர் உறவு'}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <h3 className="text-xl font-semibold text-[#0A1C36] mb-4">
                {language === 'english' ? 'Interest Rate Components' : 'வட்டி விகித கூறுகள்'}
              </h3>
              
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#E9AD2C] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-[#0A1C36]/70">
                    {language === 'english' ? 'Base rate' : 'அடிப்படை விகிதம்'}
                  </span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#E9AD2C] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-[#0A1C36]/70">
                    {language === 'english' ? 'Risk premium' : 'ஆபத்து பிரீமியம்'}
                  </span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#E9AD2C] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-[#0A1C36]/70">
                    {language === 'english' ? 'Processing charges' : 'செயலாக்க கட்டணம்'}
                  </span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#E9AD2C] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-[#0A1C36]/70">
                    {language === 'english' ? 'Administrative costs' : 'நிர்வாக செலவுகள்'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-[#0A1C36] mb-3 flex items-center">
              <svg className="w-5 h-5 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {language === 'english' ? 'Transparency Commitment' : 'வெளிப்படைத்தன்மை உறுதிமொழி'}
            </h3>
            <p className="text-sm text-[#0A1C36]/70">
              {language === 'english' 
                ? 'All interest rates, fees, and charges are clearly disclosed to customers before loan sanctioning. No hidden charges are applied.'
                : 'கடன் அனுமதிக்கும் முன் அனைத்து வட்டி விகிதங்கள், கட்டணங்கள் மற்றும் கட்டணங்கள் வாடிக்கையாளர்களுக்கு தெளிவாக வெளிப்படுத்தப்படும். மறைக்கப்பட்ட கட்டணங்கள் எதுவும் பயன்படுத்தப்படாது.'
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}