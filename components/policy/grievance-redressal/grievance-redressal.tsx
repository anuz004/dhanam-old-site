"use client";

interface GrievanceRedressalProps {
  readonly language: string;
}

const contactSteps = [
  {
    number: 1,
    english: 'Direct Contact',
    tamil: 'நேரடி தொடர்பு',
    description: {
      english: 'Contact your relationship manager or visit our nearest branch office.',
      tamil: 'உங்கள் உறவு மேலாளரை தொடர்பு கொள்ளுங்கள் அல்லது எங்கள் அருகிலுள்ள கிளை அலுவலகத்தை பார்வையிடுங்கள்.'
    }
  },
  {
    number: 2,
    english: 'Email Complaint',
    tamil: 'மின்னஞ்சல் புகார்',
    description: {
      english: 'Send your complaint to: grievances@dhanamfinance.com',
      tamil: 'உங்கள் புகாரை அனுப்புங்கள்: grievances@dhanamfinance.com'
    }
  },
  {
    number: 3,
    english: 'Written Complaint',
    tamil: 'எழுத்து மூலம் புகார்',
    description: {
      english: 'Submit a written complaint at our registered office or any branch.',
      tamil: 'எங்கள் பதிவு செய்யப்பட்ட அலுவலகத்தில் அல்லது எந்தவொரு கிளையிலும் எழுத்து மூலம் புகார் அளிக்கவும்.'
    }
  }
];

const timelineItems = [
  { english: 'Acknowledgment: Within 24 hours', tamil: 'ஒப்புதல்: 24 மணி நேரத்திற்குள்' },
  { english: 'Resolution: Within 7 working days', tamil: 'தீர்வு: 7 வேலை நாட்களுக்குள்' },
  { english: 'Complex cases: Within 30 days', tamil: 'சிக்கலான வழக்குகள்: 30 நாட்களுக்குள்' }
];

const contactInfo = [
  { english: 'Phone: +91 12345 67890', tamil: 'தொலைபேசி: +91 12345 67890' },
  { english: 'Email: grievances@dhanamfinance.com', tamil: 'மின்னஞ்சல்: grievances@dhanamfinance.com' },
  { english: 'Hours: Mon-Fri 9AM-6PM', tamil: 'நேரம்: திங்கள்-வெள்ளி 9AM-6PM' }
];

export default function GrievanceRedressal({ language }: GrievanceRedressalProps) {
  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold text-[#0A1C36] mb-6 flex items-center">
          <div className="w-8 h-8 bg-gradient-to-br from-[#D85622] to-[#E9AD2C] rounded-lg flex items-center justify-center mr-3">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
          </div>
          {language === 'english' ? 'Grievance Redressal Mechanism' : 'குறைதீர்த்தல் வழிமுறை'}
        </h2>

        <div className="prose prose-lg max-w-none text-[#0A1C36]/80 space-y-6">
          <p className="text-lg leading-relaxed">
            {language === 'english' 
              ? 'At Dhanam Investment and Finance Pvt. Ltd., we are committed to providing excellent customer service and addressing any concerns or grievances promptly and fairly.'
              : 'தனம் முதலீடு மற்றும் நிதி நிறுவனத்தில், நாங்கள் சிறந்த வாடிக்கையாளர் சேவையை வழங்குவதற்கும் எந்தவொரு கவலைகள் அல்லது குறைகளையும் உடனடியாகவும் நியாயமாகவும் தீர்க்க உறுதிபூண்டுள்ளோம்.'
            }
          </p>

          <div className="bg-gradient-to-r from-[#F8F6F4] to-[#E9AD2C]/10 p-6 rounded-xl border-l-4 border-[#D85622]">
            <h3 className="text-xl font-semibold text-[#0A1C36] mb-4">
              {language === 'english' ? 'How to Lodge a Complaint' : 'புகார் எப்படி பதிவு செய்வது'}
            </h3>
            
            <div className="space-y-4">
              {contactSteps.map((step) => (
                <div key={step.number} className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-[#D85622] text-white rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold">{step.number}</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#0A1C36] mb-1">
                      {language === 'english' ? step.english : step.tamil}
                    </h4>
                    <p className="text-sm text-[#0A1C36]/70">
                      {language === 'english' ? step.description.english : step.description.tamil}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <h3 className="text-lg font-semibold text-[#0A1C36] mb-4 flex items-center">
                <svg className="w-5 h-5 text-[#D85622] mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {language === 'english' ? 'Response Timeline' : 'பதில் கால அட்டவணை'}
              </h3>
              <ul className="space-y-2 text-sm text-[#0A1C36]/70">
                {timelineItems.map((item) => (
                  <li key={item.english} className="flex items-center">
                    <span className="w-2 h-2 bg-[#E9AD2C] rounded-full mr-3 flex-shrink-0"></span>
                    {language === 'english' ? item.english : item.tamil}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <h3 className="text-lg font-semibold text-[#0A1C36] mb-4 flex items-center">
                <svg className="w-5 h-5 text-[#D85622] mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {language === 'english' ? 'Contact Information' : 'தொடர்பு தகவல்'}
              </h3>
              <ul className="space-y-2 text-sm text-[#0A1C36]/70">
                {contactInfo.map((info) => (
                  <li key={info.english} className="flex items-center">
                    <span className="w-2 h-2 bg-[#E9AD2C] rounded-full mr-3 flex-shrink-0"></span>
                    {language === 'english' ? info.english : info.tamil}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}