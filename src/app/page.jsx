export const dynamic = 'force-dynamic';


import Footer from "@/components/Home/Footer";
import Navbar from "@/components/Home/Navbar";
import HeroSection from "../components/Home/HeroSection";
// import MagicBento from "@/components/Home/Test";
// import LightRays from "@/components/LightRays";
import ProgramCard from "@/components/Card/ProgramCard";
import CategoryGrid from "@/components/Home/CategoryGrid";
// import ChromaGrid from "@/components/Home/ChromaGrid";
// import { CategorySection } from "@/components/Home/CategorySection";
import { CardCarousel } from "@/components/Card/CardCarousel"
import CountryCarousel from "@/components/Card/CountryCarousel";
import FeaturedSection from "@/components/Home/FeaturedSection";

// import { ProgramCard } from "@/components/Card/ProgramCard";

export default function Home() {

  return (
    <div className="max-w-screen-2xl mx-auto">
      <Navbar/>
      <HeroSection/>
      <FeaturedSection/>
      {/* <ProgramCard/> */}
      <CategoryGrid/>
      <CountryCarousel/>
      {/* <ChromaGrid/> */}
      {/* <CategorySection/> */}
      {/* <MagicBento 
  textAutoHide={true}
  enableStars={true}
  enableSpotlight={true}
  enableBorderGlow={true}
  enableTilt={true}
  enableMagnetism={true}
  clickEffect={true}
  spotlightRadius={300}
  particleCount={12}
  glowColor="132, 0, 255"
/> */}
      {/* <SearchForm/> */}
      <Footer/>
    </div>
  );
}
