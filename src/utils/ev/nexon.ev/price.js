import nexon_ev__desktop_banner from "../../../assets/images/overview-nexon-ev/nexon-ev-price-desktop-banner.avif";
import nexon_ev_mobile_banner from "../../../assets/images/overview-nexon-ev/nexon-ev-price-mobile-banner.avif";
// import nexon_ev_banner from "../../../assets/images/overview-nexon-ev/1440x500_nexon.ev.avif";
import test_drive_img_2 from "../../../assets/images/overview-nexon-ev/test-drive-price-banner-nexon-ev.avif";

export const nexonEvPriceHeroBanner = {
  title: "Price",
  subtitle: "Nexon.ev",
  imageDesktop: nexon_ev__desktop_banner,
  imageMobile: nexon_ev_mobile_banner,
};

export const nexonEvPriceFilerForm = {
  fuelType: {
    fieldName: ["Petrol/Ethanol", "Diesel"],
    fieldType: "radio",
  },
  transmissionType: {
    fieldName: ["7 Speed DCA", "6 Speed MT"],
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

export const nexonEvTestDrive2 = {
  desktopImage: test_drive_img_2,
  mobileImage: test_drive_img_2,
  title: "Schedule a Test Drive",
  description:
    "We know you will love our cars, which is why you can book a test drive online at the nearest dealership.",
  buttonText: "Schedule Now",
  buttonLink: "/service",
};
