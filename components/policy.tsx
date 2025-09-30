"use client";

import { useState } from 'react';
import PolicySidebar from './policy/sidebar';
import Hero from './policy/hero';
import PolicyStatement from './policy/code-of-conduct/policy-statement';
import CorePrinciples from './policy/code-of-conduct/core-principles';
import ProfessionalStandards from './policy/code-of-conduct/professional-standards';
import ReportingEnforcement from './policy/code-of-conduct/reporting-enforcement';
import CommitmentFooter from './policy/code-of-conduct/commitment-footer';
import GrievanceRedressal from './policy/grievance-redressal/grievance-redressal';
import FairPracticeCode from './policy/fair-practice-code/fair-practice-code';
import LoanPricingPolicy from './policy/loan-pricing-policy/loan-pricing-policy';
import CustomerEducation from './policy/customer-education/customer-education';

type PolicyType = 'code-of-conduct' | 'grievance-redressal' | 'fair-practice-code' | 'loan-pricing-policy' | 'customer-education';

export default function Policy() {
  const [language, setLanguage] = useState('english');
  const [selectedPolicy, setSelectedPolicy] = useState<PolicyType>('code-of-conduct');

  const toggleLanguage = () => {
    setLanguage(language === 'english' ? 'tamil' : 'english');
  };

  const handlePolicyChange = (policy: string) => {
    setSelectedPolicy(policy as PolicyType);
  };

  const renderPolicyContent = () => {
    switch (selectedPolicy) {
      case 'grievance-redressal':
        return <GrievanceRedressal language={language} />;
      case 'fair-practice-code':
        return <FairPracticeCode language={language} />;
      case 'loan-pricing-policy':
        return <LoanPricingPolicy language={language} />;
      case 'customer-education':
        return <CustomerEducation language={language} />;
      default:
        return (
          <>
            <PolicyStatement language={language} />
            <div className="space-y-12">
              <CorePrinciples language={language} />
              <ProfessionalStandards language={language} />
              <ReportingEnforcement language={language} />
            </div>
            <CommitmentFooter language={language} />
          </>
        );
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#F8F6F4] via-[#F8F6F4] to-[#E9AD2C]/10 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="pt-20 pb-16 md:pt-28 md:pb-24">
          {/* Hero Section */}
          <Hero language={language} toggleLanguage={toggleLanguage} />

          {/* Main Content with Sidebar */}
          <div className="flex flex-col lg:flex-row gap-8 mt-12 min-h-[60vh] items-start">
            {/* Sidebar aligned left */}
            <div className="hidden lg:block lg:w-1/4 flex-shrink-0">
              <div className="sticky top-24 h-full">
                <PolicySidebar 
                  activePolicy={selectedPolicy} 
                  setActivePolicy={handlePolicyChange}
                  language={language}
                />
              </div>
            </div>
            {/* For mobile, sidebar on top */}
            <div className="block lg:hidden w-full mb-8">
              <PolicySidebar 
                activePolicy={selectedPolicy} 
                setActivePolicy={handlePolicyChange}
                language={language}
              />
            </div>

            {/* Policy Content fills rest */}
            <div className="flex-1 w-full">
              <div className="bg-white rounded-2xl shadow-lg p-8 min-h-[60vh]">
                {renderPolicyContent()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}