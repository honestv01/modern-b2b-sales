import React from "react";
import Layout from "@/components/Layout";
import Hero from "@/components/Hero";
import StatsRow from "@/components/StatsRow";
import ProductCatalogPreview from "@/components/ProductCatalogPreview";
import ZoneSelector from "@/components/ZoneSelector";
import WhyBRG from "@/components/WhyBRG";
import SolutionsPreview from "@/components/SolutionsPreview";
import IndustriesGrid from "@/components/IndustriesGrid";
import Testimonials from "@/components/Testimonials";
import GSABanner from "@/components/GSABanner";
import QuoteBar from "@/components/QuoteBar";

const Home: React.FC = () => (
  <Layout>
    <Hero />
    <StatsRow />
    <ProductCatalogPreview />
    <ZoneSelector />
    <WhyBRG />
    <SolutionsPreview />
    <IndustriesGrid />
    <Testimonials />
    <GSABanner />
    <QuoteBar />
  </Layout>
);

export default Home;
