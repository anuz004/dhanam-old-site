import FaviconImage from "@/public/images/logo.png";
import cloudinaryMapping from "../lib/getCloudinaryMapping";

export default function HeroHome() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero content */}
        <div className="py-0 md:py-4 mt-16 md:mt-20">
          
          {/* Company Logo */}
          <div 
            className="mx-auto flex justify-center mb-4" 
            data-aos="fade-up" 
            data-aos-delay={100}
          >
            <img
              src={cloudinaryMapping['/images/logo.png']?.secure_url || FaviconImage.src}
              alt="Dhanam Investment and Finance Logo"
              className="w-[600px] h-[420px] object-contain max-w-full h-auto"
            />
          </div>

          {/* Section header */}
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
          <div className="mx-auto max-w-3xl text-center mb-4">
            <p
              className="text-base text-[#4A4A4A] leading-relaxed md:text-lg"
              data-aos="fade-up"
              data-aos-delay={300}
            >
              Empowering your financial dreams with secure, transparent, and customer-centric lending solutions. Experience excellence in every transaction.
            </p>
          </div>

          {/* Apply Now Button — Golden Animated */}
          <div className="flex justify-center" data-aos="fade-up" data-aos-delay={400}>
            <button
              type="button"
              className="group relative z-10 inline-flex items-center gap-3 px-8 py-3 rounded-full
              bg-white backdrop-blur-md text-yellow-600 font-semibold border-2 border-yellow-300 shadow-xl overflow-hidden
              transition-all duration-300 ease-out hover:text-gray-900"
            >
              {/* Sliding gold glow layer */}
              <span
                className="absolute inset-y-0 left-0 w-full rounded-full 
                before:content-[''] before:absolute before:inset-y-0 before:left-0 before:w-full before:rounded-full
                before:bg-gradient-to-r before:from-yellow-400 before:via-yellow-300 before:to-yellow-500
                before:transform before:-translate-x-full group-hover:before:translate-x-0
                before:transition-transform before:duration-700 before:ease-in-out before:-z-10"
                aria-hidden="true"
              />

              {/* Soft reflection under the button */}
              <span
                className="absolute top-full left-0 w-full h-6 rounded-full
                after:content-[''] after:absolute after:inset-0
                after:bg-gradient-to-r after:from-yellow-400/30 after:to-yellow-500/10
                after:blur-2xl after:opacity-70 after:transform after:translate-y-3 after:scale-y-75 after:-z-20
                pointer-events-none"
                aria-hidden="true"
              />

              {/* Label + Rotating Icon */}
              <span className="relative z-20 flex items-center gap-3">
                <span>Apply Now</span>
                <svg
                  className="w-6 h-6 p-1 rounded-full border border-yellow-400 text-yellow-500 transform rotate-45
                  transition-transform duration-300 group-hover:rotate-90 group-hover:bg-yellow-400 group-hover:text-white"
                  viewBox="0 0 16 19"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M7 18C7 18.5523 7.44772 19 8 19C8.55228 19 9 18.5523 9 18H7ZM8.70711 0.292893C8.31658 -0.0976311 7.68342 -0.0976311 7.29289 0.292893L0.928932 6.65685C0.538408 7.04738 0.538408 7.68054 0.928932 8.07107C1.31946 8.46159 1.95262 8.46159 2.34315 8.07107L8 2.41421L13.6569 8.07107C14.0474 8.46159 14.6805 8.46159 15.0711 8.07107C15.4616 7.68054 15.4616 7.04738 15.0711 6.65685L8.70711 0.292893ZM9 18L9 1H7L7 18H9Z"
                    className="fill-current"
                  />
                </svg>
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}