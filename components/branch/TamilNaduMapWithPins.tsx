"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

interface SubLocation {
  name: string;
  description: string;
}

interface Pin {
  id: string;
  x: number; // percentage for desktop
  y: number; // percentage for desktop
  mobileX?: number; // percentage for mobile
  mobileY?: number; // percentage for mobile
  districtName: string;
  details: string;
  subLocations?: SubLocation[];
}

interface TamilNaduMapWithPinsProps {
  mapImage: string;
  pins: Pin[];
}

interface SidebarProps {
  pin: Pin | null;
  onClose: () => void;
}

function Sidebar({ pin, onClose }: SidebarProps) {
  if (!pin) return null;

  return (
    <div className="bg-white border-l md:border-l border-t md:border-t-0 border-gray-200 shadow-lg h-full rounded-t-2xl md:rounded-none flex flex-col">
      {/* Fixed Header */}
      <div className="flex justify-between items-start p-4 md:p-6 flex-shrink-0 border-b border-gray-100">
        <h3 className="text-lg md:text-xl font-bold text-gray-800">{pin.districtName}</h3>
        <button 
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 text-xl w-6 h-6 flex items-center justify-center ml-2"
        >
          ×
        </button>
      </div>
      
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-4 md:px-6 py-4 md:py-6 overscroll-contain min-h-0">
        <p className="text-gray-600 leading-relaxed text-sm mb-6">{pin.details}</p>
        
        {pin.subLocations && pin.subLocations.length > 0 && (
          <div>
            <h4 className="text-base md:text-lg font-semibold text-gray-800 mb-4 sticky top-0 bg-white py-2">Locations</h4>
            <div className="space-y-3 pb-4">
              {pin.subLocations.map((location, index) => (
                <div key={index} className="border-l-4 border-blue-500 pl-3 py-3 bg-gray-50 rounded-r-lg">
                  <h5 className="font-medium text-gray-800 text-sm md:text-base mb-1">{location.name}</h5>
                  <p className="text-xs md:text-sm text-gray-600 leading-relaxed">{location.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function TamilNaduMapWithPins({ mapImage, pins }: TamilNaduMapWithPinsProps) {
  const [selectedPin, setSelectedPin] = useState<Pin | null>(null);
  const [animatedPins, setAnimatedPins] = useState<Set<string>>(new Set());
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    pins.forEach((pin, index) => {
      setTimeout(() => {
        setAnimatedPins(prev => new Set([...Array.from(prev), pin.id]));
      }, index * 150);
    });
  }, [pins]);

  useEffect(() => {
    if (!mounted) return;

    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      //console.log('🔄 Mobile detection change:', mobile, 'Screen width:', window.innerWidth);
      setIsMobile(mobile);
      
      // Force re-render by updating animatedPins
      setAnimatedPins(new Set());
      setTimeout(() => {
        pins.forEach((pin, index) => {
          setTimeout(() => {
            setAnimatedPins(prev => new Set([...Array.from(prev), pin.id]));
          }, index * 50); // Faster animation
        });
      }, 100);
    };
    
    // Initial check
    checkMobile();
    
    // Add resize listener with immediate response
    window.addEventListener('resize', checkMobile);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, [mounted, pins]);

  useEffect(() => {
    if (selectedPin) {
      // Prevent background scrolling on mobile and desktop
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      document.documentElement.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
      document.documentElement.style.overflow = 'unset';
    };
  }, [selectedPin]);

  const handlePinClick = (pin: Pin) => {
    setSelectedPin(pin);
  };

  const closeBottomSheet = () => {
    setSelectedPin(null);
  };

  return (
    <div className="w-full md:max-w-6xl md:mx-auto bg-white md:rounded-lg md:shadow-lg overflow-hidden relative">
      {/* Debug indicator - remove this later
      {mounted && (
        <div className="absolute top-2 left-2 z-50 bg-red-500 text-white px-3 py-1 rounded text-sm font-bold">
          {isMobile ? 'MOBILE MODE' : 'DESKTOP MODE'} | Screen: {typeof window !== 'undefined' ? window.innerWidth : 'N/A'}px
        </div>
      )} */}
      
      <style jsx>{`
        @keyframes pinDrop {
          0% {
            transform: translateX(-50%) translateY(-200px) scale(0.3);
            opacity: 0;
          }
          70% {
            transform: translateX(-50%) translateY(-110%) scale(1.1);
            opacity: 1;
          }
          85% {
            transform: translateX(-50%) translateY(-95%) scale(0.95);
          }
          100% {
            transform: translateX(-50%) translateY(-100%) scale(1);
            opacity: 1;
          }
        }
        .pin-drop {
          animation: pinDrop 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards;
        }
        .pin-hidden {
          opacity: 0;
          transform: translateX(-50%) translateY(-200px) scale(0.3);
        }
      `}</style>
      
      <div className="relative">
        {/* Map Component */}
        <div className="bg-gray-100 w-full">
          <div className="relative w-full aspect-[3/4] md:aspect-[4/3]">
            {/* Background Map */}
            <Image
              src={mapImage}
              alt="Tamil Nadu Map"
              fill
              className="object-contain"
              priority
            />
            
            {/* Pins Overlay */}
            {mounted && pins.map((pin) => {
              // Use mobile coordinates if available on mobile, otherwise fallback to desktop coordinates
              const xPos = isMobile && pin.mobileX !== undefined ? pin.mobileX : pin.x;
              const yPos = isMobile && pin.mobileY !== undefined ? pin.mobileY : pin.y;
              
              // Debug logging for Coimbatore
              // if (pin.id === 'coimbatore') {
              //   console.log('🎯 Coimbatore pin rendering:', {
              //     mounted,
              //     isMobile,
              //     mobileX: pin.mobileX,
              //     mobileY: pin.mobileY,
              //     x: pin.x,
              //     y: pin.y,
              //     finalXPos: xPos,
              //     finalYPos: yPos,
              //     windowWidth: typeof window !== 'undefined' ? window.innerWidth : 'N/A'
              //   });
              // }
              
              return (
                <button
                  key={`${pin.id}-${isMobile ? 'mobile' : 'desktop'}`}
                  className={`absolute hover:scale-110 active:scale-95 transition-transform duration-200 z-10 ${
                    animatedPins.has(pin.id) ? 'pin-drop' : 'pin-hidden'
                  } ${
                    selectedPin?.id === pin.id ? 'scale-125 z-20' : ''
                  }`}
                  style={{
                    left: `${xPos}%`,
                    top: `${yPos}%`,
                  }}
                  onClick={() => handlePinClick(pin)}
                  aria-label={`View details for ${pin.districtName}`}
                >
                <div className="relative">
                  {/* Pin Icon */}
                  <div className={`w-6 h-6 md:w-8 md:h-8 rounded-full border-2 border-white shadow-lg flex items-center justify-center ${
                    selectedPin?.id === pin.id ? 'bg-blue-500' : 'bg-red-500'
                  }`}>
                    <div className="w-2 h-2 md:w-3 md:h-3 bg-white rounded-full"></div>
                  </div>
                  {/* Pin Pointer */}
                  <div className={`absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-3 border-r-3 border-t-3 md:border-l-4 md:border-r-4 md:border-t-4 border-transparent ${
                    selectedPin?.id === pin.id ? 'border-t-blue-500' : 'border-t-red-500'
                  }`}></div>
                </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop Sidebar */}
        <div className={`hidden md:block absolute right-0 top-0 w-96 h-full z-30 transform transition-all duration-300 ease-in-out ${
          selectedPin ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
        }`}>
          {selectedPin && (
            <Sidebar
              pin={selectedPin}
              onClose={closeBottomSheet}
            />
          )}
        </div>
      </div>

      {/* Mobile Bottom Sheet */}
      {selectedPin && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 h-[70vh] flex flex-col transform transition-transform duration-300 ease-out">
          <Sidebar
            pin={selectedPin}
            onClose={closeBottomSheet}
          />
        </div>
      )}
    </div>
  );
}