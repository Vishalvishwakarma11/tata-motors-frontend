import HeroBannerSlider from "../../components/homeSlider/HeroBannerSlider";
import ArticleComponent from "../../components/NewsEvents/ArticleComponent";
import ArticleHeadline from "../../components/NewsEvents/ArticleHeadline";
import {
  designsDesktopImg,
  designsMobileImg,
} from "../../components/NewsEvents/registerInterest";

const Article = () => {
  return (
    <>
      {/* <HeroBannerSlider
        slidesDesktop={designsDesktopImg}
        slidesMobile={designsMobileImg}
      /> */}
      <section className="hero-section md:px-10 pb-28">
        <ArticleHeadline />
        {/* <ArticleComponent /> */}
      </section>
    </>
  );
};

export default Article;
