import React from "react";
import MainLayout from "../../layouts/MainLayout/MainLayout";
import HeroBanner from "../../components/hero/HeroBanner";
import HeroBannerImage from "../../components/hero/HeroBannerImage";
import HeroSection from "../../components/hero/HeroSection";
import ProductShowcaseList from "../../components/product/ProductShowcaseList";
import FrozenFruitSection from "../../components/product/FrozenFruitSection";
import { products } from "../../data/products";
import ProductGrid from "../../components/product/ProductGrid";
import HowToEat from "../../components/product/HowToEat";
import TeaserCard from "../../components/cards/TeaserCard";

const Home: React.FC = () => {
  return (
    <MainLayout>
      <HeroBanner />
      <HeroBannerImage />
      <HeroSection />
      <ProductShowcaseList />
      <FrozenFruitSection />
      <ProductGrid products={products} />
      <HowToEat />
      <TeaserCard />
    </MainLayout>
  );
};

export default Home;
