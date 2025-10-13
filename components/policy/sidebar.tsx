"use client";

import { useState } from "react";

interface SidebarProps {
  readonly activePolicy: string;
  readonly setActivePolicy: (policy: string) => void;
}

export default function Sidebar({ activePolicy, setActivePolicy }: SidebarProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [navOpen, setNavOpen] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setIsModalOpen(false);
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const policies = [
    {
      id: 'code-of-conduct',
      title: 'Policy on Code of Conduct',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      )
    },
    {
      id: 'grievance-redressal',
      title: 'Grievance Redressal Mechanism',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      )
    },
    {
      id: 'fair-practice-code',
      title: 'Fair Practice Code',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16l3-1m-3 1l-3-1" />
        </svg>
      )
    },
    {
      id: 'loan-pricing-policy',
      title: 'Loan Pricing Policy',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      id: 'customer-education',
      title: 'Customer Education Literature',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      )
    }
  ];

  return (
    <div className="w-full lg:w-80 bg-white rounded-2xl shadow-xl border border-gray-100 lg:sticky lg:top-24 lg:h-[calc(100vh-7rem)] lg:overflow-y-auto">
      <div className="p-4 md:p-6">
        <h2 className="flex items-center justify-between text-lg md:text-xl font-bold text-[#0A1C36] mb-4 md:mb-6">
          <span className="flex items-center">
            <div className="w-8 h-8 bg-gradient-to-br from-[#D85622] to-[#E9AD2C] rounded-lg flex items-center justify-center mr-3">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            Our Policies
          </span>
          {/* Mobile toggle */}
          <button
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md bg-gray-100 text-gray-700"
            onClick={() => setNavOpen(!navOpen)}
            aria-expanded={navOpen}
            aria-label="Toggle policies navigation"
          >
            <svg className={`w-5 h-5 transform ${navOpen ? 'rotate-90' : ''}`} viewBox="0 0 20 20" fill="currentColor">
              <path d="M6 6 L14 10 L6 14 V6 Z" />
            </svg>
          </button>
        </h2>
        
        <div className={`${navOpen ? 'block' : 'hidden'} md:block`}>
          <nav className="space-y-2">
          {policies.map((policy) => (
            <button
              key={policy.id}
              onClick={() => setActivePolicy(policy.id)}
              className={`w-full flex items-center p-3 md:p-4 rounded-xl transition-all duration-200 text-left group ${
                activePolicy === policy.id
                  ? 'bg-gradient-to-r from-[#D85622] to-[#E9AD2C] text-white shadow-lg transform scale-[1.02]'
                  : 'bg-gray-50 hover:bg-gray-100 text-[#0A1C36] hover:shadow-md hover:transform hover:scale-[1.01]'
              }`}
            >
              <div className={`flex-shrink-0 mr-3 transition-colors duration-200 ${
                activePolicy === policy.id ? 'text-white' : 'text-[#D85622] group-hover:text-[#E9AD2C]'
              }`}>
                {policy.icon}
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className={`font-medium text-xs md:text-sm transition-colors duration-200 ${
                  activePolicy === policy.id ? 'text-white' : 'text-[#0A1C36]'
                }`}>
                  {policy.title}
                </h3>
              </div>
              
              <div className={`ml-2 transition-transform duration-200 ${
                activePolicy === policy.id ? 'transform rotate-90' : 'group-hover:transform group-hover:translate-x-1'
              }`}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </button>
          ))}
          </nav>
        </div>
        
        <div className="mt-6 p-4 bg-gradient-to-br from-[#F8F6F4] to-[#E9AD2C]/10 rounded-xl border border-[#E9AD2C]/20">
          <div className="flex items-center mb-2">
            <svg className="w-5 h-5 text-[#D85622] mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h4 className="font-semibold text-[#0A1C36] text-sm">
              Need Help?
            </h4>
          </div>
          <p className="text-xs text-[#0A1C36]/70 mb-3">
            Contact our support team for any policy-related queries.
          </p>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="w-full bg-[#D85622] text-white text-xs font-medium py-2 px-3 rounded-lg hover:bg-[#E9AD2C] transition-colors duration-200"
          >
            Contact Support
          </button>
        </div>
      </div>

      {/* Contact Form Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-screen items-center justify-center p-4">
            <button 
              className="fixed inset-0 backdrop-blur-xl transition-all"
              onClick={() => setIsModalOpen(false)}
              aria-label="Close modal"
            ></button>
            
            <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 transform transition-all">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-[#0A1C36]">Contact Us</h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[#4A4A4A] mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#E9AD2C] focus:border-transparent transition-colors"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[#4A4A4A] mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#E9AD2C] focus:border-transparent transition-colors"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-[#4A4A4A] mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#E9AD2C] focus:border-transparent transition-colors"
                    placeholder="Enter your phone number"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[#4A4A4A] mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#E9AD2C] focus:border-transparent transition-colors resize-none"
                    placeholder="Tell us how we can help you..."
                  ></textarea>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 px-6 py-3 border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 transition-colors font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-[#E9AD2C] to-[#d4941a] text-[#0A1C36] rounded-xl hover:shadow-lg transition-all font-medium"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}