"use client";

import React, { useState, useEffect } from "react";
import Footer from '../ui/footer';
import {
  HeroSection,
  AboutSection,
  NCDDetailsSection,
  WhyInvestSection,
  FinancialHighlightsSection,
  StrategicOutlookSection,
  MilestonesSection,
  InvestorResourcesSection,
  RiskDisclosureSection,
  ContactSection
} from './sections';

export default function InvestorsPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="min-h-screen bg-white">
      <HeroSection />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <AboutSection />
        <NCDDetailsSection />
        <WhyInvestSection />
        <FinancialHighlightsSection />
        <StrategicOutlookSection />
        <MilestonesSection />
        <InvestorResourcesSection />
        <RiskDisclosureSection />
        <ContactSection />
      </div>

      {/* Footer - Full Width */}
      <Footer />
    </div>
  );
}
