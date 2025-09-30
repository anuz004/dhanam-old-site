interface ReportingEnforcementProps {
  readonly language: string;
}

export default function ReportingEnforcement({ language }: ReportingEnforcementProps) {
  const channels = language === 'english' ? [
    { id: 'supervisor', text: 'Direct supervisor or management' },
    { id: 'hr', text: 'Human Resources Department' },
    { id: 'anonymous', text: 'Anonymous reporting system' }
  ] : [
    { id: 'supervisor', text: 'நேரடி மேற்பார்வையாளர் அல்லது நிர்வாகம்' },
    { id: 'hr', text: 'மனித வள துறை' },
    { id: 'anonymous', text: 'அநாமதேய அறிக்கையிடல் முறை' }
  ];

  return (
    <div className="bg-white rounded-3xl p-8 shadow-xl border border-[#E9AD2C]/20">
      <h2 className="text-3xl font-bold text-[#0A1C36] mb-6">
        {language === 'english' ? 'Reporting and Enforcement' : 'அறிக்கையிடல் மற்றும் அமலாக்கம்'}
      </h2>
      <p className="text-lg text-[#0A1C36]/80 leading-relaxed mb-6">
        {language === 'english' 
          ? 'Any violations of this Code of Conduct must be reported immediately. The Company maintains a zero-tolerance policy towards unethical behavior and will take appropriate disciplinary action for violations.'
          : 'இந்த நெறிமுறை கொள்கையின் எந்தவொரு மீறலும் உடனடியாக அறிவிக்கப்பட வேண்டும். நிறுவனம் நெறிமுறையற்ற நடத்தைக்கு எதிராக பூஜ்ய சகிப்புத்தன்மை கொள்கையை பராமரிக்கிறது மற்றும் மீறல்களுக்கு பொருத்தமான ஒழுக்காற்று நடவடிக்கை எடுக்கும்.'
        }
      </p>
      
      <div className="bg-gradient-to-r from-[#D85622]/10 to-[#E9AD2C]/10 rounded-2xl p-6 border border-[#D85622]/20">
        <h3 className="text-xl font-semibold text-[#0A1C36] mb-4">
          {language === 'english' ? 'Reporting Channels' : 'அறிக்கையிடல் சேனல்கள்'}
        </h3>
        <div className="space-y-3">
          {channels.map((channel) => (
            <div key={channel.id} className="flex items-center">
              <div className="w-3 h-3 bg-[#D85622] rounded-full mr-3"></div>
              <span className="text-[#0A1C36]/80">{channel.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}