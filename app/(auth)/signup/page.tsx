"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SignUp() {
  const router = useRouter();

  const handleClose = () => {
    router.back();
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-[#F8F6F4] via-white to-[#E9AD2C]/5 flex items-center justify-center px-4 sm:px-6 py-8">
      <div className="w-full max-w-md relative">
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute -top-4 -right-4 md:-top-6 md:-right-6 bg-white shadow-lg rounded-full p-2 hover:shadow-xl transition-all duration-200 hover:scale-110 z-10"
          aria-label="Close"
        >
          <svg className="w-5 h-5 text-[#4A4A4A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-[#E9AD2C]/10">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-[#D85622] to-[#E9AD2C] rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h1 className="text-2xl md:text-3xl font-semibold text-[#0A1C36] mb-2">
              Create Account
            </h1>
            <p className="text-[#4A4A4A] text-sm">
              Join Dhanam Investment and Finance today
            </p>
          </div>

          {/* Form */}
          <form className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-[#0A1C36] mb-2" htmlFor="name">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                id="name"
                type="text"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D85622] focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0A1C36] mb-2" htmlFor="email">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                id="email"
                type="email"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D85622] focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
                placeholder="Enter your email"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0A1C36] mb-2" htmlFor="phone">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                id="phone"
                type="tel"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D85622] focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
                placeholder="Enter your phone number"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0A1C36] mb-2" htmlFor="password">
                Password <span className="text-red-500">*</span>
              </label>
              <input
                id="password"
                type="password"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D85622] focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
                placeholder="Create a strong password"
                required
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full bg-[#D85622] hover:bg-[#c74b1a] text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 hover:shadow-lg hover:scale-[1.02]"
              >
                Create Account
              </button>
            </div>

            
          </form>

          {/* Bottom link */}
          <div className="mt-8 text-center text-sm text-[#4A4A4A]">
            Already have an account?{" "}
            <Link className="font-semibold text-[#D85622] hover:text-[#c74b1a] transition-colors" href="/signin">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
