interface CorePrinciplesProps {
  readonly language: string;
}

export default function CorePrinciples({ language }: CorePrinciplesProps) {
  const principles = language === 'english' ? [
    {
      id: 'integrity',
      icon: '🤝',
      title: 'Integrity',
      description: 'We conduct our business with honesty, transparency, and ethical behavior in all dealings with clients, colleagues, and stakeholders.'
    },
    {
      id: 'excellence',
      icon: '⭐',
      title: 'Professional Excellence',
      description: 'We maintain the highest standards of professional competence and strive for excellence in all our financial services.'
    },
    {
      id: 'focus',
      icon: '🎯',
      title: 'Client Focus',
      description: 'We prioritize our clients\' interests and provide services that meet their financial needs while ensuring fair and transparent dealings.'
    },
    {
      id: 'compliance',
      icon: '⚖️',
      title: 'Regulatory Compliance',
      description: 'We strictly adhere to all applicable laws, regulations, and industry standards governing non-banking financial companies.'
    }
  ] : [
    {
      id: 'integrity',
      icon: '🤝',
      title: 'ஒருமைப்பாடு',
      description: 'வாடிக்கையாளர்கள், சக ஊழியர்கள் மற்றும் பங்குதாரர்களுடனான அனைத்து வணிக நடவடிக்கைகளிலும் நாங்கள் நேர்மை, வெளிப்படைத்தன்மை மற்றும் நெறிமுறை நடத்தையுடன் செயல்படுகிறோம்.'
    },
    {
      id: 'excellence',
      icon: '⭐',
      title: 'தொழில்முறை சிறப்பு',
      description: 'நாங்கள் தொழில்முறை திறமையின் உயர்ந்த தரங்களை பராமரிக்கிறோம் மற்றும் எங்கள் அனைத்து நிதி சேவைகளிலும் சிறப்பிற்காக பாடுபடுகிறோம்.'
    },
    {
      id: 'focus',
      icon: '🎯',
      title: 'வாடிக்கையாளர் கவனம்',
      description: 'நாங்கள் எங்கள் வாடிக்கையாளர்களின் நலன்களுக்கு முன்னுரிமை அளிக்கிறோம் மற்றும் நியாயமான மற்றும் வெளிப்படையான வணிக நடவடிக்கைகளை உறுதி செய்யும் அதே வேளையில் அவர்களின் நிதி தேவைகளை பூர்த்தி செய்யும் சேவைகளை வழங்குகிறோம்.'
    },
    {
      id: 'compliance',
      icon: '⚖️',
      title: 'ஒழுங்குமுறை இணக்கம்',
      description: 'வங்கி அல்லாத நிதி நிறுவனங்களை நிர்வகிக்கும் அனைத்து பொருந்தக்கூடிய சட்டங்கள், விதிமுறைகள் மற்றும் தொழில்துறை தரநிலைகளை நாங்கள் கண்டிப்பாக கடைபிடிக்கிறோம்.'
    }
  ];

  return (
    <div className="bg-white rounded-3xl p-8 shadow-xl border border-[#E9AD2C]/20">
      <h2 className="text-3xl font-bold text-[#0A1C36] mb-8">
        {language === 'english' ? 'Core Principles' : 'முக்கிய கொள்கைகள்'}
      </h2>
      <div className="grid md:grid-cols-2 gap-8">
        {principles.map((principle) => (
          <div key={principle.id} className="p-6 bg-gradient-to-br from-[#F8F6F4] to-[#E9AD2C]/5 rounded-2xl border border-[#E9AD2C]/20">
            <div className="text-3xl mb-4">{principle.icon}</div>
            <h3 className="text-xl font-semibold text-[#0A1C36] mb-3">{principle.title}</h3>
            <p className="text-[#0A1C36]/80 leading-relaxed">
              {principle.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}