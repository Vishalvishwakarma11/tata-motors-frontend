import punch_m_banner from "../../../assets/images/products-banner/punch_m_banner.avif";
import punch_banner from "../../../assets/images/products-banner/punch_banner.avif";
import DealerShip_Img from "../../../assets/images/overview-punch/dealership-banner-new.avif";

export const punchPriceHeroBanner = {
  title: "Price",
  subtitle: "Punch",
  imageMobile: punch_m_banner,
  imageDesktop: punch_banner,
};

// add variant price accordion

export const punchpriceFilerForm = {
  fuelType: {
    fieldName: ["Petrol", "CNG"],
    fieldType: "radio",
  },
  transmissionType: {
    fieldName: ["5 Speed MT", "5 Speed AMT"],
    fieldType: "radio",
  },
  edition: {
    fieldName: ["Standard", "CAMO"],
    fieldType: "checkbox",
  },
  priceRange: {
    start: "6",
    end: "11",
  },
};

export const filerData = [
  {
    heading: "",
    featurePoints: ["asdfsa", "Sadf", "dsfsd"],
  },
  {
    heading: "",
    featurePoints: ["asdfsa", "Sadf", "dsfsd"],
  },
  {
    heading: "",
    featurePoints: ["asdfsa", "Sadf", "dsfsd"],
  },
];

export const financeSupportCard = {
  imageUrl: "url",
};
export const compareCard = {
  imageUrl: "url",
};

export const punchTestDrive2 = {
  backgroundImage: DealerShip_Img,
  title: "Schedule a Test Drive",
  description:
    "We know you will love our cars, which is why you can book a test drive online at the nearest dealership.",
  buttonText: "Schedule Now",
  buttonLink: "/service",
};
