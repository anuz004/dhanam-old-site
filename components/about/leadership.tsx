"use client";

import Image from "next/image";
import mapping from "../../lib/cloudinary-mapping.json";
const cloudinaryMapping: Record<string, any> = mapping as any;
import { useEffect, useRef, useState } from "react";

interface LeaderCardProps {
  readonly name: string;
  readonly role: string;
  readonly degree?: string;
  readonly image?: string;
  readonly delay?: number;
}

function LeaderCard({ name, role, degree, image, delay = 0 }: LeaderCardProps) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={cardRef}
      className={`bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-700 hover:-translate-y-1 overflow-hidden border border-[#E9AD2C]/10 transform flex flex-col ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } h-[460px] sm:h-[480px] md:h-[500px] lg:h-[520px]`}
    >
      {/* Image Section */}
      <div
        className="relative w-full flex items-center justify-center bg-gradient-to-br from-[#F8F6F4] to-white"
        style={{ height: "70%" }}
      >
        {image ? (
          <div className="relative w-full h-full overflow-hidden rounded-xl">
            <Image
              src={image}
              alt={name}
              className="object-cover"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              style={{ objectPosition: "center 15%" }}
              priority
            />
          </div>
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-100 rounded-xl flex items-center justify-center">
            <svg
              className="w-16 h-16 text-gray-400"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        )}
      </div>

      {/* Text Section */}
      <div className="flex-1 flex flex-col justify-center text-center p-6">
        <h3 className="text-xl font-bold text-[#0A1C36] mb-2">{name}</h3>
        {degree && (
          <p className="text-sm text-[#E9AD2C] font-semibold mb-2">{degree}</p>
        )}
        <p className="text-[#4A4A4A]">{role}</p>
      </div>
    </div>
  );
}

export default function Leadership() {
  // Image paths (prefer Cloudinary secure URLs via mapping)
  const directorImage = cloudinaryMapping["/images/BOD/Dr._CA.G._Gokul.png"]?.secure_url || "/images/BOD/Dr._CA.G._Gokul.png";
  const ceoImage = cloudinaryMapping["/images/BOD/Mr._Suren_S.png"]?.secure_url || "/images/BOD/Mr._Suren_S.png";
  const cooImage = cloudinaryMapping["/images/BOD/Mr._Gunasekaran_S.png"]?.secure_url || "/images/BOD/Mr._Gunasekaran_S.png";
  const caoImage = cloudinaryMapping["/images/BOD/Mr._Selvakumar_D.png"]?.secure_url || "/images/BOD/Mr._Selvakumar_D.png";
  const vpbSridharImage = cloudinaryMapping["/images/BOD/Mr._Sridhar_MP.png"]?.secure_url || "/images/BOD/Mr._Sridhar_MP.png";
  const vpbGowthamImage = cloudinaryMapping["/images/BOD/Mr._Gowtham_DS.png"]?.secure_url || "/images/BOD/Mr._Gowtham_DS.png";
  const vptPremImage = cloudinaryMapping["/images/BOD/Mr._Prem_Karnan.png"]?.secure_url || "/images/BOD/Mr._Prem_Karnan.png";
  const avpSabarishniImage = cloudinaryMapping["/images/BOD/Ms._Sabarishni_Krishnakumar.png"]?.secure_url || "/images/BOD/Ms._Sabarishni_Krishnakumar.png";
  const avpEashwarImage = cloudinaryMapping["/images/BOD/MR._Eashwar_Ram_K.jpg"]?.secure_url || "/images/BOD/MR._Eashwar_Ram_K.jpg";
  const avpSarunImage = cloudinaryMapping["/images/BOD/Mr._Sarun_Sanjay.png"]?.secure_url || "/images/BOD/Mr._Sarun_Sanjay.png";

  const selvarajImage = cloudinaryMapping["/images/BOD/MR.selvaraj.jpeg"]?.secure_url || "/images/BOD/MR.selvaraj.jpeg";
  const dirAviImage = cloudinaryMapping["/images/BOD/Mr.Avinash Gopalakrishnan.jpeg"]?.secure_url || "/images/BOD/Mr.Avinash Gopalakrishnan.jpeg";
  const dirVenkatImage = cloudinaryMapping["/images/BOD/Mr.Sankar_Venkataraman.jpeg"]?.secure_url || "/images/BOD/Mr.Sankar_Venkataraman.jpeg";
  const secsomaInage  = cloudinaryMapping["/images/BOD/Mr.Somansundaram.jpeg"]?.secure_url || "/images/BOD/Mr.Somansundaram.jpeg";
  const secsivasanImage = cloudinaryMapping["/images/BOD/Mr.SivashanmughamP.png"]?.secure_url || "/images/BOD/Mr.SivashanmughamP.png";



  

  const leadershipTeam = [
    { name: "Dr. CA.G. Gokul", role: "Director", degree: "M.COM, FCA, CS, Phd.", image: directorImage },
    { name: "Mr. Suren S", role: "Chief Executive Officer", degree: "B.E.", image: ceoImage },
    { name: "Mr. Gunasekaran S", role: "Chief Operating Officer", degree: "DEE", image: cooImage },
    { name: "Mr. Selvakumar D", role: "Chief Administrative Officer", degree: "M.A", image: caoImage },
    { name: "Mr. Avinash Gopalakrishnan", role: "Director", degree: "MBA", image: dirAviImage },
    { name: "Mr. Venkatraman Sankar", role: "Director", degree: "B.Sc., FCA", image: dirVenkatImage },
  ];

  const coreLeadershipTeam = [
    { name: "Mr. Sridhar M P", role: "Vice President Gold Loans", degree: "M.Tech", image: vpbSridharImage },
    { name: "Mr. Gowtham D S", role: "Vice President Property Loans", degree: "B.B.A., L.L.B.", image: vpbGowthamImage },
    { name: "Mr. Selvaraj", role: "Vice President Operations" ,degree: undefined, image: selvarajImage },
    { name: "Mr. Prem Karnan", role: "Vice President Technology", degree: "B.E.", image: vptPremImage },
    { name: "Mr. Eashwar Ram K", role: "Associate Vice President Technology", degree: "B.Tech", image: avpEashwarImage },
    { name: "Ms. Sabarishni Krishnakumar", role: "Associate Vice President Property Loans", degree: "B.E.", image: avpSabarishniImage },
    { name: "Mr. Sarun Sanjay", role: "Associate Vice President Gold Loans", degree: "B.C.A.", image: avpSarunImage },
    
  ];

  const companySecratory = [
    { name: "Mr. Somasundaram G", role: "Company Secretary", degree: "B.Com, LLB, FCS", image: secsomaInage },
    { name: "Mr. Sivashanmugham P", role: "Chief Advisor", degree:" M. B. A", image: secsivasanImage },
    
  ];

  return (
    <div className="py-16 md:py-24" style={{ backgroundColor: "#F8F6F4" }}>
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes scaleX {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
          }
        }
        .animate-fade-in {
          animation: fadeIn 1s ease-out;
        }
        .animate-slide-up {
          animation: slideUp 0.8s ease-out;
          animation-fill-mode: both;
        }
        .animate-scale-x {
          animation: scaleX 0.8s ease-out 0.5s;
          animation-fill-mode: both;
          transform-origin: center;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Title Section */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#0A1C36] mb-4 animate-slide-up">
            Our Leadership
          </h2>
          <p
            className="text-xl text-[#4A4A4A] max-w-3xl mx-auto animate-slide-up"
            style={{ animationDelay: "0.2s" }}
          >
            Meet the experienced professionals driving our vision and growth
          </p>
        </div>

        {/* Leadership Team Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-[#0A1C36] mb-4 animate-slide-up">
              Leadership Team
            </h3>
            <div className="w-24 h-1 bg-[#E9AD2C] mx-auto animate-scale-x"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {leadershipTeam.map((leader, index) => (
              <LeaderCard
                key={leader.name}
                name={leader.name}
                role={leader.role}
                degree={leader.degree}
                image={leader.image}
                delay={index * 100}
              />
            ))}
          </div>
        </div>

        {/* Company Secretary Section */}
<div className="mb-20">
  <div className="text-center mb-12">
    <h3 className="text-3xl font-bold text-[#0A1C36] mb-4 animate-slide-up">
      Company Secretary
    </h3>
    <div className="w-24 h-1 bg-[#E9AD2C] mx-auto animate-scale-x"></div>
  </div>

  {/* KEY CHANGE: 
    1. 'flex': Enables flexbox.
    2. 'justify-center': Centers items horizontally regardless of count.
    3. 'flex-wrap': Allows items to wrap onto the next line if the screen is too small.
    4. 'gap-8': Adds spacing between the cards (adjust as needed).
  */}
  <div className="flex justify-center items-stretch flex-wrap gap-8">
    {companySecratory.map((leader, index) => (
      <div key={leader.name} className="w-full max-w-sm">
        <LeaderCard
          name={leader.name}
          role={leader.role}
          degree={leader.degree}
          image={leader.image}
          delay={index * 100}
        />
      </div>
    ))}
  </div>
</div>

        {/* Core Leadership Team Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-[#0A1C36] mb-4 animate-slide-up">
              Core Leadership Team
            </h3>
            <div className="w-24 h-1 bg-[#D85622] mx-auto animate-scale-x"></div>
          </div>

          {/* KEY CHANGE: Use Flexbox for Centering and Wrapping */}
          <div className="flex flex-wrap justify-center gap-8 items-stretch">
            {coreLeadershipTeam.map((leader, index) => (
              // Wrap the LeaderCard in a div to control its responsive width
              <div key={leader.name} className="w-full max-w-sm sm:max-w-md lg:max-w-xs">
                <LeaderCard
                  name={leader.name}
                  role={leader.role}
                  degree={leader.degree}
                  image={leader.image}
                  delay={index * 150}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
