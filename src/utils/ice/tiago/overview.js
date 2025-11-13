import Front_Grille from "../../../assets/images/overview-tiago/front-grille.avif";
import MFR_Headlights from "../../../assets/images/overview-tiago/Design/LED Headlamps- Tiago.mp4";

import Cluster_New from "../../../assets/images/overview-tiago/cluster-new.avif";
import Cooled_Glovebox from "../../../assets/images/overview-tiago/cooled-glovebox-1.avif";
import Diamond_Cut from "../../../assets/images/overview-tiago/diamond-cut-dual-tone-alloy-wheels.avif";
import Dual_Tone from "../../../assets/images/overview-tiago/dual-tone-roof-1.avif";
import Front_Fog from "../../../assets/images/overview-tiago/front-fog-lamps-with-chrome-rings.avif";
import Ground_Clearance from "../../../assets/images/overview-tiago/ground-clearance-1.avif";
import Melange_Fabrics from "../../../assets/images/overview-tiago/melange-fabric-seats.avif";
import Multiple_Utility from "../../../assets/images/overview-tiago/multiple-utility-spaces.avif";
import Rear_Defogger from "../../../assets/images/overview-tiago/rear-defogger-and-rear-wiper-with-washer.avif";
import Automatic_Headlamps from "../../../assets/images/overview-tiago/Safety/automatic-headlamps-3.avif";
import Esp from "../../../assets/images/overview-tiago/Safety/electronic-stability-program(esp).avif";
import Fortified_Cabin from "../../../assets/images/overview-tiago/Safety/fortified-cabin.avif";
import Hill_Hold from "../../../assets/images/overview-tiago/Safety/hill-hold-control.avif";
import Isofix from "../../../assets/images/overview-tiago/Safety/isofix-3.avif";
import Rain_Sensing from "../../../assets/images/overview-tiago/Design/Rain Sensing Wipers- Tiago.mp4";
import Rear_Wiper from "../../../assets/images/overview-tiago/Safety/rear-defogger-and-rear-wiper-with-washer.avif";
import Reverese_Parking from "../../../assets/images/overview-tiago/Design/HD Reverse Parking Digital Camera- Tiago.mp4";
import Spacious_Cabin from "../../../assets/images/overview-tiago/spacious-cabin.avif";
import Steering_Wheel_3 from "../../../assets/images/overview-tiago/steering-wheel-3.avif";

import Compare from "../../../assets/images/all_cars_banner.avif";
import Test_Drive_Img from "../../../assets/images/overview-tiago/book-a-test-drive-7.avif";
import Auto_Fold from "../../../assets/images/overview-tiago/Comfort/autofold-orvms.avif";
import Boot_Space from "../../../assets/images/overview-tiago/Comfort/boot-space-3.avif";
import Cruise_Control from "../../../assets/images/overview-tiago/Comfort/cruise-control-12.avif";
import Home_Headlamps from "../../../assets/images/overview-tiago/Comfort/follow-me-home-headlamps-2.avif";
import Fully_Automatic from "../../../assets/images/overview-tiago/Comfort/fully-automatic-temperature-control-2.avif";
import Adjustable_Seats from "../../../assets/images/overview-tiago/Comfort/height-adjustable-driver-seats.avif";
import DealerShip_Img from "../../../assets/images/overview-tiago/find-dealership-1-1.webp";
import Advance_Amt from "../../../assets/images/overview-tiago/Performance/advance-amt.avif";
import Powerful_Engine from "../../../assets/images/overview-tiago/Performance/powerful-engine-1.avif";
import Phone_Controls from "../../../assets/images/overview-tiago/Performance/steering-mounted-controls-and-phone-controls.avif";
import Dual_Airbags from "../../../assets/images/overview-tiago/Safety/front-dual-airbags.avif";
import Speakers_4 from "../../../assets/images/overview-tiago/Technology/4-speakers.avif";
import Charging_port from "../../../assets/images/overview-tiago/Technology/a-and-c-charging-ports.avif";
import Infotainment from "../../../assets/images/overview-tiago/Technology/infotainment-11.avif";
import Wireless_Android from "../../../assets/images/overview-tiago/Technology/wireless-android-auto-and-apple-carplay-1.avif";

import { tiagoColorVariation } from "../../home/home";

async function loadView360Images() {
  const colors = {
    ArizonaBlue: { path: "arizona-blue", count: 36 },
    ClassyRed: { path: "classy-red", count: 36 },
    DaytonaGrey: { path: "daytona-grey", count: 36 },
    MysticSeaDT: { path: "mystic-sea-dt", count: 36 },
    PolarWhiteDT: { path: "polar-white", count: 36 },
    TornadoBlue: { path: "tornado-blue", count: 36 },
  };

  const view360Images = {};

  for (const [color, { path, count, skip = [] }] of Object.entries(colors)) {
    const images = await Promise.all(
      Array.from({ length: count }, async (_, index) => {
        if (skip.includes(index)) {
          return null;
        }
        try {
          const module = await import(
            `../../../assets/images/view360/tiago/${path}/${color}-${index}.avif`
          );
          return module.default;
        } catch (error) {
          console.error(`Failed to load ${color}-${index}.avif:`, error);
          return null;
        }
      })
    );
    view360Images[color] = images.filter((img) => img !== null);
  }

  return view360Images;
}

export async function generateTiagoCarsData() {
  const view360Images = await loadView360Images();
  const colorNameMap = {
    "#679195": "MysticSeaDT",
    "#CA7F6A": "ClassyRed",
    "#38393B": "DaytonaGrey",
    "#DCDDDF": "PolarWhiteDT",
    "#1864B3": "TornadoBlue",
    "#103D6E": "ArizonaBlue",
  };
  const carColors = tiagoColorVariation.carColors.map(
    ({ imageUrl, color }) => ({
      color,
      imageUrl,
      view360Images: view360Images[colorNameMap[color]] || [],
    })
  );

  return {
    heading: tiagoColorVariation.heading,
    subHeading: tiagoColorVariation.subHeading,
    description: tiagoColorVariation.description,
    carColors,
    featureImg: tiagoColorVariation.featureImg,
    brochure: tiagoColorVariation.brochure,
  };
}

async function loadCityOutdoorImages() {
  const CityImages = await Promise.all(
    Array.from({ length: 80 }, async (_, index) => {
      try {
        const module = await import(
          `../../../assets/images/day-night/tiago/City/City-${index}.webp`
        );
        return module.default;
      } catch (error) {
        console.error(`Failed to load City-${index}.webp:`, error);
        return null;
      }
    })
  ).then((images) => images.filter((img) => img !== null));

  const OutdoorImages = await Promise.all(
    Array.from({ length: 80 }, async (_, index) => {
      try {
        const module = await import(
          `../../../assets/images/day-night/tiago/Outdoor/Outdoor-${index}.webp`
        );
        return module.default;
      } catch (error) {
        console.error(`Failed to load Outdoor-${index}.webp:`, error);
        return null;
      }
    })
  ).then((images) => images.filter((img) => img !== null));

  return { imageCity: CityImages, imageOutdoor: OutdoorImages };
}

export const carColorVariation = tiagoColorVariation;

export const tiagodesignVideoSection = {
  topTitle: "Design",
  subHeading: "It’s a Chill Car",
  heading: "You and Tiago!",
  videoUrl:
    "https://www.youtube.com/embed/LnKlC_7-wmo?controls=1&autoplay=1&loop=1&mute=1&playlist=LnKlC_7-wmo&rel=0&enablejsapi=1",
};

export const tiagodesignSlidesData = {
  content: [
    [
      {
        title: "LED Headlamps",
        description:
          "LED Headlamps offer crisp, clear lighting for a safer drive, while their modern design enhances the Tiago's bold presence on the road.",
        videoUrl: MFR_Headlights,
      },
    ],
    [
      {
        title: "Front Grille",
        description: "Bold front grille, designed to turn heads.",
        imageUrl: Front_Grille,
      },
      {
        title: "Dual Tone Roof",
        description: "Infuses it with a sportier, more stylish vibe.",
        imageUrl: Dual_Tone,
      },
      {
        title: "Shark Fin Antenna",
        description:
          "Turn up the style with the Shark Fin Antenna, designed for both sharp looks and clear reception.",
        imageUrl: Rear_Defogger,
      },
      {
        title: "LED DRLs",
        description: "The LED DRLs lend a signature look to the Tiago.",
        imageUrl: Front_Fog,
      },
      {
        title: "R15 Dual Tone Alloy Wheels",
        description:
          "Style meets substance with our premium R15 Dual Tone Alloy Wheels.",
        imageUrl: Diamond_Cut,
      },
      {
        title: "Ground Clearance",
        description:
          "Optimized ground clearance for a smoother ride and enhanced protection in urban terrains.",
        imageUrl: Ground_Clearance,
      },
    ],
    [
      {
        title: "Spacious Cabin",
        description:
          "Innovative design for a cabin that's both stylish and spacious.",
        imageUrl: Spacious_Cabin,
      },
      {
        title: "Smart Digital Steering Wheel with Illuminated Logo",
        description:
          "Drive bold with the illuminated 2-spoke flat-bottom steering wheel.",
        imageUrl: Steering_Wheel_3,
      },
      {
        title: "New Advanced Digital Instrument Cluster",
        description:
          "All the info, all the vibes: Tiago’s New Advanced Digital Instrument Cluster.",
        imageUrl: Cluster_New,
      },
      {
        title: "Melange Fabric Seats",
        description:
          "Drive in style, chill in comfort – Melange fabric seats got you covered.",
        imageUrl: Melange_Fabrics,
      },
      {
        title: "Multiple Utility Spaces",
        description:
          "Carry everything, effortlessly with Multiple Utility Spaces.",
        imageUrl: Multiple_Utility,
      },
      {
        title: "Cooled Glovebox",
        description:
          "Stay cool on the go! With Cooled Glovebox, keep your drinks chilled and your vibe even cooler.",
        imageUrl: Cooled_Glovebox,
      },
    ],
  ],
};

export const tiagosafetyHero = {
  topTitle: "Safety",
  heading: "Energy Absorbing Body Structure",
  subHeading:
    "Smartly built, solidly safe: Tiago’s energy-absorbing body in action.",
  imageUrl: Fortified_Cabin,
};
export const tiagosafetyTabFeature = {
  heading: "Absolute Safety",
  subHeading:
    "It's high-strength steel structure absorbs the impact energy and protects the passenger-cabin from deformation during an unfortunate collision.",
  content: [
    {
      title: "Front Dual Airbags",
      description:
        "Stops the occupants from hitting hard surfaces like dashboard during an impact, minimizing injuries.",
      imageUrl: Dual_Airbags,
    },
    {
      title: "Electronic Stability Program (ESP)",
      description:
        "Experience unparalleled stability: Electronic Stability Program (ESP) for a confident drive.",
      imageUrl: Esp,
    },
    {
      title: "ISOFIX",
      description:
        "Safety for your loved ones without compromise: ISOFIX Child seats.",
      imageUrl: Isofix,
    },
  ],
};

export const tiagosafetySliderFeature = {
  content: [
    [
      {
        title: "Rain Sensing Wipers",
        description:
          "Advanced rain-sensing wiper technology for improved visibility and safety.",
        videoUrl: Rain_Sensing,
      },
    ],
    [
      {
        title: "Rear Wiper with Washer & Defogger",
        description:
          "Rainy drives or winter vibes, clear visibility has got you covered.",
        imageUrl: Rear_Wiper,
      },
      {
        title: "Automatic Headlamps",
        description:
          "Automatic Headlamps offer sharper and precise illumination, enabling you to drive better.",
        imageUrl: Automatic_Headlamps,
      },
      {
        title: "Hill Hold Control",
        description:
          "Take the high road: Hill Hold Control has got you covered.",
        imageUrl: Hill_Hold,
      },
    ],
    [
      {
        title: "HD Reverse Parking Digital Camera",
        description: "Reverse with ease for a hassle free parking experience.",
        videoUrl: Reverese_Parking,
      },
    ],
  ],
};

export const tiagoperformanceSliderFeature = {
  topTitle: "Performance",
  heading: "Dynamic Performance",
  subHeading:
    "Your Smile while driving the High Performance Tata Tiago will have onlookers seething with envy.",
  content: [
    [
      {
        title: "Powerful Engine",
        description:
          "The new BS6 PH2 compliant Petrol and Bi-Fuel engines, engineered for a thrilling drive! Experience optimal power and torque that takes your ride to the next level. The 1.2L Revotron Petrol and Bi-Fuel Engine packs a punch with a maximum output of 86 PS, delivering an exhilarating driving experience!",
        imageUrl: Powerful_Engine,
      },
      {
        title: "Advance AMT",
        description:
          "5-Speed AMT Transmission with Shift Assisted Manual Mode for a Smooth, Clutch-Free Drive.",
        imageUrl: Advance_Amt,
      },
    ],
  ],
};
export const tiagoTechnologySliderFeature = {
  topTitle: "Technology",
  heading: "Nex-Gen Technology",
  subHeading:
    "26.03 cm Floating Touchscreen Infotainment with Wireless Android Auto™ and Apple CarPlay™.",
  content: [
    [
      {
        title:
          "26.03 cm Floating Touchscreen Infotainment - Largest in the Segment*",
        description:
          "Redefine your journey with superior sound and connectivity. Experience the segment's largest 26.03 cm floating infotainment system.",
        imageUrl: Infotainment,
      },
      {
        title: "Wireless Android Auto™ and Apple CarPlay™",
        description:
          "Stay connected on the go with Wireless Android Auto™ and Apple CarPlay™.",
        imageUrl: Wireless_Android,
      },
      {
        title: "4 Speakers",
        description: "4 Speakers for Game Changing Audio Experience.",
        imageUrl: Speakers_4,
      },
      {
        title: "A & C Type Charging Ports",
        description:
          "Say goodbye to dead batteries: A & C type charging ports for a worry-free drive.",
        imageUrl: Charging_port,
      },
      {
        title: "Steering Mounted Audio and Phone Controls",
        description:
          "Control multiple features with ease without bothering to reach the center console.",
        imageUrl: Phone_Controls,
      },
    ],
  ],
};

export const tiagocomfortSliderFeature = {
  topTitle: "Customer Delight",
  subHeading: " ",
  heading: "Absolute Convenience",
  content: [
    [
      {
        title: "Fully Automatic Temperature Control",
        description:
          "Great cabin cooling for comfortable drives no matter what the outside temperature.",
        imageUrl: Fully_Automatic,
      },
      {
        title: "Autofold ORVMs",
        description: "Autofold ORVMs for the modern you.",
        imageUrl: Auto_Fold,
      },
      {
        title: "Cruise Control",
        description:
          "Kick back and relax on road trips with the effortless cruise control feature.",
        imageUrl: Cruise_Control,
      },
      {
        title: "Follow Me Home Headlamps",
        description:
          "Light up your path as you head home from your ride with Tiago's Follow me home headlamps.",
        imageUrl: Home_Headlamps,
      },
      {
        title: "Height Adjustable Driver Seats",
        description:
          "Find your perfect fit: Height Adjustable Driver Seats for a driving experience tailored to you.",
        imageUrl: Adjustable_Seats,
      },
      {
        title: "Boot Space 242L",
        description:
          "Wide and clear opening using the innovative 4 bar mechanism. Usable boot space allows you to squeeze in luggage of different sizes and shapes.",
        imageUrl: Boot_Space,
      },
    ],
  ],
};
export const tiagotestDriveCard = {
  imageSrc: Test_Drive_Img,
  title: "Schedule a Test Drive",
  description:
    "We know you will love our cars, which is why you can book a test drive online at the nearest dealership.",
  buttonText: "Schedule Now",
  buttonLink: "/service",
};

export const tiagoCompare = {
  imageSrc: Compare,
  title: "Compare",
  description:
    "Use our compare tool to find the best model for you and your family.",
  buttonText: "Compare",
  buttonLink: "/tiago/compare",
};

export const tiagoFindDealer = {
  backgroundImage: DealerShip_Img,
  title: "Find Dealership",
  description:
    "Find a Tata Motors car dealership nearest to you, using the dealer locator.",
  buttonText: "Find Now",
  buttonLink: "/dealer-locator",
};

export const loadTiagoView360 = loadView360Images;
export const tiagoCityOutdoorData = loadCityOutdoorImages;

export const tiagoCitiesData = {
  price: 499990,
  variants: 3,
  emi: 4099,
  buttonText: "See All Prices",
  buttonLink: "/tiago/price",
};
