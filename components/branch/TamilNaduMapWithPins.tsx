"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

interface SubLocation {
  name: string;
  description: string;
}

interface Pin {
  id: string;
  x: number; // percentage
  y: number; // percentage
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
    <div className="bg-white border-l border-gray-200 shadow-lg p-6 h-full overflow-y-auto">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-gray-800">{pin.districtName}</h3>
        <button 
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 text-xl w-6 h-6 flex items-center justify-center"
        >
          ×
        </button>
      </div>
      <p className="text-gray-600 leading-relaxed text-sm mb-4">{pin.details}</p>
      
      {pin.subLocations && pin.subLocations.length > 0 && (
        <div>
          <h4 className="text-lg font-semibold text-gray-800 mb-3">Locations</h4>
          <div className="space-y-3">
            {pin.subLocations.map((location, index) => (
              <div key={index} className="border-l-4 border-blue-500 pl-3 py-2">
                <h5 className="font-medium text-gray-800">{location.name}</h5>
                <p className="text-sm text-gray-600">{location.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function TamilNaduMapWithPins({ mapImage, pins }: TamilNaduMapWithPinsProps) {
  const [selectedPin, setSelectedPin] = useState<Pin | null>(null);
  const [animatedPins, setAnimatedPins] = useState<Set<string>>(new Set());

  useEffect(() => {
    pins.forEach((pin, index) => {
      setTimeout(() => {
        setAnimatedPins(prev => new Set([...Array.from(prev), pin.id]));
      }, index * 150);
    });
  }, [pins]);

  const handlePinClick = (pin: Pin) => {
    setSelectedPin(pin);
  };

  const closeBottomSheet = () => {
    setSelectedPin(null);
  };

  return (
    <div className="flex w-full max-w-6xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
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
      
      {/* Map Container */}
      <div className={`relative bg-gray-100 transition-all duration-300 ${
        selectedPin ? 'w-2/3' : 'w-full'
      }`}>
        <div className="relative w-full aspect-[4/3]">
          {/* Background Map */}
          <Image
            src={mapImage}
            alt="Tamil Nadu Map"
            fill
            className="object-contain"
            priority
          />
          
          {/* Pins Overlay */}
          {pins.map((pin) => (
            <button
              key={pin.id}
              className={`absolute hover:scale-110 transition-transform duration-200 z-10 ${
                animatedPins.has(pin.id) ? 'pin-drop' : 'pin-hidden'
              } ${
                selectedPin?.id === pin.id ? 'scale-125 z-20' : ''
              }`}
              style={{
                left: `${pin.x}%`,
                top: `${pin.y}%`,
              }}
              onClick={() => handlePinClick(pin)}
              aria-label={`View details for ${pin.districtName}`}
            >
              <div className="relative">
                {/* Pin Icon */}
                <div className={`w-8 h-8 rounded-full border-2 border-white shadow-lg flex items-center justify-center ${
                  selectedPin?.id === pin.id ? 'bg-blue-500' : 'bg-red-500'
                }`}>
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
                {/* Pin Pointer */}
                <div className={`absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent ${
                  selectedPin?.id === pin.id ? 'border-t-blue-500' : 'border-t-red-500'
                }`}></div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Sidebar */}
      {selectedPin && (
        <div className="w-1/3 min-h-[400px]">
          <Sidebar
            pin={selectedPin}
            onClose={closeBottomSheet}
          />
        </div>
      )}
    </div>
  );
}