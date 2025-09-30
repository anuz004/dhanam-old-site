interface ProfessionalStandardsProps {
  readonly language: string;
}

export default function ProfessionalStandards({ language }: ProfessionalStandardsProps) {
  const standards = language === 'english' ? [
    {
      id: 'conflict',
      title: 'Conflict of Interest',
      description: 'Employees must avoid situations where personal interests conflict with Company interests. All potential conflicts must be disclosed immediately to management.'
    },
    {
      id: 'confidentiality',
      title: 'Confidentiality',
      description: 'All client information, proprietary data, and business strategies must be kept strictly confidential and used only for legitimate business purposes.'
    },
    {
      id: 'dealing',
      title: 'Fair Dealing',
      description: 'All business relationships must be conducted fairly, without favoritism, and in compliance with anti-corruption laws and regulations.'
    }
  ] : [
    {
      id: 'conflict',
      title: 'வட்டி மோதல்',
      description: 'ஊழியர்கள் தனிப்பட்ட நலன்கள் நிறுவன நலன்களுடன் முரண்படும் சூழ்நிலைகளை தவிர்க்க வேண்டும். அனைத்து சாத்தியமான மோதல்களும் உடனடியாக நிர்வாகத்திற்கு தெரிவிக்கப்பட வேண்டும்.'
    },
    {
      id: 'confidentiality',
      title: 'ரகசியத்தன்மை',
      description: 'அனைத்து வாடிக்கையாளர் தகவல்கள், தனியுரிமை தரவு மற்றும் வணிக உத்திகள் கண்டிப்பாக ரகசியமாக வைக்கப்பட வேண்டும் மற்றும் சட்டபூர்வமான வணிக நோக்கங்களுக்காக மட்டுமே பயன்படுத்தப்பட வேண்டும்.'
    },
    {
      id: 'dealing',
      title: 'நியாயமான வணிகம்',
      description: 'அனைத்து வணிக உறவுகளும் நியாயமாக, பக்கபாதம் இல்லாமல், மற்றும் ஊழல் எதிர்ப்பு சட்டங்கள் மற்றும் விதிமுறைகளுக்கு இணங்க நடத்தப்பட வேண்டும்.'
    }
  ];

  return (
    <div className="bg-white rounded-3xl p-8 shadow-xl border border-[#E9AD2C]/20">
      <h2 className="text-3xl font-bold text-[#0A1C36] mb-8">
        {language === 'english' ? 'Professional Standards' : 'தொழில்முறை தரநிலைகள்'}
      </h2>
      <div className="space-y-8">
        {standards.map((standard) => (
          <div key={standard.id} className="border-l-4 border-[#D85622] pl-6 py-4">
            <h3 className="text-xl font-semibold text-[#0A1C36] mb-3">{standard.title}</h3>
            <p className="text-[#0A1C36]/80 leading-relaxed">
              {standard.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}