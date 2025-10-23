import Image from "next/image";
import WorflowImg01 from "@/public/images/Gold_loan.png";
import WorflowImg02 from "@/public/images/LPA.png";
import WorflowImg03 from "@/public/images/NDC.png";
import Spotlight from "@/components/spotlight";
import cloudinaryMapping from "../lib/getCloudinaryMapping";

export default function Workflows() {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pb-12 md:pb-20">
          {/* Section header */}
          <div className="mx-auto max-w-3xl pb-12 text-center md:pb-20">
            <div className="inline-flex items-center gap-3 pb-3 before:h-px before:w-8 before:bg-[linear-gradient(to_right,transparent,#708090_50%)] after:h-px after:w-8 after:bg-[linear-gradient(to_left,transparent,#708090_50%)]">
              <span className="inline-flex bg-[linear-gradient(to_right,#E9AD2C,#708090)] bg-clip-text text-transparent">
                Our Services
              </span>
            </div>
            <h2 className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,#0A1C36,#E9AD2C,#0A1C36,#708090,#0A1C36)] bg-[length:200%_auto] bg-clip-text pb-4 font-nacelle text-3xl font-semibold text-transparent md:text-4xl">
              Core Financial Solutions.
            </h2>
            <p className="text-lg text-[#4A4A4A]">
              Optimize your capital structure with our essential lending and investment instruments.
              We deliver the clarity and resources required for decisive financial action.
            </p>
          </div>
          {/* Spotlight items */}
          <Spotlight className="group mx-auto grid max-w-sm items-start gap-6 lg:max-w-none lg:grid-cols-3">
            {/* Card 1 */}
            <a
              className="group/card relative h-full overflow-hidden rounded-2xl bg-[#4A4A4A] p-px before:pointer-events-none before:absolute before:-left-40 before:-top-40 before:z-10 before:h-80 before:w-80 before:translate-x-[var(--mouse-x)] before:translate-y-[var(--mouse-y)] before:rounded-full before:bg-[#E9AD2C]/80 before:opacity-0 before:blur-3xl before:transition-opacity before:duration-500 after:pointer-events-none after:absolute after:-left-48 after:-top-48 after:z-30 after:h-64 after:w-64 after:translate-x-[var(--mouse-x)] after:translate-y-[var(--mouse-y)] after:rounded-full after:bg-[#E9AD2C] after:opacity-0 after:blur-3xl after:transition-opacity after:duration-500 hover:after:opacity-20 group-hover:before:opacity-100"
              href="#0"
            >
              <div className="relative z-20 h-full overflow-hidden rounded-[inherit] bg-[#F8F6F4] shadow-lg border border-[#E9AD2C]/20">
                {/* Arrow */}
                <div
                  className="absolute right-6 top-6 flex h-8 w-8 items-center justify-center rounded-full border border-[#4A4A4A]/50 bg-[#708090]/80 text-[#F8F6F4] opacity-0 transition-opacity group-hover/card:opacity-100"
                  aria-hidden="true"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={9}
                    height={8}
                    fill="none"
                  >
                    <path
                      fill="#F8F6F4"
                      d="m4.92 8-.787-.763 2.733-2.68H0V3.443h6.866L4.133.767 4.92 0 9 4 4.92 8Z"
                    />
                  </svg>
                </div>
                {/* Image */}
                <Image
                  className="inline-flex"
                  src={cloudinaryMapping['/images/Gold_loan.png']?.secure_url || WorflowImg01}
                  width={350}
                  height={288}
                  alt="Workflow 01"
                />
                {/* Content */}
                <div className="p-6">
                  <div className="mb-3">
                    <span className="btn-sm relative rounded-full bg-[#E9AD2C]/20 border border-[#E9AD2C]/40 px-2.5 py-0.5 text-xs font-semibold hover:bg-[#E9AD2C]/30 transition-colors">
                      <span className="bg-[linear-gradient(to_right,#E9AD2C,#0A1C36)] bg-clip-text text-transparent">
                        Gold Loan
                      </span>
                    </span>
                  </div>
                  <p className="text-[#4A4A4A] leading-relaxed">
                    Unlock the value of your gold with quick approvals and competitive interest rates, 
                    designed to meet your immediate financial needs.
                  </p>
                </div>
              </div>
            </a>
            {/* Card 2 */}
            <a
              className="group/card relative h-full overflow-hidden rounded-2xl bg-[#4A4A4A] p-px before:pointer-events-none before:absolute before:-left-40 before:-top-40 before:z-10 before:h-80 before:w-80 before:translate-x-[var(--mouse-x)] before:translate-y-[var(--mouse-y)] before:rounded-full before:bg-[#E9AD2C]/80 before:opacity-0 before:blur-3xl before:transition-opacity before:duration-500 after:pointer-events-none after:absolute after:-left-48 after:-top-48 after:z-30 after:h-64 after:w-64 after:translate-x-[var(--mouse-x)] after:translate-y-[var(--mouse-y)] after:rounded-full after:bg-[#E9AD2C] after:opacity-0 after:blur-3xl after:transition-opacity after:duration-500 hover:after:opacity-20 group-hover:before:opacity-100"
              href="#0"
            >
              <div className="relative z-20 h-full overflow-hidden rounded-[inherit] bg-[#F8F6F4] shadow-lg border border-[#E9AD2C]/20">
                {/* Arrow */}
                <div
                  className="absolute right-6 top-6 flex h-8 w-8 items-center justify-center rounded-full border border-[#4A4A4A]/50 bg-[#708090]/80 text-[#F8F6F4] opacity-0 transition-opacity group-hover/card:opacity-100"
                  aria-hidden="true"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={9}
                    height={8}
                    fill="none"
                  >
                    <path
                      fill="#F8F6F4"
                      d="m4.92 8-.787-.763 2.733-2.68H0V3.443h6.866L4.133.767 4.92 0 9 4 4.92 8Z"
                    />
                  </svg>
                </div>
                {/* Image */}
                <Image
                  className="inline-flex"
                  src={cloudinaryMapping['/images/LPA.png']?.secure_url || WorflowImg02}
                  width={350}
                  height={288}
                  alt="Workflow 02"
                />
                {/* Content */}
                <div className="p-6">
                  <div className="mb-3">
                    <span className="btn-sm relative rounded-full bg-[#E9AD2C]/20 border border-[#E9AD2C]/40 px-2.5 py-0.5 text-xs font-semibold hover:bg-[#E9AD2C]/30 transition-colors">
                      <span className="bg-[linear-gradient(to_right,#E9AD2C,#0A1C36)] bg-clip-text text-transparent">
                        Loan Against Property (LAP)
                      </span>
                    </span>
                  </div>
                  <p className="text-[#4A4A4A] leading-relaxed">
                    Leverage your property's value for significant funding, ideal for business expansion, education,
                    or other major life expenses, with flexible repayment options.
                  </p>
                </div>
              </div>
            </a>
            {/* Card 3 */}
            <a
              className="group/card relative h-full overflow-hidden rounded-2xl bg-[#4A4A4A] p-px before:pointer-events-none before:absolute before:-left-40 before:-top-40 before:z-10 before:h-80 before:w-80 before:translate-x-[var(--mouse-x)] before:translate-y-[var(--mouse-y)] before:rounded-full before:bg-[#E9AD2C]/80 before:opacity-0 before:blur-3xl before:transition-opacity before:duration-500 after:pointer-events-none after:absolute after:-left-48 after:-top-48 after:z-30 after:h-64 after:w-64 after:translate-x-[var(--mouse-x)] after:translate-y-[var(--mouse-y)] after:rounded-full after:bg-[#E9AD2C] after:opacity-0 after:blur-3xl after:transition-opacity after:duration-500 hover:after:opacity-20 group-hover:before:opacity-100"
              href="#0"
            >
              <div className="relative z-20 h-full overflow-hidden rounded-[inherit] bg-[#F8F6F4] shadow-lg border border-[#E9AD2C]/20">
                {/* Arrow */}
                <div
                  className="absolute right-6 top-6 flex h-8 w-8 items-center justify-center rounded-full border border-[#4A4A4A]/50 bg-[#708090]/80 text-[#F8F6F4] opacity-0 transition-opacity group-hover/card:opacity-100"
                  aria-hidden="true"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={9}
                    height={8}
                    fill="none"
                  >
                    <path
                      fill="#F8F6F4"
                      d="m4.92 8-.787-.763 2.733-2.68H0V3.443h6.866L4.133.767 4.92 0 9 4 4.92 8Z"
                    />
                  </svg>
                </div>
                {/* Image */}
                <Image
                  className="inline-flex"
                  src={cloudinaryMapping['/images/NDC.png']?.secure_url || WorflowImg03}
                  width={350}
                  height={288}
                  alt="Workflow 03"
                />
                {/* Content */}
                <div className="p-6">
                  <div className="mb-3">
                    <span className="btn-sm relative rounded-full bg-[#E9AD2C]/20 border border-[#E9AD2C]/40 px-2.5 py-0.5 text-xs font-semibold hover:bg-[#E9AD2C]/30 transition-colors">
                      <span className="bg-[linear-gradient(to_left,#E9AD2C,#0A1C36)] bg-clip-text text-transparent">
                        Hybrid Loan (Gold + Property)
                      </span>
                    </span>
                  </div>
                  <p className="text-[#4A4A4A] leading-relaxed">
                    Combine the strength of your property and gold assets to unlock higher loan eligibility.
If your property value doesn’t fully cover your requirement, your gold can be pledged to bridge the gap, ensuring you get the amount you need with flexible repayment options and quick processing.
                  </p>
                </div>
              </div>
            </a>
          </Spotlight>
        </div>
      </div>
    </section>
  );
}
