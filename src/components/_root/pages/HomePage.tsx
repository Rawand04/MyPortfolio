import CtaCard from "../pages-sections/home/CtaCard";
import Hero from "../pages-sections/home/Hero";
import RecentsWork from "../pages-sections/home/RecentsWork";
import WhatIDo from "../pages-sections/home/WhatIDo";
import RoodyStage from "@/components/shared/RoodyStage";

const HomePage = () => {
  return (
    <RoodyStage>
      <Hero />
      <WhatIDo />
      <RecentsWork />
      <CtaCard/>
    </RoodyStage>
  );
};

export default HomePage;
