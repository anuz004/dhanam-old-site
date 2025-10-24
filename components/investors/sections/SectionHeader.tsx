"use client";

import React from "react";

interface SectionHeaderProps {
  title: string;
  description?: string;
}

export default function SectionHeader({ title, description }: SectionHeaderProps) {
  return (
    <div className="text-center mb-12">
      <h2 className="text-3xl font-bold text-slate-900 mb-4">{title}</h2>
      <div className="w-24 h-1 bg-gradient-to-r from-[#E9AD2C] to-[#E9AD2C]/50 mx-auto mb-6"></div>
      {description && (
        <p className="text-lg text-slate-600 max-w-3xl mx-auto">{description}</p>
      )}
    </div>
  );
}
