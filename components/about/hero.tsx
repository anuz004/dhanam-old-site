export default function AboutHero() {
  return (
    <div className="text-center mb-20">
      <div className="inline-flex items-center px-4 py-2 rounded-full bg-[#E9AD2C]/10 border border-[#E9AD2C]/20 mb-6" data-aos="fade-up">
        <span className="text-[#E9AD2C] text-sm font-semibold">RBI Licensed NBFC</span>
      </div>
      <div className="text-center mb-3">
            <h1
              className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,var(--color-deep-navy-blue),var(--color-rich-gold),var(--color-primary-text),var(--color-muted-slate-blue),var(--color-deep-navy-blue))] bg-[length:200%_auto] bg-clip-text font-nacelle text-3xl font-semibold text-transparent md:text-4xl lg:text-5xl"
              data-aos="fade-up"
              data-aos-delay={200}
            >
              Simple loans, quick financial solutions
            </h1>
          </div>
      <p
        className="text-xl text-[#4A4A4A] max-w-3xl mx-auto leading-relaxed"
        data-aos="fade-up"
        data-aos-delay={200}
      >
        A growing NBFC with 37 branches across Tamil Nadu, specializing in Gold Loans and Loan Against Property with a portfolio of ₹100+ Crore.
      </p>
    </div>
  );
}