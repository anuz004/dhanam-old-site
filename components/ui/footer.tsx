import Logo from "./logo";
import Image from "next/image";
import FooterIllustration from "@/public/images/footer-illustration.svg";

export default function Footer() {
  return (
    <footer className="bg-[#D85622]">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Footer illustration */}
        <div
          className="pointer-events-none absolute bottom-0 left-1/2 -z-10 -translate-x-1/2"
          aria-hidden="true"
        >
          <Image
            className="max-w-none"
            src={FooterIllustration}
            width={1076}
            height={378}
            alt="Footer illustration"
          />
        </div>
        <div className="grid grid-cols-2 justify-between gap-12 py-8 sm:grid-rows-[auto_auto] md:grid-cols-4 md:grid-rows-[auto_auto] md:py-12 lg:grid-cols-[repeat(4,minmax(0,140px))_1fr] lg:grid-rows-1 xl:gap-20">
          {/* 1st block - Products & Services */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-[#0A1C36]">Products & Services</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  className="text-[#F8F6F4] transition hover:text-[#2C69E9]"
                  href="#0"
                >
                  Gold Loans
                </a>
              </li>
              <li>
                <a
                  className="text-[#F8F6F4] transition hover:text-[#2C69E9]"
                  href="#0"
                >
                  Loan Against Property
                </a>
              </li>
              <li>
                <a
                  className="text-[#F8F6F4] transition hover:text-[#2C69E9]"
                  href="#0"
                >
                  Investment Opportunities
                </a>
              </li>
              <li>
                <a
                  className="text-[#F8F6F4] transition hover:text-[#2C69E9]"
                  href="#0"
                >
                  Apply Now
                </a>
              </li>
            </ul>
          </div>
          {/* 2nd block - Company */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-[#0A1C36]">Company</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  className="text-[#F8F6F4] transition hover:text-[#2C69E9]"
                  href="#0"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  className="text-[#F8F6F4] transition hover:text-[#2C69E9]"
                  href="#0"
                >
                  Leadership
                </a>
              </li>
              <li>
                <a
                  className="text-[#F8F6F4] transition hover:text-[#2C69E9]"
                  href="#0"
                >
                  Careers
                </a>
              </li>
              <li>
                <a
                  className="text-[#F8F6F4] transition hover:text-[#2C69E9]"
                  href="#0"
                >
                  CSR Activities
                </a>
              </li>
              <li>
                <a
                  className="text-[#F8F6F4] transition hover:text-[#2C69E9]"
                  href="#0"
                >
                  Branch Locator
                </a>
              </li>
            </ul>
          </div>
          {/* 3rd block - Investors */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-[#0A1C36]">Investors</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  className="text-[#F8F6F4] transition hover:text-[#2C69E9]"
                  href="#0"
                >
                  Annual Reports
                </a>
              </li>
              <li>
                <a
                  className="text-[#F8F6F4] transition hover:text-[#2C69E9]"
                  href="#0"
                >
                  Quarterly Results
                </a>
              </li>
              <li>
                <a
                  className="text-[#F8F6F4] transition hover:text-[#2C69E9]"
                  href="#0"
                >
                  Corporate Governance
                </a>
              </li>
              <li>
                <a
                  className="text-[#F8F6F4] transition hover:text-[#2C69E9]"
                  href="#0"
                >
                  Public Disclosures
                </a>
              </li>
            </ul>
          </div>
          {/* 4th block - Customer Support & Legal */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-[#0A1C36]">
              Support & Legal
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  className="text-[#F8F6F4] transition hover:text-[#2C69E9]"
                  href="#0"
                >
                  Customer Login
                </a>
              </li>
              <li>
                <a
                  className="text-[#F8F6F4] transition hover:text-[#2C69E9]"
                  href="#0"
                >
                  Pay Online
                </a>
              </li>
              <li>
                <a
                  className="text-[#F8F6F4] transition hover:text-[#2C69E9]"
                  href="#0"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  className="text-[#F8F6F4] transition hover:text-[#2C69E9]"
                  href="#0"
                >
                  Fair Practice Code
                </a>
              </li>
              <li>
                <a
                  className="text-[#F8F6F4] transition hover:text-[#2C69E9]"
                  href="#0"
                >
                  Grievance Redressal
                </a>
              </li>
            </ul>
          </div>
          {/* 5th block */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 lg:text-right">
            <div className="mb-3">
              <Logo />
            </div>
            <div className="text-sm">
              <p className="mb-3 text-[#F8F6F4]">
                © 2024 Dhanam Investment and Finance Pvt. Ltd.{' '}
                <span className="text-[#0A1C36]"> · </span>
                <a
                  className="text-[#F8F6F4] transition hover:text-[#2C69E9]"
                  href="#0"
                >
                  Terms & Conditions
                </a>
                {' · '}
                <a
                  className="text-[#F8F6F4] transition hover:text-[#2C69E9]"
                  href="#0"
                >
                  Privacy Policy
                </a>
              </p>
              <p className="text-xs text-[#F8F6F4] mb-3">
                RBI Licensed NBFC | CERSAI Registered | All Rights Reserved
              </p>
              <div className="mb-3">
                <span className="block text-[#F8F6F4] text-sm">Contact: <a href="mailto:contact@dhanam.finance" className="underline hover:text-[#E9AD2C]">contact@dhanam.finance</a></span>
                <span className="block text-[#F8F6F4] text-sm">Phone: <a href="tel:+917305022272" className="underline hover:text-[#E9AD2C]">+91 73050 22272</a></span>
              </div>
              <ul className="inline-flex gap-1">
                <li>
                  <a
                    className="flex items-center justify-center text-[#E9AD2C] transition hover:text-[#F8F6F4]"
                    href="#0"
                    aria-label="LinkedIn"
                  >
                    <svg
                      className="h-8 w-8 fill-current"
                      viewBox="0 0 32 32"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M23.3 8H8.7c-.4 0-.7.3-.7.7v14.7c0 .3.3.6.7.6h14.7c.4 0 .7-.3.7-.7V8.7c-.1-.4-.4-.7-.8-.7zM12.7 21.6h-2.3V14h2.4v7.6h-.1zM11.6 13c-.8 0-1.4-.7-1.4-1.4 0-.8.6-1.4 1.4-1.4.8 0 1.4.6 1.4 1.4-.1.7-.7 1.4-1.4 1.4zM21.6 21.6H19.3V18c0-1.4-.6-1.8-1.2-1.8-.7 0-1.4.4-1.4 1.8v3.6h-2.3V14h2.3v1c.3-.6 1.1-1.2 2.2-1.2 1.1 0 2.8.9 2.8 3.2v4.6h-.1z" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    className="flex items-center justify-center text-[#E9AD2C] transition hover:text-[#F8F6F4]"
                    href="#0"
                    aria-label="Facebook"
                  >
                    <svg
                      className="h-8 w-8 fill-current"
                      viewBox="0 0 32 32"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M14.023 24L14 17h-3v-3h3v-2c0-2.7 1.672-4 4.08-4 1.153 0 2.144.086 2.433.124v2.821h-1.67c-1.31 0-1.563.623-1.563 1.536V14H21l-1 3h-2.72v7h-3.257z" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    className="flex items-center justify-center text-[#E9AD2C] transition hover:text-[#F8F6F4]"
                    href="#0"
                    aria-label="Instagram"
                  >
                    <svg
                      className="h-8 w-8 fill-current"
                      viewBox="0 0 32 32"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M16 11.37A4.63 4.63 0 1 0 20.63 16 4.63 4.63 0 0 0 16 11.37zm0 7.64a3 3 0 1 1 3-3 3 3 0 0 1-3 3z" />
                      <path d="M21.23 9.73a1.08 1.08 0 1 0-1.08 1.08 1.08 1.08 0 0 0 1.08-1.08z" />
                      <path d="M20.54 6h-9.08A5.46 5.46 0 0 0 6 11.46v9.08A5.46 5.46 0 0 0 11.46 26h9.08A5.46 5.46 0 0 0 26 20.54v-9.08A5.46 5.46 0 0 0 20.54 6zM24.35 20.54a3.82 3.82 0 0 1-3.81 3.81h-9.08a3.82 3.82 0 0 1-3.81-3.81v-9.08a3.82 3.82 0 0 1 3.81-3.81h9.08a3.82 3.82 0 0 1 3.81 3.81z" />
                    </svg>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
