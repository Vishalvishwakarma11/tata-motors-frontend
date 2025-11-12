import nexonevBroucher from "../assets/documents/NexonEV _Brochure _2025.pdf";
import punchevBroucher from "../assets/documents/PunchEV_Brochure_2025.pdf";
import tiagoevBroucher from "../assets/documents/TiagoEV_Brochure_2025.pdf";

import punchBrochure from "../assets/documents/punch-brochure.pdf";
import tiagoBrochure from "../assets/documents/tiago-brochure.pdf";
import nexon_ev_knowmore from "../assets/images/overview-nexon-ev/know-more.avif";
import {
  punchpriceFilerForm,
  punchPriceHeroBanner,
  punchTestDrive2,
} from "../utils/ice/punch/price";
import {
  punchFindDealer,
  punchSpecsHeroBanner,
} from "../utils/ice/punch/specs";
import {
  tiagopriceFilerForm,
  tiagoPriceHeroBanner,
  tiagoTestDrive2,
} from "../utils/ice/tiago/price";
import { tiagoSpecsHeroBanner } from "../utils/ice/tiago/specs";

import nexon_knowmore from "../assets/images/overview-nexon/know-more-nexon.avif";
import punch_knowmore from "../assets/images/overview-punch/digital-showroom-new-1.avif";
import tiago_knowmore from "../assets/images/tiago-knowmore.avif";

import {
  generateNexonCarsData,
  loadNexonCityOutdoor,
  nexonCitiesData,
  nexoncomfortSliderFeature,
  nexonCompare,
  nexondesignSlidesData,
  nexondesignVideoSection,
  nexondesignVideoSection2,
  nexonFindDealer,
  nexonperformanceSliderFeature,
  nexonsafetyHero,
  nexonsafetySliderFeature,
  nexonsafetyTabFeature,
  nexonTechnologySliderFeature,
  nexontestDriveCard,
} from "../utils/ice/nexon/overview";
import {
  nexonpriceFilerForm,
  nexonPriceHeroBanner,
  nexonTestDrive2,
} from "../utils/ice/nexon/price";
import { nexonSpecsHeroBanner } from "../utils/ice/nexon/specs";
import {
  generatePunchCarsData,
  loadPunchCityOutdoor,
  punch90Video,
  punchCitiesData,
  punchcomfortSliderFeature,
  punchCompare,
  punchdesignSlidesData,
  punchdesignVideoSection,
  punchperformanceHeroSlider,
  punchperformanceSliderFeature,
  punchsafetyHero,
  punchsafetySliderFeature,
  punchsafetyTabFeature,
  punchTechnologySliderFeature,
  punchtestDriveCard,
} from "../utils/ice/punch/overview";
import { tiagoFindDealer } from "../utils/ice/tiago/compare";
import {
  generateTiagoCarsData,
  tiagoCitiesData,
  tiagoCityOutdoorData,
  tiagocomfortSliderFeature,
  tiagoCompare,
  tiagodesignSlidesData,
  tiagodesignVideoSection,
  tiagoperformanceSliderFeature,
  tiagosafetyHero,
  tiagosafetySliderFeature,
  tiagosafetyTabFeature,
  tiagoTechnologySliderFeature,
  tiagotestDriveCard,
} from "../utils/ice/tiago/overview";
import {
  generateNexonEvCarsData,
  loadnexonEvCityOutdoor,
  nexonEvCitiesData,
  nexonEvComfortImageVideoSlider,
  nexonevComfortSliderFeature,
  nexonEvCompare,
  // nexonevDesignSliderFeature,
  nexonEvdesignSlidesData,
  // nexonevdesignVideoSection2,
  nexonevInnovationSliderFeature,
  // nexonevPerformanceHero,
  nexonEvperformanceHeroSlider,
  nexonEvPerformanceImageVideoSlider,
  nexonEvperformanceSliderFeature,
  // nexonevPerformanceSliderFeature,
  nexonEvperformanceSliderFeature1,
  // nexonEvPerformanceStatsOverview,
  nexonevPerformanceTabFeature,
  nexonevPerformanceTabFeature1,
  nexonevSafetyHero,
  nexonevSafetySliderFeature,
  // nexonevSaftySliderFeature,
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
  punchEvdesignImageVideoSlider2,
  punchEvdesignSlidesData,
  punchEvdesignVideoSection,
  punchEvFindDealer,
  // punchEvdesignVideoSection2,
  punchEvoverviewVideoSection,
  punchEvperformanceHeroSlider,
  // punchEvperformanceSliderFeature,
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
import { tiagoevPriceHeroBanner } from "./ev/tiago.ev/price";

import {
  nexonevdesignImageSection,
  nexonevInnovationaImageSection,
  nexonEvoverviewImageSection,
} from "./ev/nexon.ev/overview";
import { punchEvdesignBanner } from "./ev/punch.ev/overview";
import { punchevSpecsHeroBanner } from "./ev/punch.ev/specs";
import { tiagoEvFindDealer } from "./ev/tiago.ev/compare";
import {
  nexonColorVariation,
  nexonEvColorVariation,
  punchColorVariation,
  punchEvColorVariation,
  tiagoColorVariation,
  TiagoevColorVariation,
} from "./home/home";

const productData = {
  tiago: {
    overview: {
      carColorVariation: generateTiagoCarsData,
      designSlidesData: tiagodesignSlidesData,
      safetyTabFeature: tiagosafetyTabFeature,
      // safetySliderFeature: tiagodesignSlidesData,
      safetySliderFeature: tiagosafetySliderFeature,
      safetyHero: tiagosafetyHero,
      TechnologySliderFeature: tiagoTechnologySliderFeature,
      comfortSliderFeature: tiagocomfortSliderFeature,
      designVideoSection: tiagodesignVideoSection,
      performanceSliderFeature: tiagoperformanceSliderFeature,
      testDriveCard: tiagotestDriveCard,
      compareCard: tiagoCompare,
      findDealer: tiagoFindDealer,
      dayNight: tiagoCityOutdoorData,
      citiesData: tiagoCitiesData,
    },
    specs: {
      heroBanner: tiagoSpecsHeroBanner,
      compareCard: tiagoCompare,
      testDriveCard: tiagotestDriveCard,
    },
    price: {
      heroBanner: tiagoPriceHeroBanner,
      knowMoreImg: tiago_knowmore,
      priceFilerForm: tiagopriceFilerForm,
      compareCard: tiagoCompare,
      testDrive2: tiagoTestDrive2,
    },
    compare: { findDealer: tiagoFindDealer },
    brochure: {
      file: tiagoBrochure,
    },
  },
  punch: {
    overview: {
      carColorVariation: generatePunchCarsData,
      designSlidesData: punchdesignSlidesData,
      safetyTabFeature: punchsafetyTabFeature,
      safetySliderFeature: punchsafetySliderFeature,
      safetyHero: punchsafetyHero,
      performanceHeroSlider: punchperformanceHeroSlider,
      TechnologySliderFeature: punchTechnologySliderFeature,
      comfortSliderFeature: punchcomfortSliderFeature,
      designVideoSection: punchdesignVideoSection,
      performanceSliderFeature: punchperformanceSliderFeature,
      testDriveCard: punchtestDriveCard,
      compareCard: punchCompare,
      findDealer: punchFindDealer,
      dayNight: loadPunchCityOutdoor,
      degreeVideo: punch90Video,
      citiesData: punchCitiesData,
    },
    specs: {
      heroBanner: punchSpecsHeroBanner,
      compareCard: punchCompare,
      findDealer: punchFindDealer,
      testDriveCard: punchtestDriveCard,
    },
    price: {
      heroBanner: punchPriceHeroBanner,
      knowMoreImg: punch_knowmore,
      priceFilerForm: punchpriceFilerForm,
      compareCard: punchCompare,
      testDrive2: punchTestDrive2,
    },
    compare: { findDealer: punchFindDealer },
    brochure: {
      file: punchBrochure,
    },
  },
  nexon: {
    overview: {
      carColorVariation: generateNexonCarsData,
      designSlidesData: nexondesignSlidesData,
      safetyTabFeature: nexonsafetyTabFeature,
      safetySliderFeature: nexonsafetySliderFeature,
      safetyHero: nexonsafetyHero,
      TechnologySliderFeature: nexonTechnologySliderFeature,
      comfortSliderFeature: nexoncomfortSliderFeature,
      designVideoSection: nexondesignVideoSection,
      designVideoSection2: nexondesignVideoSection2,
      performanceSliderFeature: nexonperformanceSliderFeature,
      testDriveCard: nexontestDriveCard,
      compareCard: nexonCompare,
      findDealer: nexonFindDealer,
      dayNight: loadNexonCityOutdoor,
      citiesData: nexonCitiesData,
    },
    specs: {
      heroBanner: nexonSpecsHeroBanner,
      findDealer: nexonFindDealer,
      compareCard: nexonCompare,
    },
    price: {
      heroBanner: nexonPriceHeroBanner,
      knowMoreImg: nexon_knowmore,
      priceFilerForm: nexonpriceFilerForm,
      compareCard: nexonCompare,
      testDrive2: nexonTestDrive2,
    },
    compare: { findDealer: nexonFindDealer },
    brochure: {
      file: tiagoBrochure,
    },
  },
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
      // evPerformanceStatsOverview: nexonEvPerformanceStatsOverview,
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
      heroBanner: tiagoevPriceHeroBanner,
      // knowMoreImg: "",
      // priceFilerForm: "",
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
    imageUrl: punchColorVariation.carColors,
    // price: "₹6.50 Lakh",
  },
  tiago: {
    title: "TIAGO",
    imageUrl: tiagoColorVariation.carColors,
    // price: "₹6.50 Lakh",
  },
  nexon: {
    title: "NEXON",
    imageUrl: nexonColorVariation.carColors,
    // price: "₹6.50 Lakh",
  },
  punchEv: {
    title: "PUNCH",
    imageUrl: punchEvColorVariation.carColors,
    // price: "₹6.50 Lakh",
  },
  tiagoEv: {
    title: "TIAGO",
    imageUrl: TiagoevColorVariation.carColors,
    // price: "₹6.50 Lakh",
  },
  nexonEv: {
    title: "NEXON",
    imageUrl: nexonEvColorVariation.carColors,
    // price: "₹6.50 Lakh",
  },
};

export default productData;
