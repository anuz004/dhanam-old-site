interface CommitmentFooterProps {
  readonly language: string;
}

export default function CommitmentFooter({ language }: CommitmentFooterProps) {
  return (
    <div className="mt-16 text-center py-8 px-6 bg-gradient-to-r from-[#0A1C36] to-[#2C69E9] rounded-3xl text-white">
      <h3 className="text-2xl font-bold mb-4">
        {language === 'english' ? 'Commitment to Excellence' : 'சிறப்பிற்கான உறுதிப்பாடு'}
      </h3>
      <p className="text-lg opacity-90 max-w-4xl mx-auto">
        {language === 'english' 
          ? 'By adhering to this Code of Conduct, we ensure that Dhanam Investment and Finance Pvt. Ltd. continues to be a trusted partner in financial services, maintaining the highest standards of integrity and professionalism.'
          : 'இந்த நெறிமுறை கொள்கையை பின்பற்றுவதன் மூலம், தனம் முதலீடு மற்றும் நிதி நிறுவனம் நிதி சேவைகளில் நம்பகமான பங்காளியாக தொடர்ந்து செயல்படுவதை உறுதி செய்கிறோம்.'
        }
      </p>
      <div className="mt-6 text-sm opacity-75">
        <p>{language === 'english' ? 'Document Version: 1.0' : 'ஆவண பதிப்பு: 1.0'} | {language === 'english' ? 'Effective Date:' : 'அமல் தேதி:'} {new Date().toLocaleDateString()}</p>
        <p className="mt-2">© 2025 Dhanam Investment and Finance Pvt. Ltd. {language === 'english' ? 'All rights reserved.' : 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.'}</p>
      </div>
    </div>
  );
}