import Header from "@/components/Header/Header";
import Solutions from "@/components/Solutions/Solutions";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Solutions | Rowship",
  description: "Engineering solutions for blockchain and DeFi protocols. Smart contracts, tokenomics, liquidity architecture, and more.",
};

export default function SolutionsPage() {
  return (
    <>
      <Header currentPage="solutions" />
      <Solutions />
    </>
  );
}
