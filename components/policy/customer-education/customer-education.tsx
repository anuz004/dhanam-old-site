"use client";

interface CustomerEducationProps {
  readonly language: string;
}

export default function CustomerEducation({ language }: CustomerEducationProps) {
  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold text-[#0A1C36] mb-6 flex items-center">
          <div className="w-8 h-8 bg-gradient-to-br from-[#D85622] to-[#E9AD2C] rounded-lg flex items-center justify-center mr-3">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          {language === 'english' ? 'Customer Education Literature' : 'வாடிக்கையாளர் கல்வி இலக்கியம்'}
        </h2>

        <div className="prose prose-lg max-w-none text-[#0A1C36]/80 space-y-6">
          <p className="text-lg leading-relaxed">
            {language === 'english' 
              ? 'We believe in empowering our customers with knowledge about financial products and services to help them make informed decisions.'
              : 'நிதி தயாரிப்புகள் மற்றும் சேவைகள் பற்றிய அறிவுடன் எங்கள் வாடிக்கையாளர்களை வலுப்படுத்துவதில் நாங்கள் நம்புகிறோம், இது அவர்களுக்கு தகவலறிந்த முடிவுகளை எடுக்க உதவுகிறது.'
            }
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-r from-[#F8F6F4] to-[#E9AD2C]/10 p-6 rounded-xl border-l-4 border-[#D85622]">
              <h3 className="text-xl font-semibold text-[#0A1C36] mb-4">
                {language === 'english' ? 'Educational Resources' : 'கல்வி வளங்கள்'}
              </h3>
              
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#D85622] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-[#0A1C36]/70">
                    {language === 'english' ? 'Loan application guides' : 'கடன் விண்ணப்ப வழிகாட்டுதல்கள்'}
                  </span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#D85622] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-[#0A1C36]/70">
                    {language === 'english' ? 'Financial planning tips' : 'நிதி திட்டமிடல் குறிப்புகள்'}
                  </span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#D85622] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-[#0A1C36]/70">
                    {language === 'english' ? 'Investment basics' : 'முதலீட்டு அடிப்படைகள்'}
                  </span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#D85622] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-[#0A1C36]/70">
                    {language === 'english' ? 'Risk management' : 'ஆபத்து மேலாண்மை'}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <h3 className="text-xl font-semibold text-[#0A1C36] mb-4">
                {language === 'english' ? 'Available Formats' : 'கிடைக்கும் வடிவங்கள்'}
              </h3>
              
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#E9AD2C] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-[#0A1C36]/70">
                    {language === 'english' ? 'Printed brochures' : 'அச்சிடப்பட்ட துண்டுப்பிரசுரங்கள்'}
                  </span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#E9AD2C] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-[#0A1C36]/70">
                    {language === 'english' ? 'Digital downloads' : 'டிஜிட்டல் பதிவிறக்கங்கள்'}
                  </span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#E9AD2C] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-[#0A1C36]/70">
                    {language === 'english' ? 'Video tutorials' : 'வீடியோ பயிற்சி'}
                  </span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#E9AD2C] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-[#0A1C36]/70">
                    {language === 'english' ? 'Interactive workshops' : 'ஊடாடும் பயிற்சி'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-[#0A1C36] mb-3 flex items-center">
              <svg className="w-5 h-5 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {language === 'english' ? 'How to Access' : 'எப்படி அணுகுவது'}
            </h3>
            <p className="text-sm text-[#0A1C36]/70 mb-3">
              {language === 'english' 
                ? 'Educational materials are available at all our branches and can be downloaded from our website:'
                : 'கல்வி பொருட்கள் எங்கள் அனைத்து கிளைகளிலும் கிடைக்கின்றன மற்றும் எங்கள் வலைத்தளத்திலிருந்து பதிவிறக்கம் செய்யலாம்:'
              }
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                www.dhanamfinance.com/education
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                {language === 'english' ? 'Free Download' : 'இலவச பதிவிறக்கம்'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}