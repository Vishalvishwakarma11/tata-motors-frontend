
import test_drive_img from "../../../assets/images/overview-nexon/test-drive-2-nexon.avif";
import nexon_m_banner from "../../../assets/images/products-banner/inner-banner-nexon-m.avif";
import nexon_banner from "../../../assets/images/products-banner/inner-banner-nexon.avif";

export const nexonPriceHeroBanner = {
  title: "Price",
  subtitle: "Nexon",
  imageMobile: nexon_m_banner,
  imageDesktop: nexon_banner,
};

export const nexonpriceFilerForm = {
  fuelType: {
    fieldName: ["Petrol", "Diesel", "Bifuel Petrol CNG"],
    fieldType: "radio",
  },
  transmissionType: {
    fieldName: ["5 Speed MT", "6 Speed MT", "6 Speed AMT", "7 Speed DCA,"],
    fieldType: "radio",
  },
  edition: {
    fieldName: ["Standard", "Dark"],
    fieldType: "checkbox",
  },
  priceRange: {
    start: "9",
    end: "20",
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

export const nexonTestDrive2 = {
  backgroundImage: test_drive_img,
  title: "Schedule a Test Drive",
  description:
    "We know you will love our cars, which is why you can book a test drive online at the nearest dealership.",
  buttonText: "Schedule Now",
  buttonLink: "/service",
};
