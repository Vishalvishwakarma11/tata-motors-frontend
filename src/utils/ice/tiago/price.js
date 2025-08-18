import tiago_m_banner from "../../../assets/images/products-banner/tiago_m_banner.avif";
import tiago_banner from "../../../assets/images/products-banner/tiago_banner.avif";
import DealerShip_Img from "../../../assets/images/overview-tiago/find-dealership-1-1.webp";

export const tiagoPriceHeroBanner = {
  title: "Price",
  subtitle: "Tiago",
  imageMobile: tiago_m_banner,
  imageDesktop: tiago_banner,
};

// add variant price accordion

export const tiagopriceFilerForm = {
  fuelType: {
    fieldName: ["Petrol", "Bi-fuel CNG"],
    fieldType: "radio",
  },
  transmissionType: {
    fieldName: ["5 Speed MT", "5 Speed AMT"],
    fieldType: "radio",
  },
  edition: {
    fieldName: ["Standard"],
    fieldType: "checkbox",
  },
  priceRange: {
    start: "4",
    end: "9",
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

export const tiagoTestDrive2 = {
  backgroundImage: DealerShip_Img,
  title: "Schedule a Test Drive",
  description:
    "We know you will love our cars, which is why you can book a test drive online at the nearest dealership.",
  buttonText: "Schedule Now",
  buttonLink: "/service",
};
