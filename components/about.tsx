import Hero from './about/hero'
import CompanyOverview from './about/company-overview'
import Leadership from './about/leadership'
import VisionMission from './about/journey'
import Certifications from './about/certifications'
import Footer from './ui/footer'

export default function About() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="pt-29 pb-16 md:pt-28 md:pb-24">
            
            {/* Hero Section */}
            <Hero />
            
            {/* Company Overview */}
            <CompanyOverview />

            {/* Leadership Section*/} 
            <Leadership />
            

            {/* Vision & Mission */}
            <VisionMission />

            {/* Certifications */}
            <Certifications />

          </div>
        </div>
      </section>
      
      {/* Footer - Full Width */}
      <Footer />
    </>
  );
}