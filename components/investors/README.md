# Investor Relations Components

This directory contains the refactored investor relations page components for Dhanam Investment And Finance Pvt Ltd.

## Structure

```
investors/
├── investorpage.tsx         # Main page component
├── types.ts                 # TypeScript interfaces
├── data.ts                  # Static data and constants
├── utils.ts                 # Utility functions and analytics
└── sections/                # Individual section components
    ├── index.ts            # Export all sections
    ├── HeroSection.tsx     # Hero banner with highlights
    ├── AboutSection.tsx    # Company information
    ├── NCDDetailsSection.tsx # Investment details table
    ├── WhyInvestSection.tsx # Feature cards
    ├── FinancialHighlightsSection.tsx # Growth metrics
    ├── StrategicOutlookSection.tsx # Vision and roadmap
    ├── MilestonesSection.tsx # Timeline of achievements
    ├── InvestorResourcesSection.tsx # Download resources
    ├── RiskDisclosureSection.tsx # Legal disclaimers
    └── ContactSection.tsx  # Contact information
```

## Features

- **Modular Architecture**: Each section is a separate component for better maintainability
- **TypeScript Support**: Full type safety with defined interfaces
- **Analytics Integration**: Google Analytics event tracking for all interactions
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **SEO Optimized**: Proper heading structure and semantic HTML
- **Accessibility**: ARIA labels and keyboard navigation support

## Key Components

### Main Page (`investorpage.tsx`)
- Entry point that orchestrates all sections
- Handles mounting state for SSR compatibility
- Manages overall page layout and footer

### Data Management (`data.ts`)
- Contains all static data like milestones, NCD details, company highlights
- Centralized location for content updates
- Structured data for easy maintenance

### Analytics (`utils.ts`)
- Google Analytics event tracking functions
- Button click handlers with analytics integration
- Contact interaction tracking

### Individual Sections
Each section is self-contained with:
- Props interface (if needed)
- Component logic
- Styling classes
- Event handlers

## Usage

```tsx
import InvestorsPage from './components/investors/investorpage';

// Use in your page
export default function InvestorsPageRoute() {
  return <InvestorsPage />;
}
```

## Development

To add new sections:
1. Create component in `sections/` directory
2. Add export to `sections/index.ts`
3. Import and use in main `investorpage.tsx`

To modify data:
1. Update constants in `data.ts`
2. Components will automatically reflect changes

To add analytics tracking:
1. Add new tracking function to `utils.ts`
2. Use in component event handlers

## Dependencies

- React 18+
- Next.js 13+
- @heroicons/react (for icons)
- Tailwind CSS (for styling)
- TypeScript (for type safety)

## Performance

- Client-side rendering with hydration check
- Optimized imports with tree shaking
- Minimal bundle size through component splitting
- Lazy loading capabilities ready for implementation

## Compliance

All content and disclaimers are designed to meet:
- RBI NBFC regulations
- SEBI investor protection guidelines
- Financial services compliance requirements
- Risk disclosure standards
