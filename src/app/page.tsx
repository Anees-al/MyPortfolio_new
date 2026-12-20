import AboutMe from "../components/about-me";
import ContactCta from "../components/contact-cta";
import HomeHero from "../components/home-hero";
import ToolsIWorkWith from "../components/tools-i-work-with";
import WhatIDo from "../components/whatido";

export default function Home() {
  return (
    <>
      <HomeHero />
      <WhatIDo />
      <ToolsIWorkWith />
      <AboutMe />
      <ContactCta />
    </>
  );
}
