import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import {
  CapabilityBand,
  SolutionsOverview,
  IndustriesOverview,
  ProductsOverview,
  ProcessOverview,
  CaseStudiesPreview,
  MarketsBand,
  WhyUs,
  InsightsPreview,
} from "@/components/sections/HomeSections";
import { seo } from "@/config/seo";

export const metadata: Metadata = {
  title: seo.defaultTitle,
  description: seo.defaultDescription,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <CapabilityBand />
      <SolutionsOverview />
      <IndustriesOverview />
      <ProductsOverview />
      <ProcessOverview />
      <CaseStudiesPreview />
      <MarketsBand />
      <WhyUs />
      <InsightsPreview />
    </>
  );
}
