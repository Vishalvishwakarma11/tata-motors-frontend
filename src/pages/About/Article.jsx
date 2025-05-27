import React from "react";
import HeroBannerSlider from "../../components/homeSlider/HeroBannerSlider";
import {
  designsDesktopImg,
  designsMobileImg,
  registerInterest,
} from "../../components/NewsEvents/registerInterest";
import ArticleHeadline from "../../components/NewsEvents/ArticleHeadline";
import ArticleComponent from "../../components/NewsEvents/ArticleComponent";
import RegisterInterestComponent from "../../components/NewsEvents/RegisterInterestComponent";

const Article = () => {
  return (
    <>
      <HeroBannerSlider
        slidesDesktop={designsDesktopImg}
        slidesMobile={designsMobileImg}
      />
      <section className="hero-section md:px-10 pb-28">
        <ArticleHeadline />
        <ArticleComponent />
      </section>
      <section className="pb-28">
        <RegisterInterestComponent data={registerInterest} />
      </section>
    </>
  );
};

export default Article;
