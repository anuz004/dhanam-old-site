import { Milestone } from './types';

export const milestones: Milestone[] = [
  { year: 2016, month: "Jan", day: "15", milestone: "Company Founded", status: "completed" },
  { year: 2017, month: "Sept", day: "16", milestone: "RBI NBFC License Obtained", status: "completed" },
  { year: 2018, month: "Sept", day: "12", milestone: "First NCD Series Issued", status: "completed" },
  { year: 2021, month: "Aug", day: "20", milestone: "Lending partnerships with leading banks/NBFCs", status: "completed" },
  { year: 2022, month: "Jul", day: "18", milestone: "Co-lending alliances established", status: "completed" },
  { year: 2023, month: "Oct", day: "05", milestone: "Crossed major AUM milestone", status: "completed" },
  { year: 2024, month: "Mar", day: "22", milestone: "Introduced secured business loan products", status: "completed" },
  { year: 2025, month: "Jan", day: "10", milestone: "Upgraded to NBFC–ICC", status: "completed" },
  { year: 2028, month: "TBD", day: "--", milestone: "Proposed Main Board Listing (IPO Roadmap)", status: "upcoming" },
];

export const ncdDetails = {
  interestRate: "Up to 12.00% p.a. (12.05% for Senior Citizens)",
  tenure: "3 Years",
  minimumInvestment: "₹1,00,000",
  interestPayout: "Monthly",
  issueType: "Private Placement (Unlisted)",
  redemption: "Redeemable at Maturity",
  trustees: "Catalyst Trusteeship Ltd, Integrated Enterprises",
  security: "Secured by underlying loan receivables",
  investorCategory: "Resident Individuals, HNIs, and Corporates"
};

export const companyHighlights = [
  { value: "10+", label: "Years of Trusted Operations" },
  { value: "RBI", label: "Registered NBFC – ICC" },
  { value: "23+", label: "NCD Series Issued" },
  { value: "12.05%", label: "Returns p.a.*" }
];

export const investorResources = [
  { title: "Offer Document", description: "Complete NCD details and terms", type: "offer_document" },
  { title: "Application Form", description: "Investment application form", type: "application_form" },
  { title: "Interest Schedule", description: "Payment schedule and dates", type: "interest_schedule" },
  { title: "Financial Highlights", description: "Key performance metrics", type: "financial_highlights" }
];

export const whyInvestFeatures = [
  {
    title: "Attractive Returns",
    description: "Up to 12.05% p.a. for senior citizens with competitive rates for all investors",
    icon: "ArrowTrendingUp"
  },
  {
    title: "Monthly Income",
    description: "Regular and predictable monthly interest payouts for steady cash flow",
    icon: "Calendar"
  },
  {
    title: "RBI-Registered NBFC",
    description: "Transparent and compliant operations under Reserve Bank of India oversight",
    icon: "ShieldCheck"
  },
  {
    title: "Strong Growth",
    description: "Expanding portfolio and branch presence with consistent financial performance",
    icon: "BuildingOffice"
  },
  {
    title: "Professional Management",
    description: "Experienced leadership team with proven track record in financial services",
    icon: "UserGroup"
  },
  {
    title: "Investor Confidence",
    description: "23 NCD series issued since 2018 with consistent investor satisfaction",
    icon: "Document"
  }
];
