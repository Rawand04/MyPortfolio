import CtaCard from "../pages-sections/home/CtaCard";
import Hero from "../pages-sections/home/Hero";
import RecentsWork from "../pages-sections/home/RecentsWork";
import WhatIDo from "../pages-sections/home/WhatIDo";

const HomePage = () => {
  return (
    <>
      <Hero />
      {/* <WhatIDo /> */}
      <RecentsWork />
      <CtaCard/>
    </>
  );
};

export default HomePage;
