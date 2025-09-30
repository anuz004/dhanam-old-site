interface PolicyStatementProps {
  readonly language: string;
}

export default function PolicyStatement({ language }: PolicyStatementProps) {
  return (
    <div className="bg-gradient-to-r from-[#D85622]/10 to-[#E9AD2C]/10 rounded-3xl p-8 border border-[#D85622]/20">
      <div className="flex items-start mb-6">
        <div className="flex-shrink-0 w-12 h-12 bg-[#D85622] rounded-xl flex items-center justify-center mr-4">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.031 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        </div>
        <div>
          <h2 className="text-3xl font-bold text-[#0A1C36] mb-4">
            {language === 'english' ? 'Introduction' : 'முன்னுரை'}
          </h2>
          <p className="text-lg text-[#0A1C36]/80 leading-relaxed mb-4">
            {language === 'english'
              ? 'Dhanam Finance (hereinafter referred to as "the Company") aims to promote financial inclusion and women empowerment by extending unsecured microcredit Loans to clients. The Company is a NBFC-MFI registered with the Reserve Bank of India (RBI) and is compliant with Master Direction- RBI (Regulatory Framework for Microfinance Loans) Directions, 2022 vide RBI/DOR/2021-22/89 dt 14.03.2022 (Harmonized Regulations) and Sa-dhan directives. Dhanam Finance நிறுவனத்தின் நடத்தை விதிகளை அமைத்துள்ளது.'
              : 'தனம் நிதி (இனிமேல் "நிறுவனம்" என குறிப்பிடப்படுகிறது) பாதுகாப்பற்ற மைக்ரோ கிரெடிட் கடன்களை வழங்குவதன் மூலம் நிதி உட்புகுத்தல் மற்றும் பெண்கள் அதிகாரமளிப்பை ஊக்குவிக்கிறது. நிறுவனம் இந்திய ரிசர்வ் வங்கியில் (RBI) பதிவு செய்யப்பட்ட NBFC-MFI ஆகும் மற்றும் RBI (மைக்ரோஃபைனான்ஸ் கடன்களுக்கு ஒழுங்குமுறை கட்டமைப்பு) இயக்குநரின் முதன்மை வழிகாட்டுதல்களுக்கு, Sa-dhan உத்தரவுகளுக்கு இணங்க உள்ளது. தனம் நிதி நிறுவனத்தின் நடத்தை விதிகளை அமைத்துள்ளது.'
            }
          </p>
          <h2 className="text-3xl font-bold text-[#0A1C36] mb-4">
            {language === 'english' ? 'Objectives' : 'குறிக்கோள்கள்'}
          </h2>
          <p className="text-lg text-[#0A1C36]/80 leading-relaxed">
            {language === 'english'
              ? 'This document defines the elements of the Code of Conduct (CoC) to promote and advance responsible lending practices by Dhanam Finance. Building on key regulatory customer-protection measures as described in RBI Master Directions for NBFC-MFIs, RBI Fair Practice Code for Regulated Entities, Industry Code of Conduct by MFIN and RBI Charter of Customer\'s Rights in the context of the micro-credit sector, CoC includes most critical elements which the Board of the company has adapted to implement while delivering micro-credit loans.'
              : 'இந்த ஆவணம், தனம் நிதி நிறுவனத்தின் பொறுப்பான கடன் வழங்கல் நடைமுறைகளை மேம்படுத்தும் வகையில் நடத்தை விதிகளின் (CoC) கூறுகளை வரையறுக்கிறது. NBFC-MFI களுக்கான RBI முதன்மை வழிகாட்டுதல்கள், ஒழுங்குபடுத்தப்பட்ட நிறுவனங்களுக்கான RBI நியாயமான நடைமுறை விதிகள், MFIN தொழில் நடத்தை விதிகள் மற்றும் மைக்ரோ கிரெடிட் துறையில் வாடிக்கையாளர் உரிமைகளுக்கான RBI அறிக்கையின் முக்கிய வாடிக்கையாளர் பாதுகாப்பு நடவடிக்கைகளை அடிப்படையாகக் கொண்டு, CoC-வில் நிறுவனம் செயல்படுத்தும் மிக முக்கியமான கூறுகள் அடங்கும்.'
            }
          </p>
        </div>
      </div>
    </div>
  );
}