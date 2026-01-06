import Hero from "../components/home/Hero";
import FeaturedCollections from "../components/home/FeaturedCollections";
import FeaturedCategories from "../components/home/FeaturedCategories";
import TrendingProducts from "../components/home/TrendingProducts";
import SpecialBanner from "../components/home/SpecialBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCollections />
      <FeaturedCategories />
      <TrendingProducts />
      <SpecialBanner />
    </>
  );
}
