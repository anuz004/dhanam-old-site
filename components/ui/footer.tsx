import Logo from "./logo";
import Image from "next/image";
import FooterIllustration from "@/public/images/footer-illustration.svg";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-[#D85622] via-[#C74B1A] to-[#8E2C05] text-white">
      {/* Decorative blur and gradient glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-[#ffffff1a] rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#D85622]/30 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-14 sm:px-8">
        {/* Top section with logo and tagline */}
        <div className="flex flex-col items-center text-center mb-12" data-aos="fade-up">
          <div className="mb-4">
            <Logo />
          </div>
          <p className="max-w-xl text-[#FFF8F4]/90 text-sm sm:text-base">
            Empowering your financial future with trust, transparency, and excellence.
          </p>
          <div className="mt-4 h-[2px] w-24 bg-gradient-to-r from-[#E9AD2C] via-white to-[#E9AD2C] rounded-full"></div>
        </div>

        {/* Grid Links */}
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4 text-sm" data-aos="fade-up" data-aos-delay={150}>
          {/* Block */}
          {[
            {
              title: "Products & Services",
              links: ["Gold Loans", "Loan Against Property", "Investment Opportunities", "Apply Now"],
            },
            {
              title: "Company",
              links: ["About Us", "Leadership", "Careers", "CSR Activities", "Branch Locator"],
            },
            {
              title: "Investors",
              links: ["Annual Reports", "Quarterly Results", "Corporate Governance", "Public Disclosures"],
            },
            {
              title: "Support & Legal",
              links: ["Customer Login", "Pay Online", "Privacy Policy", "Fair Practice Code", "Grievance Redressal"],
            },
          ].map((block, i) => (
            <div key={i}>
              <h3 className="text-base font-semibold text-[#E9AD2C] mb-3">{block.title}</h3>
              <ul className="space-y-2">
                {block.links.map((link, j) => (
                  <li key={j}>
                    <a
                      href="#0"
                      className="text-[#FFF8F4]/90 transition-all duration-200 hover:text-white hover:translate-x-1 inline-block"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="mt-12 border-t border-[#ffffff33]"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between text-center md:text-left mt-8 gap-6">
          <div>
            <p className="text-sm text-[#FFF8F4]/90">
              © {new Date().getFullYear()} Dhanam Investment and Finance Pvt. Ltd. All Rights Reserved.
            </p>
            <p className="text-xs text-[#FFF8F4]/70 mt-1">
              RBI Licensed NBFC | CERSAI Registered
            </p>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="mailto:contact@dhanam.finance"
              className="text-[#E9AD2C] hover:text-white transition-all text-sm"
            >
              contact@dhanam.finance
            </a>
            <a
              href="tel:+917305022272"
              className="text-[#E9AD2C] hover:text-white transition-all text-sm"
            >
              +91 73050 22272
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4 justify-center md:justify-end">
            {[
              {
                icon: (
                  <path d="M23.3 8H8.7c-.4 0-.7.3-.7.7v14.7c0 .3.3.6.7.6h14.7c.4 0 .7-.3.7-.7V8.7c-.1-.4-.4-.7-.8-.7zM12.7 21.6h-2.3V14h2.4v7.6h-.1zM11.6 13c-.8 0-1.4-.7-1.4-1.4 0-.8.6-1.4 1.4-1.4.8 0 1.4.6 1.4 1.4-.1.7-.7 1.4-1.4 1.4zM21.6 21.6H19.3V18c0-1.4-.6-1.8-1.2-1.8-.7 0-1.4.4-1.4 1.8v3.6h-2.3V14h2.3v1c.3-.6 1.1-1.2 2.2-1.2 1.1 0 2.8.9 2.8 3.2v4.6h-.1z" />
                ),
              },
              {
                icon: (
                  <path d="M14.023 24L14 17h-3v-3h3v-2c0-2.7 1.672-4 4.08-4 1.153 0 2.144.086 2.433.124v2.821h-1.67c-1.31 0-1.563.623-1.563 1.536V14H21l-1 3h-2.72v7h-3.257z" />
                ),
              },
              {
                icon: (
                  <>
                    <path d="M16 11.37A4.63 4.63 0 1 0 20.63 16 4.63 4.63 0 0 0 16 11.37zm0 7.64a3 3 0 1 1 3-3 3 3 0 0 1-3 3z" />
                    <path d="M21.23 9.73a1.08 1.08 0 1 0-1.08 1.08 1.08 1.08 0 0 0 1.08-1.08z" />
                    <path d="M20.54 6h-9.08A5.46 5.46 0 0 0 6 11.46v9.08A5.46 5.46 0 0 0 11.46 26h9.08A5.46 5.46 0 0 0 26 20.54v-9.08A5.46 5.46 0 0 0 20.54 6zM24.35 20.54a3.82 3.82 0 0 1-3.81 3.81h-9.08a3.82 3.82 0 0 1-3.81-3.81v-9.08a3.82 3.82 0 0 1 3.81-3.81h9.08a3.82 3.82 0 0 1 3.81 3.81z" />
                  </>
                ),
              },
            ].map((s, i) => (
              <a
                key={i}
                href="#0"
                className="transition-transform transform hover:scale-110 hover:text-white text-[#E9AD2C]"
              >
                <svg
                  className="h-6 w-6 fill-current"
                  viewBox="0 0 32 32"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {s.icon}
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
