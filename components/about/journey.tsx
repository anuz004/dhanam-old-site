interface VisionMissionCardProps {
  readonly title: string;
  readonly content: string | string[];
  readonly icon: React.ReactNode;
  readonly delay: number;
  readonly variant: 'vision' | 'mission';
}

function VisionMissionCard({ title, content, icon, delay, variant }: VisionMissionCardProps) {
  const variants = {
    vision: {
      container: "bg-gradient-to-br from-[#0A1C36] to-[#0A1C36]/90 text-white",
      iconBg: "bg-[#E9AD2C]",
      titleColor: "text-white",
      contentColor: "text-gray-100"
    },
    mission: {
      container: "bg-gradient-to-br from-[#F8F6F4] to-white border border-[#E9AD2C]/20",
      iconBg: "bg-[#E9AD2C]",
      titleColor: "text-[#0A1C36]",
      contentColor: "text-[#4A4A4A]"
    }
  };

  const currentVariant = variants[variant];

  return (
    <div
      className={`${currentVariant.container} p-8 md:p-12 rounded-3xl shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:shadow-3xl relative overflow-hidden`}
      data-aos="fade-up"
      data-aos-delay={delay}
    >
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#E9AD2C]/10 to-transparent rounded-full transform translate-x-16 -translate-y-16"></div>
      
      {/* Icon */}
      <div className={`w-16 h-16 ${currentVariant.iconBg} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}>
        {icon}
      </div>

      {/* Title */}
      <h3 className={`text-3xl md:text-4xl font-bold ${currentVariant.titleColor} mb-6`}>
        {title}
      </h3>

      {/* Content */}
      <div className={`${currentVariant.contentColor} leading-relaxed`}>
        {Array.isArray(content) ? (
          <ul className="space-y-4">
            {content.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#E9AD2C] rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-lg">{item}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-lg md:text-xl leading-relaxed">{content}</p>
        )}
      </div>
    </div>
  );
}

export default function VisionMission() {
  const visionMissionData = {
    vision: {
      title: "Our Vision",
      content: "To emerge as a leading NBFC in India by delivering transparent, affordable, and customer-first financial solutions that help people unlock opportunities and achieve their goals.",
      icon: (
        <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
          <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
          <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
        </svg>
      )
    },
    mission: {
      title: "Our Mission",
      content: [
        "Provide secure, quick, and transparent lending solutions backed by gold and property assets",
        "Support individuals and businesses in their growth journey with flexible financial products",
        "Maintain the highest standards of ethical practices and regulatory compliance in all operations",
        "Build lasting relationships based on trust while contributing to India's financial inclusion goals"
      ],
      icon: (
        <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
          <path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" />
        </svg>
      )
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-[#F8F6F4]/30">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20" data-aos="fade-up">
          <h2 className="text-4xl md:text-6xl font-bold text-[#0A1C36] mb-8">
            Vision & Mission
          </h2>
          <p className="text-xl text-[#4A4A4A] max-w-3xl mx-auto leading-relaxed">
            Our guiding principles that drive us to deliver exceptional financial solutions and build a prosperous future for our customers and communities.
          </p>
        </div>

        {/* Vision & Mission Cards */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Vision Card */}
          <VisionMissionCard
            title={visionMissionData.vision.title}
            content={visionMissionData.vision.content}
            icon={visionMissionData.vision.icon}
            delay={100}
            variant="vision"
          />

          {/* Mission Card */}
          <VisionMissionCard
            title={visionMissionData.mission.title}
            content={visionMissionData.mission.content}
            icon={visionMissionData.mission.icon}
            delay={200}
            variant="mission"
          />
        </div>

        {/* Bottom decorative element */}
        <div className="flex justify-center mt-20" data-aos="fade-up" data-aos-delay={400}>
          <div className="w-24 h-1 bg-gradient-to-r from-[#E9AD2C] to-[#0A1C36] rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
