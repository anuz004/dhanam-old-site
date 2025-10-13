import Image from "next/image";
import cloudinaryMapping from "../../lib/getCloudinaryMapping";

interface CertificationItemProps {
  readonly title: string;
  readonly description: string;
  readonly imageSrc: string;
  readonly color: 'gold' | 'navy' | 'slate';
  readonly delay: number;
}

function CertificationItem({ title, description, imageSrc, color, delay }: CertificationItemProps) {
  const colors = {
    gold: {
      bg: 'bg-gradient-to-br from-[#E9AD2C]/10 to-[#E9AD2C]/5',
      border: 'border-[#E9AD2C]/20 hover:border-[#E9AD2C]/40',
      shadow: 'hover:shadow-[#E9AD2C]/10'
    },
    navy: {
      bg: 'bg-gradient-to-br from-[#A0522D]/10 to-[#A0522D]/5',
      border: 'border-[#A0522D]/20 hover:border-[#A0522D]/40',
      shadow: 'hover:shadow-[#A0522D]/10'
    },
    slate: {
      bg: 'bg-gradient-to-br from-[#708090]/10 to-[#708090]/5',
      border: 'border-[#708090]/20 hover:border-[#708090]/40',
      shadow: 'hover:shadow-[#708090]/10'
    }
  };

  const currentColor = colors[color];

  return (
    <div
      className={`${currentColor.bg} p-6 rounded-3xl border ${currentColor.border} transition-all duration-300 hover:shadow-2xl ${currentColor.shadow} group hover:-translate-y-2`}
      data-aos="fade-up"
      data-aos-delay={delay}
    >
      <div className="mb-6 overflow-hidden rounded-2xl bg-white p-4 shadow-lg group-hover:shadow-xl transition-shadow duration-300">
        <Image
          src={imageSrc}
          alt={title}
          width={300}
          height={200}
          className="w-full h-32 object-contain group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <h4 className="text-xl font-bold text-[#0A1C36] mb-3">{title}</h4>
      <p className="text-[#4A4A4A] leading-relaxed">{description}</p>
    </div>
  );
}

export default function Certifications() {
  const certifications = [
    {
      title: 'RBI Licensed NBFC',
      description: 'Licensed and registered as a Non-Banking Financial Company with the Reserve Bank of India, ensuring regulatory compliance and operational excellence.',
  imageSrc: cloudinaryMapping['/images/RBI.png']?.secure_url || '/images/RBI.png',
      color: 'gold' as const,
      delay: 200
    },
    {
      title: 'Government Compliant',
      description: 'Fully compliant with all Government of India financial regulations, maintaining transparency and adhering to statutory requirements.',
      imageSrc: cloudinaryMapping['/images/govcomplaint.jpeg']?.secure_url || '/images/govcomplaint.jpeg',
      color: 'navy' as const,
      delay: 300
    },
    {
      title: 'Audit & Governance',
      description: 'Maintaining the highest standards of auditing, governance, and ethical business practices with regular compliance monitoring.',
      imageSrc: cloudinaryMapping['/images/audit_and_governance.png']?.secure_url || '/images/audit_and_governance.png',
      color: 'slate' as const,
      delay: 400
    }
  ];

  return (
    <div className="mb-24">
      <div className="text-center mb-16">
        <h2
          className="text-3xl md:text-5xl font-bold text-[#0A1C36] mb-4"
          data-aos="fade-up"
        >
          Certifications & Registrations
        </h2>
        <p
          className="text-lg text-[#4A4A4A] max-w-3xl mx-auto"
          data-aos="fade-up"
          data-aos-delay={100}
        >
          We operate with full compliance and transparency
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {certifications.map((cert) => (
          <CertificationItem
            key={cert.title}
            title={cert.title}
            description={cert.description}
            imageSrc={cert.imageSrc}
            color={cert.color}
            delay={cert.delay}
          />
        ))}
      </div>
    </div>
  );
}