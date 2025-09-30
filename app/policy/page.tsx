export const metadata = {
  title: {
    absolute: "Policy - Dhanam Finance"
  },
  description: "Code of Conduct policy for Dhanam Investment and Finance Pvt. Ltd. Available in English and Tamil. நெறிமுறை கொள்கை - தனம் முதலீடு மற்றும் நிதி நிறுவனம்.",
};

import PageIllustration from "@/components/page-illustration";
import Policy from "@/components/policy";

export default function PolicyPage() {
  return (
    <>
      <PageIllustration />
      <Policy />
    </>
  );
}