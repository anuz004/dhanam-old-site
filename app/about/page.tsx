export const metadata = {
  title: {
    absolute: "About Us - Dhanam Finance"
  },
  description: "Learn about our mission, vision, and commitment to providing exceptional lending services and financial solutions.",
};

import PageIllustration from "@/components/page-illustration";
import About from "@/components/about";

export default function AboutPage() {
  return (
    <>
      <PageIllustration />
      <About />
    </>
  );
}