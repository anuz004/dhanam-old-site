"use client";

import { useState } from "react";

// Define the structure for each language's content
type Language = "english" | "tamil";
interface Section {
  title: string;
  points: string[];
}
interface LangContent {
  mainTitle: string;
  sections: Section[];
  notes?: {
    title: string;
    content: string;
  };
}

// Populate the content object with the detailed text from the PDF
const content: Record<Language, LangContent> = {
  english: {
    mainTitle: "Fair Practice Code of Dhanam Investment and Finance Pvt. Ltd.",
    sections: [
      {
        title: "1. Introduction and Applicability of the Code",
        points: [
          "The Reserve Bank of India has prescribed broad guidelines on fair practices to be framed by all Non-Banking Financial Companies (NBFCs). This code should be published on the Company's website for public information.",
          "Dhanam Investment and Finance Pvt. Ltd. (Dhanam Finance) is a private limited company and a Non-Deposit Taking Non-Banking Financial Company (NBFC-ND) registered as an NBFC-MFI as per RBI guidelines.",
          "The company provides microfinance loans to poor residents of urban, semi-urban & rural areas.",
        ],
      },
      {
        title: "2. Member Enrollment & Their Processing",
        points: [
          "All communications to the borrower shall be in the vernacular language or a language the borrower understands.",
          "Enrollment forms will include all necessary information for the borrower to make an informed decision and compare terms with other NBFCs.",
          "Member Enrollment in the software must be done correctly with necessary details and clear images.",
          "Three accepted identity proofs (Aadhaar, Ration Card, PAN Card, Voter ID) must be uploaded for each member.",
          "Two contact numbers are required, and OTP verification is mandatory.",
          "The head office will conduct pre-loan and post-disbursement verification calls.",
          "Members must be married, with an age limit of 18 to 58.",
          "Proof of own house is required; otherwise, it will be treated as a rented house.",
          "Details of the nominee, guarantor, and family members' income/expenditure must be duly filled.",
          "The active bank account number and IFSC must be verified with the passbook, and a clear photo of the passbook and recent statement must be uploaded.",
        ],
      },
      {
        title: "3. Loan Appraisal and Pre-Disbursal Process",
        points: [
          "The sanction letter/loan card will contain the loan amount, terms and conditions, and the annualised rate of interest in a language the borrower understands.",
          "Pricing-related information will be disclosed in a standardised, simplified factsheet. No amount not mentioned in the factsheet will be charged.",
          "The borrower's acceptance of terms and conditions will be kept on record.",
          "Any penal charges for late repayment will be mentioned in bold on the loan card. There is no pre-payment penalty on microfinance loans.",
          "The company will not introduce any additional components to the interest rate and will comply with RBI guidelines.",
          "A copy of the standard loan agreement will be provided to all clients at the time of sanction/disbursement.",
        ],
      },
      {
        title: "4. Disbursement of Loans, Including Changes in Terms and Conditions",
        points: [
          "Borrowers will be notified of any changes in terms and conditions (disbursement schedule, interest rates, etc.) in a language they understand.",
          "Changes in interest rates and charges will be effected prospectively.",
        ],
      },
      {
        title: "5. General",
        points: [
          "Dhanam Finance will not interfere in the borrower's affairs except for purposes provided in the loan agreement.",
          "In case of a request to transfer a borrower's account, consent or objection will be conveyed within 21 days.",
          "For loan recovery, Dhanam Finance will only resort to legally available remedies and will not use undue harassment.",
          "Staff will be adequately trained to deal with customers appropriately.",
          "The Fair Practice Code (FPC) will be displayed in the vernacular language at all offices and on the website.",
          "Field staff are trained to inquire about existing debt, explain procedures, and record minutes properly.",
          "Minimum, maximum, and average interest rates will be displayed at all offices and on the website.",
          "Dhanam Finance is accountable for inappropriate behaviour by its staff or outsourced agencies and ensures timely grievance redressal.",
        ],
      },
      {
        title: "6. Grievance Redressal",
        points: [
          "A grievance redressal mechanism is established to resolve disputes.",
          "A suggestion and complaint register is available at all branches.",
          "Clients have access to higher-level staff (Branch Manager, Area Manager, etc.) to discuss grievances.",
          "Clients can call the service helpline at +91 73050 22272 or +91 73050 22272.",
          "Grievances will be addressed within 48 hours to a week.",
          "If not satisfied, clients can approach the Nodal Officer: Mr. A Gopinath, Phone: +91+91 73050 22272, Email: contact@dhanam.finance.",
          "If the complaint is not resolved within a month, the client may appeal to the Officer-in-charge of the Regional Office of DNBS of RBI in Chennai.",
        ],
      },
      {
        title: "7. Disclosures in Loan Agreement/Loan Card",
        points: [
          "Loan documents will be in a standard format, preferably in the vernacular language.",
          "The document will disclose all terms, pricing (interest, processing charge, insurance premium), and a no-penalty clause for delayed payment.",
          "It will confirm that no Security Deposit/Margin is collected and a borrower cannot be a member of more than one SHG/JLG.",
          "The loan card will clearly identify the borrower, provide a simplified factsheet on pricing, and detail the grievance redressal system.",
        ],
      },
      {
        title: "8. Collection Process and Procedures",
        points: [
          "Centre meetings will be conducted at the scheduled date and time.",
          "All collections and member attendance will be recorded.",
          "Collections are to be posted in the software immediately at the centre.",
          "Physical receipts should be pasted in the centre meeting note.",
          "Overdues and collection delays must be communicated to Branch and Area Managers.",
        ],
      },
      {
        title: "9. Non-Coercive Methods of Recovery",
        points: [
          "Recovery will be made at a designated central place. Recovery at the borrower's residence/work is only permitted if the borrower fails to appear at the central place on two or more successive occasions.",
          "Harsh methods are forbidden, including: threatening language, calling before 9:00 a.m. and after 6:00 p.m., harassing relatives, or using violence.",
        ],
      },
      {
        title: "10. Engagement of Recovery Agents",
        points: ["The company does not employ recovery agents."],
      },
      {
        title: "11. Periodic Review",
        points: [
          "The Board of Directors will periodically review compliance with the Fair Practices Code and the functioning of the Grievances Redressal Committee.",
        ],
      },
      {
        title: "12. Content on the Website",
        points: [
          "Appropriate disclosure regarding this Policy will be made on the Company website, www.kiaramfi.com, and updated whenever there is a change.",
        ],
      },
      {
        title: "13. Responsibilities for Outsourced Activities",
        points: [
          "The company shall be accountable for inappropriate behaviour by employees of the outsourced agency and shall provide timely grievance redressal.",
        ],
      },
    ],
    notes: {
      title: "Notes",
      content:
        "In compliance with the guidelines on 'Fair Practices Code', Dhanam Finance shall publish and disseminate the Fair Practices Code in English on the website of the Company, and any borrower, client or stakeholder who wishes to obtain the same in vernacular language may request the Company to provide a translation thereof.",
    },
  },
  "tamil": {
    "mainTitle": "தனம் இன்வெஸ்ட்மென்ட் அண்ட் ஃபைனான்ஸ் பிரைவேட் லிமிடெட்-ன் நியாயமான பயிற்சிக் குறியீடு",
    "sections": [
      {
        "title": "1. குறியீட்டின் அறிமுகம் மற்றும் பொருந்தக்கூடிய தன்மை",
        "points": [
          "இந்திய ரிசர்வ் வங்கி, அனைத்து வங்கி சாரா நிதி நிறுவனங்களுக்கான (NBFCs) நியாயமான நடைமுறைகள் குறித்த வழிகாட்டுதல்களை வகுத்துள்ளது. இந்தக் குறியீடு நிறுவனத்தின் இணையதளத்தில் பொதுமக்களின் தகவலுக்காக வெளியிடப்பட வேண்டும்.",
          "தனம் இன்வெஸ்ட்மென்ட் அண்ட் ஃபைனான்ஸ் பிரைவேட் லிமிடெட் (தனம் ஃபைனான்ஸ்) ஒரு தனியார் வரையறுக்கப்பட்ட நிறுவனம் மற்றும் RBI வழிகாட்டுதல்களின்படி NBFC-MFI ஆக பதிவுசெய்யப்பட்ட வைப்புத்தொகை ஏற்காத வங்கி சாரா நிதி நிறுவனம் (NBFC-ND) ஆகும்.",
          "நிறுவனம் நகர்ப்புற, பகுதி-நகர்ப்புற மற்றும் கிராமப்புற ஏழை மக்களுக்கு சிறுநிதி கடன்களை வழங்குகிறது."
        ]
      },
      {
        "title": "2. உறுப்பினர் சேர்க்கை மற்றும் செயலாக்கம்",
        "points": [
          "கடன் பெறுபவருக்கான அனைத்து தகவல்தொடர்புகளும் வட்டார மொழியில் அல்லது கடன் பெறுபவர் புரியும் மொழியில் இருக்க வேண்டும்.",
          "சேர்க்கை படிவங்களில் கடன் பெறுபவர் தகவலறிந்த முடிவெடுக்கவும், மற்ற NBFC களுடன் விதிமுறைகளை ஒப்பிடவும் தேவையான அனைத்து தகவல்களும் சேர்க்கப்படும்.",
          "மென்பொருளில் உறுப்பினர் சேர்க்கை தேவையான விவரங்கள் மற்றும் தெளிவான படங்களுடன் சரியாக செய்யப்பட வேண்டும்.",
          "ஒவ்வொரு உறுப்பினருக்கும் ஏற்றுக்கொள்ளப்பட்ட மூன்று அடையாளச் சான்றுகளில் (ஆதார், ரேஷன் கார்டு, பான் கார்டு, வாக்காளர் அடையாள அட்டை) பதிவேற்றம் செய்யப்பட வேண்டும்.",
          "இரண்டு தொடர்பு எண்கள் தேவை, மற்றும் OTP சரிபார்ப்பு கட்டாயமாகும்.",
          "தலைமை அலுவலகம் கடன் வழங்குவதற்கு முன்னும் பின்னும் சரிபார்ப்பு அழைப்புகளை மேற்கொள்ளும்.",
          "உறுப்பினர்கள் திருமணமானவராகவும், 18 முதல் 58 வயதுக்குட்பட்டவராகவும் இருக்க வேண்டும்.",
          "சொந்த வீட்டிற்கான ஆதாரம் தேவை; இல்லையெனில், அது வாடகை வீடாக கருதப்படும்.",
          "பரிந்துரைக்கப்பட்டவர், உத்தரவாதம் அளிப்பவர் மற்றும் குடும்ப உறுப்பினர்களின் வருமானம்/செலவு விவரங்கள் முறையாக நிரப்பப்பட வேண்டும்.",
          "செயலில் உள்ள வங்கிக் கணக்கு எண் மற்றும் IFSC பாஸ்புக் மூலம் சரிபார்க்கப்பட்டு, பாஸ்புக் மற்றும் சமீபத்திய அறிக்கையின் தெளிவான புகைப்படம் பதிவேற்றம் செய்யப்பட வேண்டும்."
        ]
      },
      {
        "title": "3. கடன் மதிப்பீடு மற்றும் முன் வழங்கல் செயல்முறை",
        "points": [
          "ஒப்புதல் கடிதம்/கடன் அட்டையில் கடன் தொகை, விதிமுறைகள் மற்றும் நிபந்தனைகள், மற்றும் வருடாந்திர வட்டி விகிதம் ஆகியவை கடன் பெறுபவர் புரியும் மொழியில் இடம்பெறும்.",
          "விலை தொடர்பான தகவல்கள் தரப்படுத்தப்பட்ட, எளிமைப்படுத்தப்பட்ட உண்மைத் தாளில் வெளியிடப்படும். உண்மைத் தாளில் குறிப்பிடப்படாத எந்த தொகையும் வசூலிக்கப்படாது.",
          "விதிமுறைகள் மற்றும் நிபந்தனைகளுக்கு கடன் பெறுபவரின் ஒப்புதல் பதிவில் வைக்கப்படும்.",
          "தாமதமாக திருப்பிச் செலுத்துவதற்கான அபராதக் கட்டணங்கள் கடன் அட்டையில் தடிமனான எழுத்துக்களில் குறிப்பிடப்படும். சிறுநிதிக் கடன்களுக்கு முன்கூட்டியே செலுத்தும் அபராதம் இல்லை.",
          "நிறுவனம் வட்டி விகிதத்தில் கூடுதல் கூறுகளை அறிமுகப்படுத்தாது மற்றும் RBI வழிகாட்டுதல்களுக்கு இணங்கும்.",
          "ஒப்புதல்/வழங்கல் நேரத்தில் அனைத்து வாடிக்கையாளர்களுக்கும் நிலையான கடன் ஒப்பந்தத்தின் நகல் வழங்கப்படும்."
        ]
      },
      {
        "title": "4. விதிமுறைகள் மற்றும் நிபந்தனைகளில் மாற்றங்களுக்கு உட்பட்டு கடன் வழங்குதல்",
        "points": [
          "விதிமுறைகள் மற்றும் நிபந்தனைகளில் (வழங்கல் அட்டவணை, வட்டி விகிதங்கள் போன்றவை) ஏதேனும் மாற்றங்கள் குறித்து கடன் பெறுபவர்களுக்கு அவர்கள் புரியும் மொழியில் அறிவிக்கப்படும்.",
          "வட்டி விகிதங்கள் மற்றும் கட்டணங்களில் மாற்றங்கள் வருங்கால வைப்புடன் செயல்படுத்தப்படும்."
        ]
      },
      {
        "title": "5. பொதுவானவை",
        "points": [
          "கடன் ஒப்பந்தத்தில் வழங்கப்பட்ட நோக்கங்களைத் தவிர, கடன் பெறுபவரின் விவகாரங்களில் தனம் ஃபைனான்ஸ் தலையிடாது.",
          "கடன் பெறுபவரின் கணக்கை மாற்றுவதற்கான கோரிக்கையின் பேரில், 21 நாட்களுக்குள் ஒப்புதல் அல்லது ஆட்சேபனை தெரிவிக்கப்படும்.",
          "கடன் வசூலிப்பில், தனம் ஃபைனான்ஸ் சட்டப்பூர்வமாக கிடைக்கும் தீர்வுகளை மட்டுமே பின்பற்றும் மற்றும் தேவையற்ற துன்புறுத்தல்களைப் பயன்படுத்தாது.",
          "ஊழியர்கள் வாடிக்கையாளர்களுடன் சரியான முறையில் நடந்துகொள்ள போதுமான பயிற்சி அளிக்கப்படுவார்கள்.",
          "நியாயமான நடைமுறைக் குறியீடு (FPC) அனைத்து அலுவலகங்களிலும் மற்றும் இணையதளத்திலும் வட்டார மொழியில் காட்டப்படும்.",
          "களப் பணியாளர்கள் இருக்கும் கடன் பற்றி விசாரிக்கவும், நடைமுறைகளை விளக்கவும பயிற்சி பெற்றவர்கள்.",
          "குறைந்தபட்ச, அதிகபட்ச மற்றும் சராசரி வட்டி விகிதங்கள் அனைத்து அலுவலகங்களிலும் இணையதளத்திலும் காட்டப்படும்.",
          "தனது ஊழியர்கள் அல்லது வெளிமுகமை ஊழியர்களின் முறையற்ற நடத்தைக்கு தனம் ஃபைனான்ஸ் பொறுப்பேற்கும் மற்றும் சரியான நேரத்தில் குறை தீர்க்கப்படுவதை உறுதி செய்யும்."
        ]
      },
      {
        "title": "6. குறைகளை நிவர்த்தி செய்தல்",
        "points": [
          "பிரச்சனைகளைத் தீர்க்க ஒரு குறை தீர்க்கும் வழிமுறை நிறுவப்பட்டுள்ளது.",
          "அனைத்து கிளைகளிலும் ஒரு ஆலோசனை மற்றும் புகார் பதிவேடு உள்ளது.",
          "வாடிக்கையாளர்கள் குறைகளை விவாதிக்க உயர்நிலை ஊழியர்களை (கிளை மேலாளர், பகுதி மேலாளர்) அணுகலாம்.",
          "வாடிக்கையாளர்கள் சேவை உதவி எண்ணை +91 73050 22272 அல்லது +91 73050 22272 என்ற எண்ணில் அழைக்கலாம்.",
          "குறைகள் 48 மணி முதல் ஒரு வாரத்திற்குள் தீர்க்கப்படும்.",
          "திருப்தி அடையவில்லை என்றால், வாடிக்கையாளர்கள் குறை தீர்க்கும் அதிகாரி திரு. A. கோபிநாத், தொலைபேசி: +91+91 73050 22272, மின்னஞ்சல்: contact@dhanam.finance-ஐ அணுகலாம்.",
          "ஒரு மாதத்திற்குள் புகார் தீர்க்கப்படாவிட்டால், வாடிக்கையாளர் சென்னையில் உள்ள RBI-யின் DNBS பிராந்திய அலுவலகத்தின் பொறுப்பு அதிகாரியிடம் முறையிடலாம்."
        ]
      },
      {
        "title": "7. கடன் ஒப்பந்தம் / கடன் அட்டையில் உள்ள வெளிப்பாடுகள்",
        "points": [
          "கடன் ஆவணங்கள் ஒரு நிலையான வடிவத்தில், முன்னுரிமை வட்டார மொழியில் இருக்கும்.",
          "ஆவணத்தில் அனைத்து விதிமுறைகளும், விலையிடலும் (வட்டி, செயலாக்கக் கட்டணம், காப்பீட்டு பிரீமியம்), மற்றும் தாமதமாக செலுத்துவதற்கு அபராதம் இல்லை என்ற விதியும் வெளியிடப்படும்.",
          "பாதுகாப்பு வைப்பு/மார்ஜின் எதுவும் வசூலிக்கப்படவில்லை மற்றும் ஒரு கடன் பெறுபவர் ஒன்றுக்கு மேற்பட்ட SHG/JLG-ல் உறுப்பினராக இருக்க முடியாது என்பதை உறுதிப்படுத்தும்.",
          "கடன் அட்டை கடன் பெறுபவரை தெளிவாக அடையாளம் காட்டும், விலையிடல் குறித்த எளிமைப்படுத்தப்பட்ட உண்மைத் தாளை வழங்கும், மற்றும் குறை தீர்க்கும் முறையை விவரிக்கும்."
        ]
      },
      {
        "title": "8. சேகரிப்பு செயல்முறை மற்றும் நடைமுறைகள்",
        "points": [
          "மையக் கூட்டங்கள் திட்டமிடப்பட்ட தேதி மற்றும் நேரத்தில் நடத்தப்படும்.",
          "அனைத்து வசூல்கள் மற்றும் உறுப்பினர் வருகை பதிவு செய்யப்படும்.",
          "வசூல்கள் உடனடியாக மையத்தில் உள்ள மென்பொருளில் பதிவு செய்யப்பட வேண்டும்.",
          "ரசீதுகள் மையக் கூட்டக் குறிப்பில் ஒட்டப்பட வேண்டும்.",
          "தாமதங்கள் மற்றும் வசூல் தாமதங்கள் கிளை மற்றும் பகுதி மேலாளர்களுக்கு தெரிவிக்கப்பட வேண்டும்."
        ]
      },
      {
        "title": "9. மீட்புக்கான கட்டாயமற்ற முறைகள்",
        "points": [
          "வசூல் ஒரு நியமிக்கப்பட்ட மைய இடத்தில் செய்யப்படும். கடன் பெறுபவர் இரண்டு அல்லது அதற்கு மேற்பட்ட முறை மைய இடத்திற்கு வரத் தவறினால் மட்டுமே அவரது வசிப்பிடம்/பணி இடத்தில் வசூல் செய்ய அனுமதிக்கப்படும்.",
          "அச்சுறுத்தும் மொழி, காலை 9:00 மணிக்கு முன்னும் மாலை 6:00 மணிக்கு பிறகும் அழைப்பது, உறவினர்களைத் துன்புறுத்துவது அல்லது வன்முறையைப் பயன்படுத்துவது போன்ற கடுமையான முறைகள் தடைசெய்யப்பட்டுள்ளன."
        ]
      },
      {
        "title": "10. மீட்பு முகவர்களின் ஈடுபாடு",
        "points": [
          "நிறுவனம் மீட்பு முகவர்களைப் பயன்படுத்துவதில்லை."
        ]
      },
      {
        "title": "11. காலமுறை மதிப்பாய்வு",
        "points": [
          "இயக்குநர்கள் குழு நியாயமான நடைமுறைக் குறியீட்டின் இணக்கத்தையும், குறை தீர்க்கும் குழுவின் செயல்பாட்டையும் அவ்வப்போது மதிப்பாய்வு செய்யும்."
        ]
      },
      {
        "title": "12. இணையதளத்தின் உள்ளடக்கம்",
        "points": [
          "இந்தக் கொள்கை தொடர்பான சரியான வெளிப்படுத்தல் நிறுவனத்தின் இணையதளமான www.kiaramfi.com-ல் செய்யப்படும் மற்றும் மாற்றம் ஏற்படும் போதெல்லாம் புதுப்பிக்கப்படும்."
        ]
      },
      {
        "title": "13. அவுட் சோர்ஸ் செய்யப்பட்ட செயல்பாடுகளுக்கான குறிப்புகள்",
        "points": [
          "வெளிமுகமையின் ஊழியர்களின் முறையற்ற நடத்தைக்கு நிறுவனம் பொறுப்பேற்க வேண்டும் மற்றும் சரியான நேரத்தில் குறை தீர்க்கும் வசதியை வழங்க வேண்டும்."
        ]
      }
    ],
    "notes": {
      "title": "குறிப்பு",
      "content": "நியாயமான நடைமுறைக் குறியீடு குறித்த வழிகாட்டுதல்களுக்கு இணங்க, தனம் ஃபைனான்ஸ் நியாயமான நடைமுறைக் குறியீட்டை ஆங்கிலத்தில் நிறுவனத்தின் இணையதளத்தில் வெளியிடும், மேலும் எந்தவொரு கடன் பெறுபவர், வாடிக்கையாளர் அல்லது பங்குதாரர் அதை வட்டார மொழியில் பெற விரும்பினால், நிறுவனத்திடம் மொழிபெயர்ப்பைக் கோரலாம்."
    }
  }
};



export default function FairPracticeCode() {
  const [language, setLanguage] = useState<Language>("english");
  const lang = content[language];

  return (
    <div className="space-y-8 font-sans">
      <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-gray-100">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
          <h1 className="text-2xl font-bold text-[#0A1C36] flex items-center">
            <div className="w-8 h-8 bg-gradient-to-br from-[#D85622] to-[#E9AD2C] rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16l3-1m-3 1l-3-1" />
              </svg>
            </div>
            {lang.mainTitle}
          </h1>
          <div className="flex gap-2 flex-shrink-0">
            <button
              className={`px-3 py-1 rounded-lg text-sm font-semibold border transition-colors duration-200 ${language === "english" ? "bg-[#D85622] text-white border-[#D85622]" : "bg-white text-[#D85622] border-gray-300 hover:bg-gray-50"}`}
              onClick={() => setLanguage("english")}
            >
              English
            </button>
            <button
              className={`px-3 py-1 rounded-lg text-sm font-semibold border transition-colors duration-200 ${language === "tamil" ? "bg-[#D85622] text-white border-[#D85622]" : "bg-white text-[#D85622] border-gray-300 hover:bg-gray-50"}`}
              onClick={() => setLanguage("tamil")}
            >
              தமிழ்
            </button>
          </div>
        </div>
        
        <div className="text-[#0A1C36]/80 space-y-8">
          {lang.sections.map((section) => (
            <div key={section.title} className="bg-gradient-to-r from-[#F8F6F4] to-[#E9AD2C]/10 p-6 rounded-xl border-l-4 border-[#D85622]">
              <h2 className="text-xl font-semibold text-[#0A1C36] mb-4">{section.title}</h2>
              <ul className="space-y-3">
                {section.points.map((point, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-[#D85622] rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-base text-[#0A1C36]/70 leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {lang.notes && (
             <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-[#0A1C36] mb-3 flex items-center">
                  <svg className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {lang.notes.title}
                </h3>
                <p className="text-base text-[#0A1C36]/70 leading-relaxed">{lang.notes.content}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
