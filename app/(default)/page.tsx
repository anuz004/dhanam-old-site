export const metadata = {
  title: {
    absolute: "Dhanam Finance"
  },
  description: "Leading Non-Banking Financial Company offering personalized investment solutions, loans, and financial services. Your trusted partner for financial growth and prosperity.",
};

import PageIllustration from "@/components/page-illustration";
import Hero from "@/components/hero-home";
import Workflows from "@/components/workflows";
import Cta from "@/components/cta";

export default function Home() {
  return (
    <>
      <PageIllustration />
      <Hero />
      <Workflows />
      {/* 
      <Features />
      <Testimonials />
       */}
      <Cta />
    </>
  );
}
