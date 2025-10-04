"use client";

import { useState, useEffect } from "react";

export default function FloatingContact() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Show button after a short delay for better UX
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end space-y-3">
      {/* Expanded Buttons with staggered animation */}
      {isExpanded && (
        <div className="flex flex-col space-y-3">
          {/* WhatsApp Button */}
          <div 
            className="animate-in slide-in-from-bottom-2 duration-300"
            style={{ animationDelay: '0ms' }}
          >
            <a
              href="https://wa.me/917305022272"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center space-x-3 bg-[#25D366] hover:bg-[#20BA5A] text-white px-4 py-3 rounded-full shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105"
            >
              <div className="flex items-center justify-center w-6 h-6">
                <svg
                  viewBox="0 0 24 24"
                  className="w-6 h-6 fill-current"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.051 3.595z"/>
                </svg>
              </div>
              <span className="font-medium whitespace-nowrap transition-all duration-200">
                WhatsApp
              </span>
            </a>
          </div>

          {/* Phone Button */}
          <div 
            className="animate-in slide-in-from-bottom-2 duration-300"
            style={{ animationDelay: '100ms' }}
          >
            <a
              href="tel:+91 73050 22272"
              className="group flex items-center space-x-3 bg-[#E9AD2C] hover:bg-[#d4941a] text-[#0A1C36] px-4 py-3 rounded-full shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105"
            >
              <div className="flex items-center justify-center w-6 h-6">
                <svg
                  viewBox="0 0 24 24"
                  className="w-6 h-6 fill-current"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
              </div>
              <span className="font-medium whitespace-nowrap transition-all duration-200">
                Call Now
              </span>
            </a>
          </div>

          {/* Email Button */}
          <div 
            className="animate-in slide-in-from-bottom-2 duration-300"
            style={{ animationDelay: '200ms' }}
          >
            <a
              href="mailto:contact@dhanam.finance"
              className="group flex items-center space-x-3 bg-[#708090] hover:bg-[#5a6b7a] text-[#F8F6F4] px-4 py-3 rounded-full shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105"
            >
              <div className="flex items-center justify-center w-6 h-6">
                <svg
                  viewBox="0 0 24 24"
                  className="w-6 h-6 fill-current"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
              </div>
              <span className="font-medium whitespace-nowrap transition-all duration-200">
                Email Us
              </span>
            </a>
          </div>
        </div>
      )}

      {/* Main Toggle Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`relative flex items-center justify-center w-16 h-16 bg-[#0A1C36] hover:bg-[#1a2a46] text-[#F8F6F4] rounded-full shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105 ${
          isExpanded ? "rotate-45" : ""
        } group`}
        aria-label="Contact Options"
      >
        {/* Pulse Animation */}
        <div className="absolute inset-0 rounded-full bg-[#0A1C36] animate-ping opacity-20"></div>
        
        {isExpanded ? (
          <svg
            viewBox="0 0 24 24"
            className="w-8 h-8 fill-[#E9AD2C] relative z-10"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
          </svg>
        ) : (
          <svg
            viewBox="0 0 24 24"
            className="w-8 h-8 fill-current relative z-10"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M20 15.5c-1.25 0-2.45-.2-3.57-.57-.35-.11-.74-.03-1.02.24l-2.2 2.2c-2.83-1.44-5.15-3.75-6.59-6.59l2.2-2.2c.27-.28.35-.67.24-1.02C8.7 6.45 8.5 5.25 8.5 4c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.5c0-.55-.45-1-1-1z"/>
          </svg>
        )}
        
        {/* Tooltip */}
        {!isExpanded && (
          <div className="absolute right-full mr-3 px-3 py-1 bg-[#4A4A4A] text-[#F8F6F4] text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
            Contact Us
            <div className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-[#4A4A4A]"></div>
          </div>
        )}
      </button>
    </div>
  );
}