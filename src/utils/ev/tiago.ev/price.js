import find_a_dealership_banner from "../../../assets/images/overview-tiago-ev/find-a-dealership-banner-1228-490.jpeg";
import book_a_test_drive from "../../../assets/images/overview-tiago-ev/book-a-test-drive-614-400.avif";
import tiago_ev__desktop_banner from "../../../assets/images/overview-tiago-ev/tiago-ev-price-desktop-banner.avif";
import tiago_ev_mobile_banner from "../../../assets/images/overview-tiago-ev/tiago-ev-price-mobile-banner.avif";

export const tiagoevPriceHeroBanner = {
  title: "Price",
  subtitle: "tiago.ev",
  imageDesktop: tiago_ev__desktop_banner,
  imageMobile: tiago_ev_mobile_banner,
};
// export const nexonEvPriceHeroBanner = {
//   title: "Price",
//   subtitle: "Nexon.ev",
//   imageDesktop: nexon_ev__desktop_banner,
//   imageMobile: nexon_ev_mobile_banner,
// };

export const tiagoevFindDealer = {
  backgroundImage: find_a_dealership_banner,
  title: "Find Dealership",
  description:
    "Find a Tata Motors car dealership nearest to you, using the dealer locator.",
  buttonText: "Find Now",
  buttonLink: "/dealer-locator",
  position: "right",
};

export const tiagoevtestDriveCard = {
  imageSrc: book_a_test_drive,
  title: "Schedule a Test Drive",
  description:
    "We know you will love our cars, which is why you can book a test drive online at the nearest dealership.",
  buttonText: "Schedule Now",
  buttonLink: "/service",
};

export const tiagoevCompare = {
  imageSrc: book_a_test_drive,
  title: "Compare",
  description:
    "Use our compare tool to find the best model for you and your family.",
  buttonText: "Compare",
  buttonLink: "/tiago/compare",
};
