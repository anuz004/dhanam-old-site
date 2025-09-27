interface LeaderCardProps {
  readonly name: string;
  readonly title: string;
  readonly bio: string;
  readonly fullBio: string;
  readonly delay: number;
  readonly variant?: 'gold' | 'navy' | 'slate';
  readonly isReversed?: boolean;
}

function LeaderCard({ name, title, bio, fullBio, delay, variant = 'gold', isReversed = false }: LeaderCardProps) {
  const variants = {
    gold: {
      container: "bg-white shadow-xl rounded-3xl overflow-hidden border border-[#E9AD2C]/20",
      imageContainer: "bg-gradient-to-br from-[#E9AD2C]/20 to-[#E9AD2C]/10",
      titleColor: "text-[#E9AD2C]",
      nameColor: "text-[#0A1C36]",
      bioColor: "text-[#4A4A4A]",
      accentLine: "bg-[#E9AD2C]"
    },
    navy: {
      container: "bg-[#0A1C36] shadow-xl rounded-3xl overflow-hidden",
      imageContainer: "bg-gradient-to-br from-[#708090]/30 to-[#708090]/20",
      titleColor: "text-[#E9AD2C]",
      nameColor: "text-white",
      bioColor: "text-gray-200",
      accentLine: "bg-[#E9AD2C]"
    },
    slate: {
      container: "bg-gray-50 shadow-xl rounded-3xl overflow-hidden border border-gray-200",
      imageContainer: "bg-gradient-to-br from-[#708090]/20 to-[#708090]/10",
      titleColor: "text-[#708090]",
      nameColor: "text-[#0A1C36]",
      bioColor: "text-[#4A4A4A]",
      accentLine: "bg-[#708090]"
    }
  };

  const currentVariant = variants[variant];

  return (
    <div
      className={`${currentVariant.container} transition-all duration-500 hover:shadow-2xl hover:-translate-y-2`}
      data-aos="fade-up"
      data-aos-delay={delay}
    >
      <div className={`flex flex-col lg:flex-row ${isReversed ? 'lg:flex-row-reverse' : ''}`}>
        {/* Image Section */}
        <div className={`lg:w-2/5 ${currentVariant.imageContainer} p-8 flex items-center justify-center`}>
          <div className="relative">
            {/* Decorative background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#F8F6F4] to-white rounded-2xl transform rotate-3 opacity-50"></div>
            
            {/* Main image placeholder */}
            <div className="relative bg-white rounded-2xl p-6 shadow-lg">
              <div className="w-48 h-56 bg-gradient-to-br from-gray-200 to-gray-100 rounded-xl flex items-center justify-center">
                <svg className="w-20 h-20 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
              </div>
              
              {/* Name card overlay */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-md">
                <h3 className={`font-bold text-lg ${currentVariant.nameColor}`}>{name}</h3>
                <p className={`text-sm ${currentVariant.titleColor} font-semibold`}>{title}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="lg:w-3/5 p-8 lg:p-12">
          {/* Accent line */}
          <div className={`w-16 h-1 ${currentVariant.accentLine} mb-6`}></div>
          
          <h2 className={`text-2xl lg:text-3xl font-bold ${currentVariant.nameColor} mb-2`}>
            {name}
          </h2>
          <p className={`text-lg ${currentVariant.titleColor} font-semibold mb-6`}>
            {title}
          </p>
          
          {/* Short bio */}
          <p className={`${currentVariant.bioColor} text-base leading-relaxed mb-6`}>
            {bio}
          </p>
          
          {/* Detailed bio */}
          <div className={`${currentVariant.bioColor} text-sm leading-relaxed space-y-4`}>
            {fullBio.split('\n').map((paragraph, index) => (
              <p key={`bio-${name}-${index}`}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Leadership() {
  return (
    <div className="py-16 md:py-24" style={{ backgroundColor: '#F8F6F4' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2
            className="text-4xl md:text-5xl font-extrabold text-[#0A1C36] mb-4"
            data-aos="fade-up"
          >
            Executive Leadership & Board
          </h2>
          <p
            className="text-xl text-[#4A4A4A] max-w-3xl mx-auto"
            data-aos="fade-up"
            data-aos-delay={100}
          >
            A team of seasoned financial experts dedicated to strategic vision, risk management, and client success.
          </p>
        </div>

        {/* --- Leader Cards Grid --- */}
        <div className="space-y-16 max-w-6xl mx-auto">
          <LeaderCard
            name="Rajesh Sharma"
            title="Chief Executive Officer"
            bio="25+ years in banking & financial services. Former VP at ICICI Bank. MBA Finance from IIM Bangalore."
            fullBio="A visionary leader with extensive experience in strategic planning, team leadership, and business development across retail and corporate banking segments. His expertise spans digital transformation, risk management, and regulatory compliance.\n\nRajesh has been instrumental in driving growth initiatives and building sustainable business models. He brings deep understanding of Indian financial markets and has successfully led multiple large-scale projects worth over ₹5000 crores."
            delay={300}
            variant="gold"
            isReversed={false}
          />

          <LeaderCard
            name="Priya Patel"
            title="Chief Financial Officer"
            bio="CA with 20+ years experience. Former Finance Head at Bajaj Finserv. Expert in risk management & compliance."
            fullBio="An accomplished finance professional who specializes in financial planning, regulatory compliance, and investment strategies for sustainable growth. Her analytical approach and attention to detail have been crucial in maintaining financial stability.\n\nPriya has successfully managed portfolios exceeding ₹2000 crores and has been recognized for her expertise in financial modeling and strategic planning. She ensures all operations meet the highest regulatory standards."
            delay={400}
            variant="navy"
            isReversed={true}
          />

          <LeaderCard
            name="Amit Kumar"
            title="Chief Risk Officer"
            bio="18+ years in risk management. Former AVP at Mahindra Finance. Specialist in credit assessment & portfolio management."
            fullBio="A risk management expert with deep expertise in developing comprehensive risk frameworks and ensuring regulatory compliance across diverse loan portfolios. His systematic approach has significantly reduced default rates.\n\nAmit's innovative risk assessment models have been adopted industry-wide. He has successfully managed risk for portfolios worth over ₹3000 crores while maintaining industry-leading NPL rates below 2%."
            delay={500}
            variant="slate"
            isReversed={false}
          />
        </div>

        {/* Milestones & Achievements Section */}
        <div className="mt-24 max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h3
              className="text-3xl md:text-4xl font-bold text-[#0A1C36] mb-4"
              data-aos="fade-up"
            >
              Milestones & Achievements
            </h3>
            <p
              className="text-lg text-[#4A4A4A] max-w-2xl mx-auto"
              data-aos="fade-up"
              data-aos-delay={100}
            >
              Key accomplishments that showcase our growth and commitment to excellence
            </p>
          </div>

          <div className="grid md:grid-cols-1 gap-6">
            {[
              "Transitioned from community micro-lending (Kulu loans) to professional secured lending.",
              "Built a portfolio of ₹100+ Crore in LAP and Gold Loans.",
              "Expanded to 37 branches across Tamil Nadu.",
              "Trusted by thousands of customers for quick and reliable financial services.",
              "Preparing for public listing as part of our next growth phase."
            ].map((achievement, index) => (
              <div
                key={achievement}
                className="flex items-start gap-4 bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-[#E9AD2C]/10 hover:border-[#E9AD2C]/30 transition-all duration-300 hover:shadow-lg"
                data-aos="fade-up"
                data-aos-delay={200 + index * 100}
              >
                <div className="flex-shrink-0 w-8 h-8 bg-[#E9AD2C] rounded-full flex items-center justify-center mt-1">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-[#0A1C36] font-medium leading-relaxed flex-1">
                  {achievement}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}