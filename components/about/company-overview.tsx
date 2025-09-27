interface StatCardProps {
  readonly number: string;
  readonly label: string;
  readonly icon: React.ReactNode;
  readonly delay: number;
}

function StatCard({ number, label, icon, delay }: StatCardProps) {
  return (
    <div
      className="group bg-gradient-to-br from-white to-[#F8F6F4]/50 border border-[#E9AD2C]/10 hover:border-[#E9AD2C]/30 p-6 rounded-3xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#E9AD2C]/10"
      data-aos="fade-up"
      data-aos-delay={delay}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="w-12 h-12 bg-[#E9AD2C]/10 group-hover:bg-[#E9AD2C]/20 rounded-2xl flex items-center justify-center transition-colors duration-300">
          {icon}
        </div>
      </div>
      <div className="text-3xl md:text-4xl font-bold text-[#0A1C36] mb-2">{number}</div>
      <div className="text-[#4A4A4A] font-medium">{label}</div>
    </div>
  );
}

interface ServiceCardProps {
  readonly title: string;
  readonly description: string;
  readonly features: string[];
  readonly icon: React.ReactNode;
  readonly variant: 'gold' | 'property';
  readonly delay: number;
}

function ServiceCard({ title, description, features, icon, variant, delay }: ServiceCardProps) {
  const variants = {
    gold: {
      gradient: "bg-gradient-to-br from-[#E9AD2C]/5 via-[#E9AD2C]/10 to-[#E9AD2C]/5",
      border: "border-[#E9AD2C]/20 hover:border-[#E9AD2C]/40",
      iconBg: "bg-gradient-to-br from-[#E9AD2C] to-[#E9AD2C]/80",
      accent: "text-[#E9AD2C]"
    },
    property: {
      gradient: "bg-gradient-to-br from-[#0A1C36]/5 via-[#0A1C36]/10 to-[#0A1C36]/5",
      border: "border-[#0A1C36]/20 hover:border-[#0A1C36]/40",
      iconBg: "bg-gradient-to-br from-[#0A1C36] to-[#0A1C36]/80",
      accent: "text-[#0A1C36]"
    }
  };

  const currentVariant = variants[variant];

  return (
    <div
      className={`group ${currentVariant.gradient} border ${currentVariant.border} p-8 rounded-3xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl relative overflow-hidden`}
      data-aos="fade-up"
      data-aos-delay={delay}
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/20 to-transparent rounded-full transform translate-x-16 -translate-y-16"></div>
      
      {/* Icon */}
      <div className={`w-16 h-16 ${currentVariant.iconBg} rounded-3xl flex items-center justify-center mb-6 shadow-lg group-hover:shadow-xl transition-shadow duration-300`}>
        {icon}
      </div>

      {/* Content */}
      <h3 className="text-2xl md:text-3xl font-bold text-[#0A1C36] mb-4">{title}</h3>
      <p className="text-[#4A4A4A] text-lg mb-6 leading-relaxed">{description}</p>
      
      {/* Features */}
      <ul className="space-y-3">
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-3">
            <div className={`w-2 h-2 rounded-full ${variant === 'gold' ? 'bg-[#E9AD2C]' : 'bg-[#0A1C36]'}`}></div>
            <span className="text-[#4A4A4A] font-medium">{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <div className="mt-8">
        <div className={`inline-flex items-center gap-2 ${currentVariant.accent} font-semibold group-hover:gap-3 transition-all duration-300`}>
          <span>Learn More</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function CompanyOverview() {
  return (
    <section className="py-20 bg-gradient-to-b from-white via-[#F8F6F4]/20 to-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Hero Section */}
        <div className="text-center mb-20">
          <div data-aos="fade-up" className="mb-8">
            <div className="inline-flex items-center gap-3 bg-[#E9AD2C]/10 text-[#E9AD2C] px-6 py-3 rounded-full font-semibold text-lg mb-6">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              RBI Licensed NBFC
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-[#0A1C36] mb-8">
              Trusted Financial{' '}
              <span className="block text-[#E9AD2C]">Solutions</span>
            </h1>
            <p className="text-xl md:text-2xl text-[#4A4A4A] max-w-4xl mx-auto leading-relaxed">
              <strong className="text-[#0A1C36]">Dhanam Investment and Finance</strong> is transforming financial access across Tamil Nadu with transparent, customer-first lending solutions.
            </p>
          </div>

          {/* Key Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <StatCard
              number="37+"
              label="Branches"
              delay={100}
              icon={
                <svg className="w-6 h-6 text-[#E9AD2C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              }
            />
            <StatCard
              number="₹100+"
              label="Crore Portfolio"
              delay={200}
              icon={
                <svg className="w-6 h-6 text-[#E9AD2C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              }
            />
            <StatCard
              number="5+"
              label="Years Experience"
              delay={300}
              icon={
                <svg className="w-6 h-6 text-[#E9AD2C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
            />
            <StatCard
              number="1000+"
              label="Happy Customers"
              delay={400}
              icon={
                <svg className="w-6 h-6 text-[#E9AD2C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                </svg>
              }
            />
          </div>
        </div>

        {/* Company Story */}
        <div className="mb-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div data-aos="fade-right">
              <h2 className="text-4xl md:text-5xl font-bold text-[#0A1C36] mb-8">
                Our Story
              </h2>
              <div className="space-y-6 text-lg text-[#4A4A4A] leading-relaxed">
                <p>
                  We began our journey with a simple mission: <strong className="text-[#0A1C36]">empowering women through community-based group loans (Kulu loans)</strong>. These grassroots efforts helped families take their first steps toward financial independence and showed us the transformative power of accessible credit.
                </p>
                <p>
                  Today, we've evolved into a <strong className="text-[#0A1C36]">professional NBFC with RBI certification</strong>, serving customers across 37 branches in Tamil Nadu. Our growth reflects our commitment to transparency, competitive rates, and customer-first service.
                </p>
                <div className="bg-gradient-to-r from-[#E9AD2C]/10 to-[#0A1C36]/10 p-6 rounded-2xl border border-[#E9AD2C]/20">
                  <p className="text-[#0A1C36] font-semibold text-xl">
                    "Setting our sights on becoming one of India's most trusted NBFCs — and preparing for our next milestone of going public."
                  </p>
                </div>
              </div>
            </div>
            <div data-aos="fade-left" className="relative">
              <div className="relative bg-gradient-to-br from-[#0A1C36] to-[#0A1C36]/80 p-8 rounded-3xl text-white">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#E9AD2C]/20 rounded-full transform translate-x-8 -translate-y-8"></div>
                <div className="relative">
                  <h3 className="text-2xl font-bold mb-6">Why Choose Dhanam?</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-[#E9AD2C] rounded-full mt-2"></div>
                      <span>Lower interest rates than market leaders</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-[#E9AD2C] rounded-full mt-2"></div>
                      <span>Higher value per gram of gold</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-[#E9AD2C] rounded-full mt-2"></div>
                      <span>Faster, transparent, hassle-free processes</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-[#E9AD2C] rounded-full mt-2"></div>
                      <span>Full regulatory compliance and transparency</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Our Services */}
        <div className="mb-20">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0A1C36] mb-6">
              Our Lending Solutions
            </h2>
            <p className="text-xl text-[#4A4A4A] max-w-3xl mx-auto leading-relaxed">
              Comprehensive financial products designed to meet your personal and business needs with competitive rates and flexible terms.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <ServiceCard
              title="Gold Loans"
              description="Secure loans against your gold with the highest value per gram and flexible repayment options."
              features={[
                "Higher value per gram of gold",
                "Quick processing within hours",
                "Flexible EMI options",
                "Safe and secure gold storage",
                "Competitive interest rates"
              ]}
              variant="gold"
              delay={100}
              icon={
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              }
            />
            
            <ServiceCard
              title="Loan Against Property"
              description="Leverage your property for business expansion or personal needs with competitive rates."
              features={[
                "Lower interest rates than market leaders",
                "For individuals and businesses",
                "Transparent and hassle-free process",
                "Flexible tenure options",
                "Quick approval and disbursal"
              ]}
              variant="property"
              delay={200}
              icon={
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              }
            />
          </div>
        </div>

      </div>
    </section>
  );
}