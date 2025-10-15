"use client";

import TamilNaduMapWithPins from "./TamilNaduMapWithPins";
import cloudinaryMapping from "../../lib/getCloudinaryMapping";

// Example Tamil Nadu districts data with approximate coordinates
const tamilNaduDistricts = [
  // --- Districts Provided in the Original Query (Retained 'x' and 'y') ---
  // {
  //   id: "chennai",
  //   x: 70,
  //   y: 14,
  //   districtName: "Chennai",
  //   details: "Capital city and major economic hub; known for its IT industry and Marina Beach.",
  //   subLocations: [
  //     { name: "Ganapathy", description: "Major residential and commercial area; known for educational institutions and IT companies." },
  //     { name: "Thondamuthur", description: "Industrial suburb; home to many textile mills and manufacturing units." },
  //     { name: "Annur", description: "Agricultural town; known for its scenic beauty and traditional farming." },
  //     { name: "Palladam", description: "Historic town; famous for its handloom weaving and textile industry." },
  //     { name: "Kinathukadavu", description: "Known for its proximity to the Western Ghats and natural beauty." }
  //   ]
  // },
  {
    id: "coimbatore",
    x: 34,
    y: 46,
    mobileX: 28,
    mobileY: 47,
    districtName: "Coimbatore",
    details: "The 'Manchester of South India'; a major textile, engineering, and industrial center.",
    subLocations: [
      { name: "Ganapathy", description: "Major residential and commercial area; known for educational institutions and IT companies." },
      { name: "Thondamuthur", description: "Industrial suburb; home to many textile mills and manufacturing units." },
      { name: "Annur", description: "Agricultural town; known for its scenic beauty and traditional farming." },
      { name: "Palladam", description: "Historic town; famous for its handloom weaving and textile industry." },
      { name: "Kinathukadavu", description: "Known for its proximity to the Western Ghats and natural beauty." }
    ]
  },
  // {
  //   id: "madurai",
  //   x: 45,
  //   y: 58,
  //   districtName: "Madurai",
  //   details: "Temple city, famous for the iconic Meenakshi Amman Temple and a major cultural hub.",
  //   subLocations: [
  //     { name: "Ganapathy", description: "Major residential and commercial area; known for educational institutions and IT companies." },
  //     { name: "Thondamuthur", description: "Industrial suburb; home to many textile mills and manufacturing units." },
  //     { name: "Annur", description: "Agricultural town; known for its scenic beauty and traditional farming." },
  //     { name: "Palladam", description: "Historic town; famous for its handloom weaving and textile industry." },
  //     { name: "Kinathukadavu", description: "Known for its proximity to the Western Ghats and natural beauty." }
  //   ]
  // },
  // {
  //   id: "salem",
  //   x: 45,
  //   y: 32,
  //   districtName: "Salem",
  //   details: "Steel and textile manufacturing hub; known for its mangoes and Javadhu hills.",
  //   subLocations: [
  //     { name: "Ganapathy", description: "Major residential and commercial area; known for educational institutions and IT companies." },
  //     { name: "Thondamuthur", description: "Industrial suburb; home to many textile mills and manufacturing units." },
  //     { name: "Annur", description: "Agricultural town; known for its scenic beauty and traditional farming." },
  //     { name: "Palladam", description: "Historic town; famous for its handloom weaving and textile industry." },
  //     { name: "Kinathukadavu", description: "Known for its proximity to the Western Ghats and natural beauty." }
  //   ]
  // },
  {
    id: "tiruchirappalli",
    x: 52,
    y: 43,
    mobileX: 54,
    mobileY: 45,
    districtName: "Tiruchirappalli",
    details: "Rock Fort city and a key educational center; situated on the banks of the Kaveri river.",
    subLocations: [
      { name: "Kattuputhur", description: "Major residential and commercial area; known for educational institutions and IT companies." }
    ]
  },
  {
    id: "tirunelveli",
    x: 41,
    y: 76,
    mobileX: 38,
    mobileY: 70,
    districtName: "Tirunelveli",
    details: "Agricultural district, known for its sweet Halwa and the Tamirabarani river.",
    subLocations: [
      { name: "Ambasamudram", description: "Major residential and commercial area; known for educational institutions and IT companies." },
      { name: "Palayamkottai", description: "Major residential and commercial area; known for educational institutions and IT companies." }
    ]
},
  {
    id: "vellore",
    x: 55,
    y: 16,
    mobileX: 58,
    mobileY: 25,
    districtName: "Vellore",
    details: "Famous for the Vellore Fort, Christian Medical College (CMC), and manufacturing industries.",
    // subLocations: [
    //   { name: "Ganapathy", description: "Major residential and commercial area; known for educational institutions and IT companies." },
    //   { name: "Thondamuthur", description: "Industrial suburb; home to many textile mills and manufacturing units." },
    //   { name: "Annur", description: "Agricultural town; known for its scenic beauty and traditional farming." },
    //   { name: "Palladam", description: "Historic town; famous for its handloom weaving and textile industry." },
    //   { name: "Kinathukadavu", description: "Known for its proximity to the Western Ghats and natural beauty." }
    // ]
  },
  // {
  //   id: "thanjavur",
  //   x: 57,
  //   y: 46,
  //   districtName: "Thanjavur",
  //   details: "The 'Rice Bowl of Tamil Nadu'; home to the UNESCO World Heritage Brihadeeswarar Temple.",
  //   subLocations: [
  //     { name: "Ganapathy", description: "Major residential and commercial area; known for educational institutions and IT companies." },
  //     { name: "Thondamuthur", description: "Industrial suburb; home to many textile mills and manufacturing units." },
  //     { name: "Annur", description: "Agricultural town; known for its scenic beauty and traditional farming." },
  //     { name: "Palladam", description: "Historic town; famous for its handloom weaving and textile industry." },
  //     { name: "Kinathukadavu", description: "Known for its proximity to the Western Ghats and natural beauty." }
  //   ]
  // },
  {
    id: "thoothukudi",
    x: 45,
    y: 72,
    mobileX: 44,
    mobileY: 66,
    districtName: "Thoothukudi",
    details: "A major port city, industrial region, and a gateway for pearl fishing (Tuticorin).",
    subLocations: [
      { name: "Eral", description: "Major residential and commercial area; known for educational institutions and IT companies." }
      
    ]
  },
  // {
  //   id: "kanyakumari",
  //   x: 37,
  //   y: 79,
  //   districtName: "Kanyakumari",
  //   details: "Southernmost tip of mainland India; renowned for Vivekananda Rock Memorial and tri-sea confluence.",
  //   subLocations: [
  //     { name: "Ganapathy", description: "Major residential and commercial area; known for educational institutions and IT companies." },
  //     { name: "Thondamuthur", description: "Industrial suburb; home to many textile mills and manufacturing units." },
  //     { name: "Annur", description: "Agricultural town; known for its scenic beauty and traditional farming." },
  //     { name: "Palladam", description: "Historic town; famous for its handloom weaving and textile industry." },
  //     { name: "Kinathukadavu", description: "Known for its proximity to the Western Ghats and natural beauty." }
  //   ]
  // },

  // // --- Remaining 28 Districts with Approximate Relative Coordinates (x: longitude, y: latitude) ---
  // {
  //   id: "ariyalur",
  //   x: 59,
  //   y: 41,
  //   districtName: "Ariyalur",
  //   details: "Known for its rich limestone reserves and cement production.",
  //   subLocations: [
  //     { name: "Ganapathy", description: "Major residential and commercial area; known for educational institutions and IT companies." },
  //     { name: "Thondamuthur", description: "Industrial suburb; home to many textile mills and manufacturing units." },
  //     { name: "Annur", description: "Agricultural town; known for its scenic beauty and traditional farming." },
  //     { name: "Palladam", description: "Historic town; famous for its handloom weaving and textile industry." },
  //     { name: "Kinathukadavu", description: "Known for its proximity to the Western Ghats and natural beauty." }
  //   ]
  // },
  // {
  //   id: "chengalpattu",
  //   x: 68,
  //   y: 22,
  //   districtName: "Chengalpattu",
  //   details: "Emerging industrial and educational hub; home to the UNESCO Mahabalipuram site.",
  //   subLocations: [
  //     { name: "Ganapathy", description: "Major residential and commercial area; known for educational institutions and IT companies." },
  //     { name: "Thondamuthur", description: "Industrial suburb; home to many textile mills and manufacturing units." },
  //     { name: "Annur", description: "Agricultural town; known for its scenic beauty and traditional farming." },
  //     { name: "Palladam", description: "Historic town; famous for its handloom weaving and textile industry." },
  //     { name: "Kinathukadavu", description: "Known for its proximity to the Western Ghats and natural beauty." }
  //   ]
  // },
  // {
  //   id: "cuddalore",
  //   x: 62,
  //   y: 36,
  //   districtName: "Cuddalore",
  //   details: "Coastal district known for Silver Beach and chemical industries.",
  //   subLocations: [
  //     { name: "Ganapathy", description: "Major residential and commercial area; known for educational institutions and IT companies." },
  //     { name: "Thondamuthur", description: "Industrial suburb; home to many textile mills and manufacturing units." },
  //     { name: "Annur", description: "Agricultural town; known for its scenic beauty and traditional farming." },
  //     { name: "Palladam", description: "Historic town; famous for its handloom weaving and textile industry." },
  //     { name: "Kinathukadavu", description: "Known for its proximity to the Western Ghats and natural beauty." }
  //   ]
  // },
  // {
  //   id: "dharmapuri",
  //   x: 50,
  //   y: 29,
  //   districtName: "Dharmapuri",
  //   details: "Famous for mango cultivation and the scenic Hogenakkal Falls.",
  //   subLocations: [
  //     { name: "Ganapathy", description: "Major residential and commercial area; known for educational institutions and IT companies." },
  //     { name: "Thondamuthur", description: "Industrial suburb; home to many textile mills and manufacturing units." },
  //     { name: "Annur", description: "Agricultural town; known for its scenic beauty and traditional farming." },
  //     { name: "Palladam", description: "Historic town; famous for its handloom weaving and textile industry." },
  //     { name: "Kinathukadavu", description: "Known for its proximity to the Western Ghats and natural beauty." }
  //   ]
  // },
  {
    id: "dindigul",
    x: 43,
    y: 51,
    mobileX: 41,
    mobileY: 51,
    districtName: "Dindigul",
    details: "Known for its lock manufacturing and the famous hill station Kodaikanal.",
    subLocations: [
      { name: "Udumalaipettai", description: "Major residential and commercial area; known for educational institutions and IT companies." },
      { name: "Madathukulam", description: "Industrial suburb; home to many textile mills and manufacturing units." },
      { name: "Batlagundu", description: "Agricultural town; known for its scenic beauty and traditional farming." },
      { name: "Sendurai", description: "Historic town; famous for its handloom weaving and textile industry." }
      // { name: "Kinathukadavu", description: "Known for its proximity to the Western Ghats and natural beauty." }
    ]
  },
  {
    id: "erode",
    x: 39,
    y: 35,
    mobileX: 35,
    mobileY: 39,
    districtName: "Erode",
    details: "Major trading center for turmeric and textiles; known for handloom and power loom industries.",
    subLocations: [
      { name: "Gobichettipalayam", description: "Major residential and commercial area; known for educational institutions and IT companies." }
      
      
    ]
  },
  // {
  //   id: "kallakurichi",
  //   x: 56,
  //   y: 32,
  //   districtName: "Kallakurichi",
  //   details: "Primarily an agricultural district, carved out from Viluppuram in 2019.",
  //   subLocations: [
  //     { name: "Ganapathy", description: "Major residential and commercial area; known for educational institutions and IT companies." },
  //     { name: "Thondamuthur", description: "Industrial suburb; home to many textile mills and manufacturing units." },
  //     { name: "Annur", description: "Agricultural town; known for its scenic beauty and traditional farming." },
  //     { name: "Palladam", description: "Historic town; famous for its handloom weaving and textile industry." },
  //     { name: "Kinathukadavu", description: "Known for its proximity to the Western Ghats and natural beauty." }
  //   ]
  // },
  // {
  //   id: "kancheepuram",
  //   x: 65,
  //   y: 17,
  //   districtName: "Kancheepuram",
  //   details: "The 'Silk City' and a city of a thousand temples; famous for Kanchipuram silk sarees.",
  //   subLocations: [
  //     { name: "Ganapathy", description: "Major residential and commercial area; known for educational institutions and IT companies." },
  //     { name: "Thondamuthur", description: "Industrial suburb; home to many textile mills and manufacturing units." },
  //     { name: "Annur", description: "Agricultural town; known for its scenic beauty and traditional farming." },
  //     { name: "Palladam", description: "Historic town; famous for its handloom weaving and textile industry." },
  //     { name: "Kinathukadavu", description: "Known for its proximity to the Western Ghats and natural beauty." }
  //   ]
  // },
  {
    id: "karur",
    x: 45,
    y: 44,
    mobileX: 44,
    mobileY: 46,
    districtName: "Karur",
    details: "Known as a major exporter of home textiles and bus body building.",
    subLocations: [
      { name: "Kulithalai", description: "Major residential and commercial area; known for educational institutions and IT companies." }
    ]
  },
  {
    id: "krishnagiri",
    x: 43,
    y: 22,
    mobileX: 45,
    mobileY: 28,
    districtName: "Krishnagiri",
    details: "Famous for mango cultivation and the industrial town of Hosur.",
    subLocations: [
      { name: "Hosur", description: "Major residential and commercial area; known for educational institutions and IT companies." }
      
    ]
  },
  // {
  //   id: "mayiladuthurai",
  //   x: 65,
  //   y: 40,
  //   districtName: "Mayiladuthurai",
  //   details: "A newly formed district in 2020; a center of pilgrimage and education.",
  //   subLocations: [
  //     { name: "Ganapathy", description: "Major residential and commercial area; known for educational institutions and IT companies." },
  //     { name: "Thondamuthur", description: "Industrial suburb; home to many textile mills and manufacturing units." },
  //     { name: "Annur", description: "Agricultural town; known for its scenic beauty and traditional farming." },
  //     { name: "Palladam", description: "Historic town; famous for its handloom weaving and textile industry." },
  //     { name: "Kinathukadavu", description: "Known for its proximity to the Western Ghats and natural beauty." }
  //   ]
  // },
  // {
  //   id: "nagapattinam",
  //   x: 65,
  //   y:50,
  //   districtName: "Nagapattinam",
  //   details: "Coastal district with a history of trade; home to the famous Velankanni shrine.",
  //   subLocations: [
  //     { name: "Ganapathy", description: "Major residential and commercial area; known for educational institutions and IT companies." },
  //     { name: "Thondamuthur", description: "Industrial suburb; home to many textile mills and manufacturing units." },
  //     { name: "Annur", description: "Agricultural town; known for its scenic beauty and traditional farming." },
  //     { name: "Palladam", description: "Historic town; famous for its handloom weaving and textile industry." },
  //     { name: "Kinathukadavu", description: "Known for its proximity to the Western Ghats and natural beauty." }
  //   ]
  // },
  {
    id: "namakkal",
    x: 45,
    y: 39,
    mobileX: 45,
    mobileY: 42,
    districtName: "Namakkal",
    details: "Leading center for poultry farming (Egg City) and truck body building.",
    subLocations: [
      { name: "Paramathivelur", description: "Major residential and commercial area; known for educational institutions and IT companies." },
      { name: "Thiruchengode", description: "Industrial suburb; home to many textile mills and manufacturing units." },
      { name: "Rasipuram", description: "Industrial suburb; home to many textile mills and manufacturing units." }
      
    ]
  },
  // {
  //   id: "nilgiris",
  //   x: 31,
  //   y: 36,
  //   districtName: "The Nilgiris",
  //   details: "Hill district with headquarters at Ooty; famous for tea plantations and tourism.",
  //   subLocations: [
  //     { name: "Ganapathy", description: "Major residential and commercial area; known for educational institutions and IT companies." },
  //     { name: "Thondamuthur", description: "Industrial suburb; home to many textile mills and manufacturing units." },
  //     { name: "Annur", description: "Agricultural town; known for its scenic beauty and traditional farming." },
  //     { name: "Palladam", description: "Historic town; famous for its handloom weaving and textile industry." },
  //     { name: "Kinathukadavu", description: "Known for its proximity to the Western Ghats and natural beauty." }
  //   ]
  // },
  // {
  //   id: "perambalur",
  //   x: 55,
  //   y: 40,
  //   districtName: "Perambalur",
  //   details: "Primarily an agricultural district known for its cotton and corn cultivation.",
  //   subLocations: [
  //     { name: "Ganapathy", description: "Major residential and commercial area; known for educational institutions and IT companies." },
  //     { name: "Thondamuthur", description: "Industrial suburb; home to many textile mills and manufacturing units." },
  //     { name: "Annur", description: "Agricultural town; known for its scenic beauty and traditional farming." },
  //     { name: "Palladam", description: "Historic town; famous for its handloom weaving and textile industry." },
  //     { name: "Kinathukadavu", description: "Known for its proximity to the Western Ghats and natural beauty." }
  //   ]
  // },
  // {
  //   id: "pudukkottai",
  //   x: 54,
  //   y: 50,
  //   districtName: "Pudukkottai",
  //   details: "Known for its historical and cultural sites, including ancient caves and temples.",
  //   subLocations: [
  //     { name: "Ganapathy", description: "Major residential and commercial area; known for educational institutions and IT companies." },
  //     { name: "Thondamuthur", description: "Industrial suburb; home to many textile mills and manufacturing units." },
  //     { name: "Annur", description: "Agricultural town; known for its scenic beauty and traditional farming." },
  //     { name: "Palladam", description: "Historic town; famous for its handloom weaving and textile industry." },
  //     { name: "Kinathukadavu", description: "Known for its proximity to the Western Ghats and natural beauty." }
  //   ]
  // },
  // {
  //   id: "ramanathapuram",
  //   x: 52,
  //   y: 65,
  //   districtName: "Ramanathapuram",
  //   details: "Coastal district; gateway to Rameswaram and Dhanushkodi.",
  //   subLocations: [
  //     { name: "Ganapathy", description: "Major residential and commercial area; known for educational institutions and IT companies." },
  //     { name: "Thondamuthur", description: "Industrial suburb; home to many textile mills and manufacturing units." },
  //     { name: "Annur", description: "Agricultural town; known for its scenic beauty and traditional farming." },
  //     { name: "Palladam", description: "Historic town; famous for its handloom weaving and textile industry." },
  //     { name: "Kinathukadavu", description: "Known for its proximity to the Western Ghats and natural beauty." }
  //   ]
  // },
  // {
  //   id: "ranipet",
  //   x: 61,
  //   y: 17,
  //   districtName: "Ranipet",
  //   details: "An industrial and leather-manufacturing hub, separated from Vellore in 2019.",
  //   subLocations: [
  //     { name: "Ganapathy", description: "Major residential and commercial area; known for educational institutions and IT companies." },
  //     { name: "Thondamuthur", description: "Industrial suburb; home to many textile mills and manufacturing units." },
  //     { name: "Annur", description: "Agricultural town; known for its scenic beauty and traditional farming." },
  //     { name: "Palladam", description: "Historic town; famous for its handloom weaving and textile industry." },
  //     { name: "Kinathukadavu", description: "Known for its proximity to the Western Ghats and natural beauty." }
  //   ]
  // },
  // {
  //   id: "sivaganga",
  //   x: 52,
  //   y: 56,
  //   districtName: "Sivaganga",
  //   details: "Known for its rich historical heritage, Chettinad cuisine, and banking institutions.",
  //   subLocations: [
  //     { name: "Ganapathy", description: "Major residential and commercial area; known for educational institutions and IT companies." },
  //     { name: "Thondamuthur", description: "Industrial suburb; home to many textile mills and manufacturing units." },
  //     { name: "Annur", description: "Agricultural town; known for its scenic beauty and traditional farming." },
  //     { name: "Palladam", description: "Historic town; famous for its handloom weaving and textile industry." },
  //     { name: "Kinathukadavu", description: "Known for its proximity to the Western Ghats and natural beauty." }
  //   ]
  // },
  {
    id: "tenkasi",
    x: 39,
    y: 69,
    mobileX: 35,
    mobileY: 64,
    districtName: "Tenkasi",
    details: "Known as the 'Spa of the South'; famous for its waterfalls and temples, carved out in 2019.",
    subLocations: [
      { name: "Surandai", description: "Major residential and commercial area; known for educational institutions and IT companies." },
      { name: "Alangulam", description: "Major residential and commercial area; known for educational institutions and IT companies." }

      
    ]
  },
  {
    id: "theni",
    x: 39,
    y: 58,
    mobileX: 35,
    mobileY: 56,
    districtName: "Theni",
    details: "Major production center for cotton, chili, and cardamom; popular for Cumbum Valley.",
    subLocations: [
      { name: "Periyakulam", description: "Major residential and commercial area; known for educational institutions and IT companies." },
      { name: "Chinnamanur", description: "Major residential and commercial area; known for educational institutions and IT companies." }
    ]
  },
  // {
  //   id: "thiruvallur",
  //   x: 67,
  //   y: 12,
  //   districtName: "Thiruvallur",
  //   details: "Industrial belt bordering Chennai; known for its reservoirs supplying water to the city.",
  //   subLocations: [
  //     { name: "Ganapathy", description: "Major residential and commercial area; known for educational institutions and IT companies." },
  //     { name: "Thondamuthur", description: "Industrial suburb; home to many textile mills and manufacturing units." },
  //     { name: "Annur", description: "Agricultural town; known for its scenic beauty and traditional farming." },
  //     { name: "Palladam", description: "Historic town; famous for its handloom weaving and textile industry." },
  //     { name: "Kinathukadavu", description: "Known for its proximity to the Western Ghats and natural beauty." }
  //   ]
  // },
  // {
  //   id: "thiruvarur",
  //   x: 62,
  //   y: 47,
  //   districtName: "Thiruvarur",
  //   details: "One of the districts in the Kaveri Delta region, known for agriculture and temples.",
  //   subLocations: [
  //     { name: "Ganapathy", description: "Major residential and commercial area; known for educational institutions and IT companies." },
  //     { name: "Thondamuthur", description: "Industrial suburb; home to many textile mills and manufacturing units." },
  //     { name: "Annur", description: "Agricultural town; known for its scenic beauty and traditional farming." },
  //     { name: "Palladam", description: "Historic town; famous for its handloom weaving and textile industry." },
  //     { name: "Kinathukadavu", description: "Known for its proximity to the Western Ghats and natural beauty." }
  //   ]
  // },
  // {
  //   id: "tirupathur",
  //   x: 52,
  //   y: 22,
  //   districtName: "Tirupathur",
  //   details: "Famous for its leather industry and the Yelagiri Hills, carved out from Vellore in 2019.",
  //   subLocations: [
  //     { name: "Ganapathy", description: "Major residential and commercial area; known for educational institutions and IT companies." },
  //     { name: "Thondamuthur", description: "Industrial suburb; home to many textile mills and manufacturing units." },
  //     { name: "Annur", description: "Agricultural town; known for its scenic beauty and traditional farming." },
  //     { name: "Palladam", description: "Historic town; famous for its handloom weaving and textile industry." },
  //     { name: "Kinathukadavu", description: "Known for its proximity to the Western Ghats and natural beauty." }
  //   ]
  // },
  // {
  //   id: "tiruppur",
  //   x: 39,
  //   y: 44,
  //   districtName: "Tiruppur",
  //   details: "Major hub for hosiery and knitwear exports, known as the 'Knitwear Capital of India'.",
  //   subLocations: [
  //     { name: "Ganapathy", description: "Major residential and commercial area; known for educational institutions and IT companies." },
  //     { name: "Thondamuthur", description: "Industrial suburb; home to many textile mills and manufacturing units." },
  //     { name: "Annur", description: "Agricultural town; known for its scenic beauty and traditional farming." },
  //     { name: "Palladam", description: "Historic town; famous for its handloom weaving and textile industry." },
  //     { name: "Kinathukadavu", description: "Known for its proximity to the Western Ghats and natural beauty." }
  //   ]
  // },
  // {
  //   id: "tiruvannamalai",
  //   x: 57,
  //   y: 25,
  //   districtName: "Tiruvannamalai",
  //   details: "A major pilgrimage center, home to the Annamalaiyar Temple and Arunachala Hill.",
  //   subLocations: [
  //     { name: "Ganapathy", description: "Major residential and commercial area; known for educational institutions and IT companies." },
  //     { name: "Thondamuthur", description: "Industrial suburb; home to many textile mills and manufacturing units." },
  //     { name: "Annur", description: "Agricultural town; known for its scenic beauty and traditional farming." },
  //     { name: "Palladam", description: "Historic town; famous for its handloom weaving and textile industry." },
  //     { name: "Kinathukadavu", description: "Known for its proximity to the Western Ghats and natural beauty." }
  //   ]
  // },
  // {
  //   id: "viluppuram",
  //   x: 61,
  //   y: 28,
  //   districtName: "Viluppuram",
  //   details: "Largest district by area; significant for paddy and sugarcane cultivation.",
  //   subLocations: [
  //     { name: "Ganapathy", description: "Major residential and commercial area; known for educational institutions and IT companies." },
  //     { name: "Thondamuthur", description: "Industrial suburb; home to many textile mills and manufacturing units." },
  //     { name: "Annur", description: "Agricultural town; known for its scenic beauty and traditional farming." },
  //     { name: "Palladam", description: "Historic town; famous for its handloom weaving and textile industry." },
  //     { name: "Kinathukadavu", description: "Known for its proximity to the Western Ghats and natural beauty." }
  //   ]
  // },
  {
    id: "virudhunagar",
    x: 43,
    y: 64,
    mobileX: 40,
    mobileY: 60,
    districtName: "Virudhunagar",
    details: "Known for its firecracker and printing industries; major producer of chili and cotton.",
    subLocations: [
      { name: "Rajapalayam", description: "Major residential and commercial area; known for educational institutions and IT companies." },
      { name: "Alangulam", description: "Major residential and commercial area; known for educational institutions and IT companies." }
      
    ]
  }
];

export default function TamilNaduMapExample() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mt-24">
          <TamilNaduMapWithPins
<<<<<<< Updated upstream
            mapImage={cloudinaryMapping['/images/branch/tamilnadu-map.png']?.secure_url || "https://res.cloudinary.com/dphxdgu4n/image/upload/v1/branch/tamilnaduMap"}
=======
            mapImage="https://res.cloudinary.com/dphxdgu4n/image/upload/v1/branch/tamilnaduMap"
>>>>>>> Stashed changes
            pins={tamilNaduDistricts}
          />
        </div>
      </div>  
    </div>
  );
}