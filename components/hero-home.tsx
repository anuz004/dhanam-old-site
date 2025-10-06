import FaviconImage from "@/public/images/logo.png";
import VIdeoThumb from "@/public/images/hero-image-01.jpg";

export default function HeroHome() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero content */}
        {/*
          ADJUSTMENT: Reduced the overall top/bottom padding 
          to pull the content closer together on mobile.
          The default py-8 md:py-12 is good, but let's be more aggressive
          for the initial content view.
        */}
        <div className="py-0 md:py-4 mt-16 md:mt-20">
          
          {/* Company Logo */}
          <div 
            // ADJUSTMENT: Reduced bottom margin (mb-4 instead of mb-6)
            className="mx-auto flex justify-center mb-4" 
            data-aos="fade-up" 
            data-aos-delay={100}
          >
            <img
              src={FaviconImage.src}
              alt="Dhanam Investment and Finance Logo"
              // Keep the large sizes, but ensure responsiveness if needed.
              // object-contain is correct to prevent cropping.
              className="w-[600px] h-[420px] object-contain max-w-full h-auto" 
            />
          </div>

          {/* Section header */}
          {/* ADJUSTMENT: Reduced bottom margin (mb-3 instead of mb-4) */}
          <div className="text-center mb-3">
            <h1
              className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,var(--color-deep-navy-blue),var(--color-rich-gold),var(--color-primary-text),var(--color-muted-slate-blue),var(--color-deep-navy-blue))] bg-[length:200%_auto] bg-clip-text font-nacelle text-3xl font-semibold text-transparent md:text-4xl lg:text-5xl"
              data-aos="fade-up"
              data-aos-delay={200}
            >
              Your Trusted Partner in Lending Excellence.
            </h1>
          </div>

          {/* Tagline */}
          {/* ADJUSTMENT: Reduced bottom margin (mb-4 instead of mb-6) */}
          <div className="mx-auto max-w-3xl text-center mb-4">
            <p
              className="text-base text-[#4A4A4A] leading-relaxed md:text-lg"
              data-aos="fade-up"
              data-aos-delay={300}
            >
              Empowering your financial dreams with secure, transparent, and customer-centric lending solutions. Experience excellence in every transaction.
            </p>
          </div>

          {/* Apply Now Button */}
          <div className="flex justify-center">
            <div data-aos="fade-up" data-aos-delay={400}>
              <a
                className="btn group inline-flex items-center bg-[linear-gradient(to_top,#E9AD2C,#E9AD2C_80%)] text-[#0A1C36] font-semibold px-8 py-3 text-base rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-[1.02]"
                href="#0"
              >
                <span className="relative inline-flex items-center">
                  Apply Now{' '}
                  <span className="ml-2 text-[#0A1C36]/80 transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}