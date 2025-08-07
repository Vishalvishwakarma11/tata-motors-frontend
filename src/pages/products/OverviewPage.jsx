import { useCallback, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import AtlasPlatform from "../../components/AtlasPlatform/AtlasPlatform";
import CarComponent from "../../components/CarComponents/CarComponent";
import CarCarousel from "../../components/Carousel/CarCarousel";
import CarouselHeading from "../../components/Carousel/CarouselHeading";
import DayNightToggle from "../../components/DayNight/DayNight";
import DealerFinder from "../../components/DealerFinder/DealerFinder";
import HeroBannerSlider from "../../components/homeSlider/HeroBannerSlider";
import ProductVideoSlider from "../../components/homeSlider/ProductVideoSlider";
import NotFound from "../../components/notFound/NotFound";
import SafetyFeature from "../../components/SafetyFeatureTab/SafetyFeature";
import ShowroomPrice from "../../components/ShowroomPrice/ShowroomPrice";
import TestDriveCard from "../../components/TestDriveCard/TestDriveCard";
import VideoSlider from "../../components/VideoSlider/VideoSlider";
import { isLoading } from "../../redux/slices/commonSlice";
import useProductData, { parseProductName } from "../../utils/useProductData";
import ChargingNetwork from "../../components/ChargingNetworkComponent/ChargingNetwork";
import PerformanceStats from "../../components/PerformanceStatsComponent/PerformanceStats";
import { useParams } from "react-router-dom";

const OverviewPage = () => {
  const { data, isValid } = useProductData("overview");
  const dispatch = useDispatch();
  const { productName } = useParams();
  const { modelName, modelType } = parseProductName(productName);

  console.log("isValid", isValid);

  const {
    overviewbannnerDesk,
    overviewbannnerMob,
    carColorVariation,
    overviewVideoSection2,
    designVideoSection,
    designVideoSection2,
    designVideoSection3,
    designBanner,
    designImageVideoSlider,
    designImageVideoSlider2,
    designSlidesData,
    safetyTabFeature,
    safetySliderFeature,
    TechnologySliderFeature,
    performanceHeroSlider,
    performanceHeroBanner,
    performanceSliderFeature,
    performanceSliderFeature1,
    performanceSliderFeature3,
    evPerformanceSliderFeature1,
    evPerformanceSliderFeature2,
    comfortSliderFeature,
    compareCard,
    testDriveCard,
    dayNight,
    citiesData,
    degreeVideo,
    findDealer,
    safetyHero,
    evInnovationSliderFeature,
    evInnovationVideoSection,
    evTechnology1SliderFeature,
    evPerformanceTabFeature,
    evPerformanceTabFeature1,
    technologyHeroSlider,
    evChargingDataOverview,
    evPerformanceStatsOverview,
    performanceImageVideoSlider,
    performanceImageVideoSlider1,
    safetyImageVideoSlider,
    performanceHero,
    performanceHero1,
    technologyHero,
    technologyHero1,
    technologySliderFeature1,
    EvperformanceTabFeature,
    EvperformanceTabFeature1,
    designHeroBannersData,
    overviewImageSection1,
    safetyHero1,
    safetyTabFeature1,
    comfortHeroSlider,
  } = data || {};

  const [cityOutdoorImages, setCityOutdoorImages] = useState({});
  const [carConfigs, setCarConfigs] = useState([{ data: null }]);

  const fetchImages = useCallback(async () => {
    try {
      dispatch(isLoading(true));
      const cityOutdoor = await dayNight();
      setCityOutdoorImages(cityOutdoor);
      dispatch(isLoading(false));
    } catch (error) {
      dispatch(isLoading(false));
      console.log("Failed to load images:", error);
    } finally {
      dispatch(isLoading(false));
    }
  }, [dispatch, dayNight, setCityOutdoorImages]);

  const fetchCarData = useCallback(async () => {
    try {
      dispatch(isLoading(true));
      const [carData] = await Promise.all([
        carColorVariation().catch((error) => {
          console.log("Failed to generate curvvCarsDta:", error);
          return null;
        }),
      ]);

      setCarConfigs([{ data: carData }]);
      dispatch(isLoading(false));
    } catch (error) {
      dispatch(isLoading(false));
      console.log("Failed to fetch car data:", error);
    } finally {
      dispatch(isLoading(false));
    }
  }, [dispatch, carColorVariation, setCarConfigs]);

  useEffect(() => {
    if (dayNight) {
      fetchImages();
      console.log("fetchImages");
    } else {
      setCityOutdoorImages({});
    }
  }, [dayNight, fetchImages, productName]);

  useEffect(() => {
    if (carColorVariation) {
      fetchCarData();
    }
  }, [carColorVariation, fetchCarData]);

  if (!isValid || !data) return <NotFound />;
  return (
    <>
      {overviewbannnerDesk && overviewbannnerMob && (
        <section id="hero-section">
          <HeroBannerSlider
            key={overviewbannnerDesk}
            slidesDesktop={overviewbannnerDesk}
            slidesMobile={overviewbannnerMob}
          />
        </section>
      )}

      {carConfigs.map(
        (car, index) =>
          car.data && (
            <div className="" key={index}>
              <CarComponent
                key={car.data}
                carData={car.data}
                bookBtn={true}
                isFeatureImg={false}
              />
            </div>
          )
      )}

      {evPerformanceStatsOverview && (
        <section>
          <PerformanceStats stats={evPerformanceStatsOverview} />
        </section>
      )}

      {overviewImageSection1 && (
        <section className="pt-[40px] pb-[40px]">
          <AtlasPlatform textColor="#000000" data={overviewImageSection1} />
        </section>
      )}

      {/* {overviewVideoSection && (
        <section
          id="video-slider-section"
          className="max-w-[1270px] mx-auto px-4 pt-[40px] pb-[40px]"
        >
          <VideoSlider
            topTitle={overviewVideoSection.topTitle}
            title={overviewVideoSection.heading}
            description={overviewVideoSection.subHeading
            videoUrls={[overviewVideoSection.videoUrl]}
          />
        </section>
      )} */}

      {citiesData && (
        <section id="showroom-price" className="mx-auto">
          <ShowroomPrice citiesData={citiesData} />
        </section>
      )}

      {designHeroBannersData && (
        <section className="pt-[40px]">
          <AtlasPlatform textColor="#000000" data={designHeroBannersData} />
        </section>
      )}

      {overviewVideoSection2 && (
        <section
          id="video-slider-section"
          className="max-w-[1270px] mx-auto px-4 pt-[40px]"
        >
          <VideoSlider
            topTitle={overviewVideoSection2.topTitle}
            title={overviewVideoSection2.heading}
            description={overviewVideoSection2.subHeading}
            videoUrls={[overviewVideoSection2.videoUrl]}
          />
        </section>
      )}

      {designVideoSection && (
        <section
          id="video-slider-section"
          className="max-w-[1270px] mx-auto px-4 pt-[40px]"
        >
          <VideoSlider
            topTitle={designVideoSection.topTitle}
            title={designVideoSection.heading}
            description={designVideoSection.subHeading}
            videoUrls={[designVideoSection.videoUrl]}
          />
        </section>
      )}

      {degreeVideo && (
        <section
          id="90-deg-section"
          className="max-w-[1270px] mx-auto px-4 pt-[40px]"
        >
          <VideoSlider
            title={degreeVideo.heading}
            description={degreeVideo.subHeading}
            videoUrls={[degreeVideo.videoUrl]}
          />
        </section>
      )}

      {designSlidesData?.content?.length > 0 && (
        <section className="max-w-[1270px] mx-auto px-4 pt-[40px]">
          {designSlidesData.topTitle && designSlidesData.heading && (
            <CarouselHeading
              topTitle={designSlidesData.topTitle}
              heading={designSlidesData.heading}
            />
          )}
          {designSlidesData.content.map((slideGroup, groupIndex) => (
            <CarCarousel
              key={groupIndex}
              slides={slideGroup}
              isRight={groupIndex % 2 === 0}
            />
          ))}
        </section>
      )}

      {designVideoSection2 && (
        <section
          id="video-slider-section"
          className="max-w-[1270px] mx-auto px-4 pt-[40px]"
        >
          <VideoSlider
            topTitle={designVideoSection2.topTitle}
            title={designVideoSection2.heading}
            description={designVideoSection2.subHeading}
            videoUrls={[designVideoSection2.videoUrl]}
          />
        </section>
      )}

      {designImageVideoSlider &&
        designImageVideoSlider.desktopSlides &&
        designImageVideoSlider.mobileSlides &&
        designImageVideoSlider.desktopSlides.length > 0 &&
        designImageVideoSlider.mobileSlides.length > 0 && (
          <ProductVideoSlider
            topTitle={designImageVideoSlider.topTitle}
            title={designImageVideoSlider.heading}
            description={designImageVideoSlider.subHeading}
            slidesDesktop={designImageVideoSlider.desktopSlides}
            slidesMobile={designImageVideoSlider.mobileSlides}
          />
        )}

      {designImageVideoSlider2 &&
        designImageVideoSlider2.desktopSlides &&
        designImageVideoSlider2.mobileSlides &&
        designImageVideoSlider2.desktopSlides.length > 0 &&
        designImageVideoSlider2.mobileSlides.length > 0 && (
          <ProductVideoSlider
            topTitle={designImageVideoSlider2.topTitle}
            title={designImageVideoSlider2.heading}
            description={designImageVideoSlider2.subHeading}
            slidesDesktop={designImageVideoSlider2.desktopSlides}
            slidesMobile={designImageVideoSlider2.mobileSlides}
          />
        )}

      {cityOutdoorImages?.imageCity && cityOutdoorImages?.imageOutdoor && (
        <section className="pt-[40px]">
          <DayNightToggle
            key={productName}
            imageCity={cityOutdoorImages?.imageCity}
            imageOutdoor={cityOutdoorImages?.imageOutdoor}
          />
        </section>
      )}

      {designVideoSection3 && (
        <section
          id="video-slider-section"
          className="max-w-[1270px] mx-auto px-4 pt-[40px] pb-10"
        >
          <VideoSlider
            topTitle={designVideoSection3.topTitle}
            title={designVideoSection3.heading}
            description={designVideoSection3.subHeading}
            videoUrls={[designVideoSection3.videoUrl]}
          />
        </section>
      )}
      {/* performanceHeroBanner */}
      {designBanner && (
        <section className="py-[40px]">
          <AtlasPlatform data={designBanner} />
        </section>
      )}

      {evInnovationSliderFeature?.content?.length > 0 && (
        <section className="w-full py-[40px]">
          <div className="max-w-[1270px] mx-auto px-4">
            {evInnovationSliderFeature.topTitle &&
              evInnovationSliderFeature.heading && (
                <CarouselHeading
                  topTitle={evInnovationSliderFeature.topTitle}
                  heading={evInnovationSliderFeature.heading}
                />
              )}
            {evInnovationSliderFeature.content.map((slide, index) => (
              <CarCarousel
                key={index}
                slides={slide}
                isRight={index % 2 !== 0}
              />
            ))}
          </div>
        </section>
      )}

      {/* {evInnovationVideoSection && (
        <section className="max-w-[1270px] mx-auto px-4 pt-[40px]">
          <VideoSlider
            topTitle={evInnovationVideoSection.topTitle}
            title={evInnovationVideoSection.heading}
            // description={evInnovationVideoSection.subHeading}
            videoUrls={[evInnovationVideoSection.videoUrl]}
          />
        </section>
      )} */}

      {evInnovationVideoSection && (
        <section className="pt-[40px]">
          <AtlasPlatform textColor="#000000" data={evInnovationVideoSection} />
        </section>
      )}

      {safetyImageVideoSlider && (
        <section className="pt-10 -mb-10">
          <ProductVideoSlider
            topTitle={safetyImageVideoSlider.topTitle}
            title={safetyImageVideoSlider.heading}
            description={safetyImageVideoSlider.subHeading}
            topTitleColor={safetyImageVideoSlider.topTitleColor}
            titleColor={safetyImageVideoSlider.titleColor}
            descriptionColor={safetyImageVideoSlider.descriptionColor}
            bgColor={safetyImageVideoSlider.bgColor}
            slidesDesktop={safetyImageVideoSlider.desktopSlides || []}
            slidesMobile={safetyImageVideoSlider.mobileSlides || []}
          />
        </section>
      )}
      {performanceHero1 && (
        <section className="pt-[40px]">
          <AtlasPlatform
            textColor="#fff"
            bgColor="#212529"
            data={performanceHero1}
          />
        </section>
      )}

      {safetyHero && (
        <section className="pt-[40px]">
          <AtlasPlatform data={safetyHero} />
        </section>
      )}

      {safetyTabFeature && (
        <section className="bg-[#212529] py-[40px] px-4 md:px-0">
          <SafetyFeature
            heading={safetyTabFeature.heading}
            subHeading={safetyTabFeature.subHeading}
            content={safetyTabFeature.content}
          />
        </section>
      )}

      {safetySliderFeature?.content?.length > 0 && (
        <section className="w-full py-[40px]">
          <div className="max-w-[1270px] mx-auto px-4">
            {safetySliderFeature.heading && safetySliderFeature.subHeading && (
              <CarouselHeading
                heading={safetySliderFeature.heading}
                subHeading={safetySliderFeature.subHeading}
              />
            )}
            {safetySliderFeature.content.map((slide, index) => (
              <CarCarousel
                key={index}
                slides={slide}
                isRight={index % 2 !== 0}
              />
            ))}
          </div>
        </section>
      )}

      {performanceHeroSlider && (
        <section className="bg-[#212529] pt-[40px]">
          <VideoSlider
            topTitle={performanceHeroSlider.topTitle}
            title={performanceHeroSlider.heading}
            description={performanceHeroSlider.subHeading}
            videoUrls={[performanceHeroSlider.videoUrl]}
            titleColor="text-white"
          />
        </section>
      )}

      {/* performanceHeroBanner */}
      {performanceHeroBanner && (
        <section className="py-[40px]">
          <AtlasPlatform data={performanceHeroBanner} />
        </section>
      )}

      {performanceSliderFeature?.content?.length > 0 && (
        <section className="bg-[#212529] text-white py-[40px] px-4 md:px-0">
          <CarouselHeading
            topTitle={performanceSliderFeature.topTitle}
            heading={performanceSliderFeature.heading}
            subHeading={performanceSliderFeature.subHeading}
          />

          {performanceSliderFeature.content.map((slide, index) => (
            <CarCarousel
              key={index}
              slides={slide}
              isRight={index % 2 !== 0}
              isDarkBg={true}
            />
          ))}
        </section>
      )}

      {performanceHero && (
        <section className="pt-[40px]">
          <AtlasPlatform textColor="#000000" data={performanceHero} />
        </section>
      )}

      {evPerformanceTabFeature && (
        <section className="bg-[#212529] py-[40px] px-4 md:px-0">
          <SafetyFeature
            heading={evPerformanceTabFeature.heading}
            subHeading={evPerformanceTabFeature.subHeading}
            content={evPerformanceTabFeature.content}
          />
        </section>
      )}
      {evPerformanceTabFeature1 && (
        <section className="bg-[#212529] py-[40px] px-4 md:px-0">
          <SafetyFeature
            heading={evPerformanceTabFeature1.heading}
            subHeading={evPerformanceTabFeature1.subHeading}
            content={evPerformanceTabFeature1.content}
          />
        </section>
      )}

      {performanceImageVideoSlider &&
        performanceImageVideoSlider.desktopSlides &&
        performanceImageVideoSlider.mobileSlides &&
        performanceImageVideoSlider.desktopSlides.length > 0 &&
        performanceImageVideoSlider.mobileSlides.length > 0 && (
          <ProductVideoSlider
            topTitle={performanceImageVideoSlider.topTitle}
            title={performanceImageVideoSlider.heading}
            description={performanceImageVideoSlider.subHeading}
            slidesDesktop={performanceImageVideoSlider.desktopSlides}
            slidesMobile={performanceImageVideoSlider.mobileSlides}
            topTitleColor={performanceImageVideoSlider.topTitleColor}
            titleColor={performanceImageVideoSlider.titleColor}
            descriptionColor={performanceImageVideoSlider.descriptionColor}
            bgColor={performanceImageVideoSlider.bgColor}
          />
        )}

      {performanceSliderFeature3?.content?.length > 0 && (
        <section className="bg-[#212529] text-white py-[40px] px-4 md:px-0">
          <CarouselHeading
            topTitle={performanceSliderFeature3.topTitle}
            heading={performanceSliderFeature3.heading}
            subHeading={performanceSliderFeature3.subHeading}
          />

          {performanceSliderFeature3.content.map((slide, index) => (
            <CarCarousel
              key={index}
              slides={slide}
              isRight={index % 2 !== 0}
              isDarkBg={true}
            />
          ))}
        </section>
      )}

      {performanceSliderFeature1?.content?.length > 0 && (
        <section className="bg-[#212529] text-white py-[40px] px-4 md:px-0">
          <CarouselHeading
            topTitle={performanceSliderFeature1.topTitle}
            heading={performanceSliderFeature1.heading}
            subHeading={performanceSliderFeature1.subHeading}
          />

          {performanceSliderFeature1.content.map((slide, index) => (
            <CarCarousel
              key={index}
              slides={slide}
              isRight={index % 2 !== 0}
              isDarkBg={true}
            />
          ))}
        </section>
      )}

      {EvperformanceTabFeature && (
        <section className="bg-[#212529] py-[40px] px-4 md:px-0">
          <SafetyFeature
            heading={EvperformanceTabFeature.heading}
            subHeading={EvperformanceTabFeature.subHeading}
            content={EvperformanceTabFeature.content}
          />
        </section>
      )}

      {evPerformanceSliderFeature1?.content?.length > 0 && (
        <section className="bg-[#212529] text-white py-[40px] px-4 md:px-0">
          <CarouselHeading
            topTitle={evPerformanceSliderFeature1.topTitle}
            heading={evPerformanceSliderFeature1.heading}
            subHeading={evPerformanceSliderFeature1.subHeading}
          />

          {evPerformanceSliderFeature1.content.map((slide, index) => (
            <CarCarousel
              key={index}
              slides={slide}
              isRight={index % 2 !== 0}
              isDarkBg={true}
            />
          ))}
        </section>
      )}

      {EvperformanceTabFeature1 && (
        <section className="bg-[#212529] py-[40px] px-4 md:px-0">
          <SafetyFeature
            heading={EvperformanceTabFeature1.heading}
            subHeading={EvperformanceTabFeature1.subHeading}
            content={EvperformanceTabFeature1.content}
          />
        </section>
      )}

      {performanceImageVideoSlider1 &&
        performanceImageVideoSlider1.desktopSlides &&
        performanceImageVideoSlider1.mobileSlides &&
        performanceImageVideoSlider1.desktopSlides.length > 0 &&
        performanceImageVideoSlider1.mobileSlides.length > 0 && (
          <ProductVideoSlider
            topTitle={performanceImageVideoSlider1.topTitle}
            title={performanceImageVideoSlider1.heading}
            description={performanceImageVideoSlider1.subHeading}
            slidesDesktop={performanceImageVideoSlider1.desktopSlides}
            slidesMobile={performanceImageVideoSlider1.mobileSlides}
            topTitleColor={performanceImageVideoSlider1.topTitleColor}
            titleColor={performanceImageVideoSlider1.titleColor}
            descriptionColor={performanceImageVideoSlider1.descriptionColor}
            bgColor={performanceImageVideoSlider1.bgColor}
          />
        )}

      {evPerformanceSliderFeature2?.content?.length > 0 && (
        <section className="bg-[#212529] text-white py-[40px] px-4 md:px-0">
          <CarouselHeading
            topTitle={evPerformanceSliderFeature2.topTitle}
            heading={evPerformanceSliderFeature2.heading}
            subHeading={evPerformanceSliderFeature2.subHeading}
          />

          {evPerformanceSliderFeature2.content.map((slide, index) => (
            <CarCarousel
              key={index}
              slides={slide}
              isRight={index % 2 !== 0}
              isDarkBg={true}
            />
          ))}
        </section>
      )}

      {technologyHero && (
        <section className="pt-[40px]">
          <AtlasPlatform
            textColor="#212529"
            bgColor="#fff"
            data={technologyHero}
          />
        </section>
      )}
      {technologyHero1 && (
        <section className="pt-[40px]">
          <AtlasPlatform
            textColor="#212529"
            bgColor="#fff"
            data={technologyHero1}
          />
        </section>
      )}

      {/* {performanceImageVideoSlider &&
        performanceImageVideoSlider.desktopSlides &&
        performanceImageVideoSlider.mobileSlides &&
        performanceImageVideoSlider.desktopSlides.length > 0 &&
        performanceImageVideoSlider.mobileSlides.length > 0 && (
          <ProductVideoSlider
            topTitle={performanceImageVideoSlider.topTitle}
            title={performanceImageVideoSlider.heading}
            description={performanceImageVideoSlider.subHeading}
            slidesDesktop={performanceImageVideoSlider.desktopSlides}
            slidesMobile={performanceImageVideoSlider.mobileSlides}
            topTitleColor={performanceImageVideoSlider.topTitleColor}
            titleColor={performanceImageVideoSlider.titleColor}
            descriptionColor={performanceImageVideoSlider.descriptionColor}
            bgColor={performanceImageVideoSlider.bgColor}
          />
        )} */}

      {TechnologySliderFeature?.content?.length > 0 && (
        <section className="w-full py-[40px] px-4 md:px-0">
          {(TechnologySliderFeature.topTitle ||
            TechnologySliderFeature.heading ||
            TechnologySliderFeature.subHeading) && (
            <CarouselHeading
              topTitle={TechnologySliderFeature.topTitle}
              heading={TechnologySliderFeature.heading}
              subHeading={TechnologySliderFeature.subHeading}
            />
          )}
          {TechnologySliderFeature.content.map((slide, index) => (
            <CarCarousel
              key={index}
              slides={slide}
              isRight={index % 2 !== 0}
              isDarkBg={false}
            />
          ))}
        </section>
      )}

      {technologyHeroSlider && (
        <section className="bg-white text-[#212529] pt-[40px] pb-[40px]">
          <VideoSlider
            topTitle={technologyHeroSlider.topTitle}
            title={technologyHeroSlider.heading}
            description={technologyHeroSlider.subHeading}
            videoUrls={[technologyHeroSlider.videoUrl]}
          />
        </section>
      )}

      {evTechnology1SliderFeature?.content?.length > 0 && (
        <section className="w-full py-[40px]">
          <div className="max-w-[1270px] mx-auto px-4">
            {evTechnology1SliderFeature.heading &&
              evTechnology1SliderFeature.topTitle && (
                <CarouselHeading
                  heading={evTechnology1SliderFeature.heading}
                  topTitle={evTechnology1SliderFeature.topTitle}
                />
              )}
            {evTechnology1SliderFeature.content.map((slide, index) => (
              <CarCarousel
                key={index}
                slides={slide}
                isRight={index % 2 == 0}
              />
            ))}
          </div>
        </section>
      )}

      {technologySliderFeature1?.content?.length > 0 && (
        <section className="max-w-[1270px] mx-auto px-4 pt-[40px]">
          {technologySliderFeature1.topTitle &&
            technologySliderFeature1.heading && (
              <CarouselHeading
                topTitle={technologySliderFeature1.topTitle}
                heading={technologySliderFeature1.heading}
              />
            )}
          {technologySliderFeature1.content.map((slideGroup, groupIndex) => (
            <CarCarousel
              key={groupIndex}
              slides={slideGroup}
              isRight={groupIndex % 2 !== 0}
            />
          ))}
        </section>
      )}

      {/* 
      {comfortHero && (
        <section className="pt-[40px]">
          <AtlasPlatform
            textColor="#212529"
            bgColor="#fff"
            data={comfortHero}
          />
        </section>
      )} */}

      {comfortHeroSlider &&
        comfortHeroSlider.desktopSlides &&
        comfortHeroSlider.mobileSlides &&
        comfortHeroSlider.desktopSlides.length > 0 &&
        comfortHeroSlider.mobileSlides.length > 0 && (
          <ProductVideoSlider
            topTitle={comfortHeroSlider.topTitle}
            title={comfortHeroSlider.heading}
            description={comfortHeroSlider.subHeading}
            slidesDesktop={comfortHeroSlider.desktopSlides}
            slidesMobile={comfortHeroSlider.mobileSlides}
            topTitleColor={comfortHeroSlider.topTitleColor}
            titleColor={comfortHeroSlider.titleColor}
            descriptionColor={comfortHeroSlider.descriptionColor}
            bgColor={comfortHeroSlider.bgColor}
          />
        )}

      {comfortSliderFeature?.content?.length > 0 && (
        <section className="w-full bg-[#212529] text-white pt-[40px] px-4 md:px-0">
          {comfortSliderFeature.topTitle && comfortSliderFeature.heading && (
            <CarouselHeading
              topTitle={comfortSliderFeature.topTitle}
              heading={comfortSliderFeature.heading}
              subHeading={comfortSliderFeature.subHeading}
            />
          )}
          {comfortSliderFeature.content.map((slide, index) => (
            <CarCarousel
              key={index}
              slides={slide}
              isRight={index % 2 === 0}
              isDarkBg={true}
            />
          ))}
        </section>
      )}

      {/* {evPerformanceTabFeature && (
        <section className="bg-[#282828] py-[40px] px-4 md:px-0">
          <SafetyFeature
            heading={evPerformanceTabFeature.heading}
            subHeading={evPerformanceTabFeature.subHeading}
            content={evPerformanceTabFeature.content}
          />
        </section>
      )} */}
      {/* {evPerformanceTabFeature1 && (
        <section className="bg-[#282828] py-[40px] px-4 md:px-0">
          <SafetyFeature
            heading={evPerformanceTabFeature1.heading}
            subHeading={evPerformanceTabFeature1.subHeading}
            content={evPerformanceTabFeature1.content}
          />
        </section>
      )} */}

      {safetyHero1 && (
        <section className="pt-[40px] bg-[#212529] text-white">
          <AtlasPlatform data={safetyHero1} />
        </section>
      )}

      {safetyTabFeature1 && (
        <section className="bg-[#212529] py-[40px] px-4 md:px-0">
          <SafetyFeature
            heading={safetyTabFeature1.heading}
            subHeading={safetyTabFeature1.subHeading}
            content={safetyTabFeature1.content}
          />
        </section>
      )}

      {evChargingDataOverview && (
        <section className="text-center pt-10 px-4 bg-white">
          <ChargingNetwork data={evChargingDataOverview} />
        </section>
      )}

      {findDealer && (
        <section className="pt-[40px]">
          <DealerFinder data={findDealer} />
        </section>
      )}

      {testDriveCard && (
        <section className="test-drive-section pt-[40px] px-4 md:px-0">
          <TestDriveCard data={testDriveCard} />
        </section>
      )}

      {compareCard && (
        <section className="test-drive-section px-4 md:px-0">
          <TestDriveCard data={compareCard} isRight={true} />
        </section>
      )}

      {productName == "curvv" && (
        <section className="max-w-[1270px] mx-auto px-4 pb-16">
          <p className="text-lg text-[#7a8084]">
            *Tata CURVV has achieved the highest adult occupant safety scores,
            as per the 2024 tests conducted by BNCAP, in the SUV category with a
            length between 4 and 4.3 meters and engine capacity under 1.5L.
          </p>
        </section>
      )}

      {productName == "tiagoEv" && (
        <section className="max-w-[1270px] mx-auto px-4 pb-16">
          <p className="text-lg text-[#7a8084]">
            *EMI calculated is based on flexi scheme of ₹809 per lac installment
            for first 6 months. The subsequent EMIs after 6 months will be
            higher. The final EMI and funding decision will be at the sole
            discretion of the financier.
          </p>
          <p className="text-lg text-[#7a8084] pt-2">
            # ARAI Certified, Urban + Extra Urban (MIDC Part 1 + Part 2), actual
            performance figures may vary depending on various conditions
            including driving pattern, etc.
          </p>
        </section>
      )}
    </>
  );
};

export default OverviewPage;
