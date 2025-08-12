import nexonevBroucher from "../assets/documents/NexonEV _Brochure _2025.pdf";
import punchevBroucher from "../assets/documents/PunchEV_Brochure_2025.pdf";
import tiagoevBroucher from "../assets/documents/TiagoEV_Brochure_2025.pdf";

import nexon_ev_knowmore from "../assets/images/overview-nexon-ev/know-more.avif";

import {
  generateNexonEvCarsData,
  loadnexonEvCityOutdoor,
  nexonEvCitiesData,
  nexonEvComfortImageVideoSlider,
  nexonevComfortSliderFeature,
  nexonEvCompare,
  nexonevdesignImageSection,
  nexonEvdesignSlidesData,
  nexonevInnovationaImageSection,
  nexonevInnovationSliderFeature,
  nexonEvoverviewImageSection,
  nexonEvperformanceHeroSlider,
  nexonEvPerformanceImageVideoSlider,
  nexonEvperformanceSliderFeature,
  nexonEvperformanceSliderFeature1,
  nexonEvPerformanceStatsOverview,
  nexonevPerformanceTabFeature,
  nexonevPerformanceTabFeature1,
  nexonevSafetyHero,
  nexonevSafetySliderFeature,
  nexonevTechnology1SliderFeature,
  nexonevTechnologySliderFeature,
  nexonEvtestDriveCard,
} from "./ev/nexon.ev/overview";
import {
  nexonEvPriceFilerForm,
  nexonEvPriceHeroBanner,
  nexonEvTestDrive2,
} from "./ev/nexon.ev/price";
import { nexonEvFindDealer, nexonEvSpecsHeroBanner } from "./ev/nexon.ev/specs";
import {
  generatePunchEvCarsData,
  loadpunchEvCityOutdoor,
  punchEvCitiesData,
  punchEvcomfortSliderFeature,
  punchEvCompare,
  punchEvdesignBanner,
  punchEvdesignImageVideoSlider2,
  punchEvdesignSlidesData,
  punchEvdesignVideoSection,
  punchEvFindDealer,
  punchEvoverviewVideoSection,
  punchEvperformanceHeroSlider,
  punchEvPerformanceImageVideoSlider,
  punchEvPerformanceImageVideoSlider1,
  punchEvperformanceSliderFeature2,
  punchEvperformanceSliderFeature3,
  punchEvperformanceSliderFeature4,
  punchEvperformanceTabFeature,
  punchEvperformanceTabFeature1,
  punchEvsafetySliderFeature,
  punchEvTechnologySliderFeature,
  punchEvtestDriveCard,
  punchPerformanceStatsOverview,
} from "./ev/punch.ev/overview";
import { punchevSpecsHeroBanner } from "./ev/punch.ev/specs";
import { tiagoEvFindDealer } from "./ev/tiago.ev/compare";
import {
  generateTiagoevCarsData,
  loadtiagoEvCityOutdoor,
  tiagoevcomfortSliderFeature,
  tiagoevCompare,
  tiagoevDesignSliderFeature,
  tiagoevFindDealer,
  tiagoevPerformanceHero,
  tiagoevPerformanceHero1,
  tiagoevperformanceSliderFeature,
  tiagoevperformanceSliderFeature1,
  tiagoevPerformanceTabFeature1,
  tiagoevsafetyHero1,
  tiagoevsafetyTabFeature,
  tiagoevtechnologyHero,
  tiagoevtechnologyHero1,
  tiagoevtechnologySliderFeature1,
  tiagoevtestDriveCard,
} from "./ev/tiago.ev/overview";
import { tiagoevSpecsHeroBanner } from "./ev/tiago.ev/specs";
import {
  nexonEvColorVariation,
  punchEvColorVariation,
  TiagoevColorVariation,
} from "./home/home";

const productData = {
  punchEv: {
    overview: {
      carColorVariation: generatePunchEvCarsData,
      evPerformanceStatsOverview: punchPerformanceStatsOverview,
      overviewVideoSection: punchEvoverviewVideoSection,
      dayNight: loadpunchEvCityOutdoor,
      safetySliderFeature: punchEvsafetySliderFeature,
      citiesData: punchEvCitiesData,
      designVideoSection: punchEvdesignVideoSection,
      designBanner: punchEvdesignBanner,
      designSlidesData: punchEvdesignSlidesData,
      designImageVideoSlider2: punchEvdesignImageVideoSlider2,
      performanceHeroSlider: punchEvperformanceHeroSlider,
      performanceImageVideoSlider: punchEvPerformanceImageVideoSlider,
      performanceImageVideoSlider1: punchEvPerformanceImageVideoSlider1,
      performanceSliderFeature3: punchEvperformanceSliderFeature3,
      evPerformanceSliderFeature1: punchEvperformanceSliderFeature4,
      evPerformanceSliderFeature2: punchEvperformanceSliderFeature2,
      TechnologySliderFeature: punchEvTechnologySliderFeature,
      EvperformanceTabFeature: punchEvperformanceTabFeature,
      EvperformanceTabFeature1: punchEvperformanceTabFeature1,
      comfortSliderFeature: punchEvcomfortSliderFeature,
      testDriveCard: punchEvtestDriveCard,
      findDealer: punchEvFindDealer,
      compareCard: punchEvCompare,
    },
    specs: {
      heroBanner: punchevSpecsHeroBanner,
      findDealer: punchEvFindDealer,
      testDriveCard: punchEvtestDriveCard,
      compareCard: punchEvCompare,
    },
    price: {
      // priceFilerForm: nexonEvPriceFilerForm,
      compareCard: punchEvCompare,
      testDrive2: punchEvFindDealer,
    },
    compare: { findDealer: "" },
    brochure: {
      file: punchevBroucher,
    },
  },

  nexonEv: {
    overview: {
      carColorVariation: generateNexonEvCarsData,
      evInnovationSliderFeature: nexonevInnovationSliderFeature,
      evInnovationVideoSection: nexonevInnovationaImageSection,
      TechnologySliderFeature: nexonevTechnologySliderFeature,
      evTechnology1SliderFeature: nexonevTechnology1SliderFeature,
      evPerformanceTabFeature: nexonevPerformanceTabFeature,
      evPerformanceTabFeature1: nexonevPerformanceTabFeature1,
      overviewImageSection: nexonEvoverviewImageSection,

      dayNight: loadnexonEvCityOutdoor,
      evPerformanceStatsOverview: nexonEvPerformanceStatsOverview,
      safetyHero: nexonevSafetyHero,
      safetySliderFeature: nexonevSafetySliderFeature,
      comfortSliderFeature: nexonevComfortSliderFeature,
      performanceSliderFeature: nexonEvperformanceSliderFeature,
      citiesData: nexonEvCitiesData,
      overviewImageSection1: nexonEvoverviewImageSection,
      performanceHeroBanner: nexonEvperformanceHeroSlider,
      performanceSliderFeature1: nexonEvperformanceSliderFeature1,
      performanceImageVideoSlider: nexonEvPerformanceImageVideoSlider,
      designSlidesData: nexonEvdesignSlidesData,
      designHeroBannersData: nexonevdesignImageSection,
      comfortHeroSlider: nexonEvComfortImageVideoSlider,
      testDriveCard: nexonEvtestDriveCard,
      compareCard: nexonEvCompare,
    },
    specs: {
      heroBanner: nexonEvSpecsHeroBanner,
      findDealer: nexonEvFindDealer,
      compareCard: nexonEvCompare,
    },
    price: {
      heroBanner: nexonEvPriceHeroBanner,
      knowMoreImg: nexon_ev_knowmore,
      priceFilerForm: nexonEvPriceFilerForm,
      compareCard: nexonEvCompare,
      testDrive2: nexonEvTestDrive2,
    },
    compare: { findDealer: nexonEvFindDealer },
    brochure: {
      file: nexonevBroucher,
    },
  },

  tiagoEv: {
    overview: {
      carColorVariation: generateTiagoevCarsData,
      designSlidesData: tiagoevDesignSliderFeature,
      dayNight: loadtiagoEvCityOutdoor,
      performanceHero1: tiagoevPerformanceHero1,
      safetyTabFeature: tiagoevPerformanceTabFeature1,
      performanceSliderFeature: tiagoevperformanceSliderFeature,
      performanceHero: tiagoevPerformanceHero,
      performanceSliderFeature1: tiagoevperformanceSliderFeature1,
      technologyHero: tiagoevtechnologyHero,
      technologyHero1: tiagoevtechnologyHero1,
      technologySliderFeature1: tiagoevtechnologySliderFeature1,
      comfortSliderFeature: tiagoevcomfortSliderFeature,
      safetyHero1: tiagoevsafetyHero1,
      safetyTabFeature1: tiagoevsafetyTabFeature,
      findDealer: tiagoevFindDealer,
      testDriveCard: tiagoevtestDriveCard,
      compareCard: tiagoevCompare,
    },
    specs: {
      heroBanner: tiagoevSpecsHeroBanner,
      findDealer: tiagoevFindDealer,
      testDriveCard: tiagoevtestDriveCard,
      compareCard: tiagoevCompare,
    },
    price: {
      heroBanner: "",
      knowMoreImg: "",
      priceFilerForm: "",
      compareCard: tiagoevCompare,
      testDrive2: tiagoevFindDealer,
    },
    compare: { findDealer: tiagoEvFindDealer },
    brochure: {
      file: tiagoevBroucher,
    },
  },
};

export const compareCarImageWithColors = {
  punch: {
    title: "PUNCH",
    imageUrl: punchEvColorVariation.carColors,
    // price: "₹6.50 Lakh",
  },
  tiago: {
    title: "TIAGO",
    imageUrl: TiagoevColorVariation.carColors,
    // price: "₹6.50 Lakh",
  },
  nexon: {
    title: "NEXON",
    imageUrl: nexonEvColorVariation.carColors,
    // price: "₹6.50 Lakh",
  },
};

export default productData;
