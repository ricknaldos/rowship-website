import type { Metadata } from "next";
import Header from "@/components/Header/Header";
import Careers from "@/components/Careers/Careers";

export const metadata: Metadata = {
  title: "Careers | Rowship",
  description:
    "Join our team building the future of blockchain infrastructure. We're a small, talented team working on challenging problems in DeFi.",
};

export default function CareersPage() {
  return (
    <>
      <Header currentPage="careers" />
      <Careers />
    </>
  );
}
