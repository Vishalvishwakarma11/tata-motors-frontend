import React from "react";
import HeroBanner from "../../components/homeSlider/Herobanner";

import {
  customerImg,
  description,
  descriptionDesign,
  designsDesktopImg,
  designsMobileImg,
  featurePerformance,
  featureSafety,
  ourStory,
} from "../../components/AboutUs/ourStory";
import TopTextSection from "../../components/AboutUs/TopTextSection";
import FeatureSection from "../../components/AboutUs/FeatureSection";
import NewsEventsCarousel from "../../components/AboutUs/NewsEventsCarousel";
import HeroBannerSlider from "../../components/homeSlider/HeroBannerSlider";

const OurStory = () => {
  return (
    <>
      <HeroBanner data={ourStory} />
      <TopTextSection description={description} />
      <section className="px-5 md:px-10 md:py-10 py-5">
        <HeroBanner data={customerImg} />
      </section>
      <FeatureSection data={featurePerformance} />
      <section className="hero-section md:px-10">
        <HeroBannerSlider
          slidesDesktop={designsDesktopImg}
          slidesMobile={designsMobileImg}
        />
        <TopTextSection description={descriptionDesign} />
      </section>

      <FeatureSection data={featureSafety} />
      <NewsEventsCarousel />
    </>
  );
};

export default OurStory;
