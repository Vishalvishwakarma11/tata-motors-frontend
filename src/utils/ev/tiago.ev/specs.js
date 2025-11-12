import tiago from "../../../assets/images/overview-tiago-ev/1440x500_Tiago.ev.avif";
import tiago_mobile from "../../../assets/images/overview-tiago-ev/1440x500_Tiago_mobile_ev.avif";
import find_a_dealership_banner from "../../../assets/images/overview-tiago-ev/find-a-dealership-banner-1228-490.jpeg";
import book_a_test_drive from "../../../assets/images/overview-tiago-ev/book-a-test-drive-614-400.avif";

export const tiagoevSpecsHeroBanner = {
  title: "Specifications",
  subtitle: "Taigo.ev",
  imageMobile: tiago_mobile,
  imageDesktop: tiago,
};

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
