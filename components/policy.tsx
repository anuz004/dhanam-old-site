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
  const [selectedPolicy, setSelectedPolicy] = useState<PolicyType>('code-of-conduct');

  const handlePolicyChange = (policy: string) => {
    setSelectedPolicy(policy as PolicyType);
  };

  const getPolicyTitle = () => {
    switch (selectedPolicy) {
      case 'code-of-conduct':
        return 'Policy on Code of Conduct';
      case 'grievance-redressal':
        return 'Grievance Redressal Mechanism';
      case 'fair-practice-code':
        return 'Fair Practice Code';
      case 'loan-pricing-policy':
        return 'Loan Pricing Policy';
      case 'customer-education':
        return 'Customer Education Literature';
      default:
        return 'Policy on Code of Conduct';
    }
  };

  const renderPolicyContent = () => {
    switch (selectedPolicy) {
      case 'grievance-redressal':
        return <GrievanceRedressal />;
      case 'fair-practice-code':
        return <FairPracticeCode />;
      case 'loan-pricing-policy':
        return <LoanPricingPolicy />;
      case 'customer-education':
        return <CustomerEducation />;
      default:
        return (
          <>
            <PolicyStatement />
            <div className="space-y-12">
              <CorePrinciples />
              <ProfessionalStandards />
              <ReportingEnforcement />
            </div>
            <CommitmentFooter />
          </>
        );
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#F8F6F4] via-[#F8F6F4] to-[#E9AD2C]/10 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="pt-33 pb-16 sm:pt-32 md:pt-28 md:pb-24">
          {/* Hero Section */}
          <div className="text-center mb-12">
            {/* <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#D85622] to-[#E9AD2C] rounded-2xl mb-6">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div> */}
            
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-[#0A1C36] mb-4 md:mb-6 px-4">
              {getPolicyTitle()}
            </h1>
            
            <p className="text-base md:text-lg text-[#0A1C36]/70 max-w-4xl mx-auto px-4">
              Dhanam Investment and Finance Pvt. Ltd. is committed to maintaining the highest standards of ethical conduct and professional integrity in all our business operations.
            </p>
          </div>

          {/* Main Content with Sidebar */}
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-8 mt-8 lg:mt-12 min-h-[60vh] items-start">
            {/* Sidebar aligned left */}
            <div className="hidden lg:block lg:w-1/4 flex-shrink-0">
              <div className="sticky top-24 h-full">
                <PolicySidebar 
                  activePolicy={selectedPolicy} 
                  setActivePolicy={handlePolicyChange}
                />
              </div>
            </div>
            {/* For mobile, sidebar on top */}
            <div className="block lg:hidden w-full mb-4 lg:mb-8">
              <PolicySidebar 
                activePolicy={selectedPolicy} 
                setActivePolicy={handlePolicyChange}
              />
            </div>

            {/* Policy Content fills rest */}
            <div className="flex-1 w-full">
              <div className="bg-white rounded-2xl shadow-lg p-4 md:p-6 lg:p-8 min-h-[60vh]">
                {renderPolicyContent()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}