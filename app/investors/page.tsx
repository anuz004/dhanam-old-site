import InvestorsPage from "@/components/investors/investorpage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Invest in Dhanam NCDs | Secure Fixed Returns | RBI Registered NBFC",
  description: "Earn attractive fixed returns up to 12.05% p.a. with monthly interest payouts from Dhanam Investment & Finance - RBI registered NBFC. Apply for NCDs today.",
  keywords: "NCD investment, Non-Convertible Debentures, fixed returns, monthly income, NBFC, RBI registered, secured investment, Dhanam Finance",
  openGraph: {
    title: "Invest in Dhanam NCDs - Secure, Stable, and Rewarding",
    description: "Earn attractive fixed returns with monthly interest payouts from an RBI-registered NBFC you can trust.",
    type: "website",
    url: "/investors",
  },
  twitter: {
    card: "summary_large_image",
    title: "Invest in Dhanam NCDs - Secure Investment Options",
    description: "Earn up to 12.05% p.a. with monthly payouts from RBI registered NBFC",
  },
};

export default function Page() {
  return <InvestorsPage />;
}
