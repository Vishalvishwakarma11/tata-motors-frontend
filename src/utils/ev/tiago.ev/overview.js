import tiago_headlamps_desgin from "../../../assets/images/overview-tiago-ev/design/tiago_headlamps_desgin.avif";
import tiago_dual_tone_roof_design from "../../../assets/images/overview-tiago-ev/design/tiago_dual_tone_roof_design.avif";
import tiago_hyperstylewheels_design from "../../../assets/images/overview-tiago-ev/design/tiago_hyperstylewheels_design.avif";
import tiago_drls_desgin from "../../../assets/images/overview-tiago-ev/design/tiago_drls_desgin.avif";
import tiago_shark_fin_antenna_design from "../../../assets/images/overview-tiago-ev/design/tiago_shark_fin_antenna_design.avif";
import Body_coloured_door_handles from "../../../assets/images/overview-tiago-ev/design/Body_coloured_door handles.avif";
import tiago_premium_dual_tone_upholstery_design from "../../../assets/images/overview-tiago-ev/design/tiago_premium_dual_tone_upholstery_design.avif";
import tiago_smart_digital_steering_wheel_design from "../../../assets/images/overview-tiago-ev/design/tiago_smart_digital_steering_wheel_design.avif";
import advanced_digital_instument from "../../../assets/images/overview-tiago-ev/design/tiago_smart_digital_steering_wheel_design.avif";
import { TiagoevColorVariation } from "../../home/home";
import performance from "../../../assets/images/overview-tiago-ev/design/performance-7.avif";
import product_page from "../../../assets/images/overview-tiago-ev/design/product-page-0-60-614-400.avif";
import Drive_mode from "../../../assets/images/overview-tiago-ev/design/Drive-mode.avif";
import performance_7 from "../../../assets/images/overview-tiago-ev/performance/performance-7.jpeg";
import CCS2Charger from "../../../assets/images/overview-tiago-ev/performance/CCS2Charger.jpeg";
import battery from "../../../assets/images/overview-tiago-ev/performance/battery.avif";
import a_portable_charger from "../../../assets/images/overview-tiago-ev/performance/15a-portable-charger.jpeg";
import dc_fast_charger from "../../../assets/images/overview-tiago-ev/performance/dc-fast-charger.jpeg";
import tiago_ev_infotainment from "../../../assets/images/overview-tiago-ev/technology/tiago-ev-infotainment.jpeg";
import speaker from "../../../assets/images/overview-tiago-ev/technology/4-speaker-1.jpeg";
import apple_carplay from "../../../assets/images/overview-tiago-ev/technology/apple-carplay.jpeg";
import cruise_control from "../../../assets/images/overview-tiago-ev/technology/cruise-control-13.jpeg";
import charger_in_front from "../../../assets/images/overview-tiago-ev/technology/charger-in-front-45w.jpeg";
import push_entry_push_start from "../../../assets/images/overview-tiago-ev/comfort/push-entry-push-start.jpeg";
import cruise_control_comfort from "../../../assets/images/overview-tiago-ev/comfort/cruise-control-13.jpeg";
import fully_automatic_temperature_control from "../../../assets/images/overview-tiago-ev/comfort/fully-automatic-temperature-control-2.jpeg";
import rain_sensing_wiper from "../../../assets/images/overview-tiago-ev/comfort/rain-sensing-wiper-3.avif";
import led_headlamp from "../../../assets/images/overview-tiago-ev/comfort/led-headlamp.jpeg";
import electrically_adjustable from "../../../assets/images/overview-tiago-ev/comfort/electrically-adjustable-orvm.avif";
import height_adjustable_seat from "../../../assets/images/overview-tiago-ev/comfort/height-adjustable-seat.avif";
import cooled_glove_box from "../../../assets/images/overview-tiago-ev/comfort/cooled-glove-box-1.jpeg";
import electric_tailgat_release from "../../../assets/images/overview-tiago-ev/comfort/electric-tailgat-release.jpeg";
import follow_me_home_headlamps from "../../../assets/images/overview-tiago-ev/comfort/follow-me-home-headlamps.avif";
import bootspace from "../../../assets/images/overview-tiago-ev/comfort/bootspace.jpeg";
import multi_drive_modes from "../../../assets/images/overview-tiago-ev/safety/multi-drive-modes-1.jpeg";
import airbag from "../../../assets/images/overview-tiago-ev/safety/airbag.jpeg";
import abs from "../../../assets/images/overview-tiago-ev/safety/abs.jpeg";
import hill_ascend_control from "../../../assets/images/overview-tiago-ev/safety/hill-ascend-control.jpeg";
import camera_with_guidelines from "../../../assets/images/overview-tiago-ev/safety/camera-with-guidelines.avif";
import electric_tailgat_release_safety from "../../../assets/images/overview-tiago-ev/safety/electric-tailgat-release.jpeg";
import rear_seats_3_point from "../../../assets/images/overview-tiago-ev/safety/rear-seats-3-point.jpeg";
import i_tpms from "../../../assets/images/overview-tiago-ev/safety/i-tpms.jpeg";
import product_safety from "../../../assets/images/overview-tiago-ev/safety/product-safety.jpeg";
// import find_a_dealership_banner from "../../../assets/images/overview-tiago-ev/find-a-dealership-banner-1228-490.jpeg";
import Tiago_ev_614x400 from "../../../assets/images/overview-tiago-ev/compare.avif";
import Tiago_ev_testdrive from "../../../assets/images/overview-tiago-ev/Tiago.ev_614x400.avif";
import Taigo_ev_dealer from "../../../assets/images/overview-tiago-ev/614x245-Taigo.ev.avif";

async function loadView360Images() {
  const colors = {
    Daytonagrey: { path: "daytonagrey", count: 36 },
    Pristinewhite: { path: "pristinewhite", count: 36 },
    Arizonablue: { path: "arizonablue", count: 36 },
    Chilllime: { path: "chillime", count: 36 },
    Supernovacopper: { path: "supernovacopper", count: 36 },
    Tealblue: { path: "tealblue", count: 36 },
  };

  const view360Images = {};

  for (const [color, { path, count, skip = [] }] of Object.entries(colors)) {
    const capitalizedColor = color.charAt(0).toLowerCase() + color.slice(1);
    const images = await Promise.all(
      Array.from({ length: count }, async (_, index) => {
        if (skip.includes(index)) {
          return null;
        }

        try {
          const module = await import(
            `../../../assets/images/view360/tiagoev/${path}/${capitalizedColor}-${index}.avif`
          );
          return module.default;
        } catch (error) {
          return null;
        }
      })
    );
    view360Images[color] = images.filter((img) => img !== null);
  }

  return view360Images;
}

export async function generateTiagoevCarsData() {
  const view360Images = await loadView360Images();

  const colorNameMap = {
    "#606062": "Daytonagrey",
    "#EDEDED": "Pristinewhite",
    "#35515F": "Tealblue",
    "#773931": "Supernovacopper",
    "#D6DB80": "Chilllime",
    "#2B3358": "Arizonablue",
  };
  const carColors = TiagoevColorVariation.carColors.map(
    ({ imageUrl, color }) => ({
      color,
      imageUrl,
      view360Images: view360Images[colorNameMap[color]] || [],
    })
  );
  return {
    heading: TiagoevColorVariation.heading,
    subHeading: TiagoevColorVariation.subHeading,
    description: TiagoevColorVariation.description,
    carColors,
    featureImg: TiagoevColorVariation.featureImg,
    brochure: TiagoevColorVariation.brochure,
  };
}

export const tiagoevDesignSliderFeature = {
  topTitle: "Design",
  heading: "Rolling easy, catching eyes",

  content: [
    [
      {
        title: "LED headlamps",
        description:
          "Bright, long beams that do the job—Tiago.ev’s LED headlights keeps it stylish and functional.",
        imageUrl: tiago_headlamps_desgin,
      },
      {
        title: "Dual Tone Roof",
        description:
          "A contrasting roof that perfectly complements the sleek, effortless look.",
        imageUrl: tiago_dual_tone_roof_design,
      },
      {
        title: "R14 Hyperstyle Wheels",
        description:
          "Roll in style with wheels that give your Tiago.ev that effortlessly cool and refined look.",
        imageUrl: tiago_hyperstylewheels_design,
      },
      {
        title: "Daytime Running Lamps (DRLs)",
        description:
          "Lit DRLs keep it cool, adding that perfect touch of effortless style.w",
        imageUrl: tiago_drls_desgin,
      },
      {
        title: "Shark Fin Antenna",
        description: "Sleek looks and solid connectivity.",
        imageUrl: tiago_shark_fin_antenna_design,
      },
      {
        title: "Body-Coloured Door Handles with Piano Black Insert",
        description: "Make the best impression.",
        imageUrl: Body_coloured_door_handles,
      },
    ],
    [
      {
        title: "Premium dual tone upholstery",
        description:
          "So comfy, the fabric makes you want to stay in the car all day.",
        imageUrl: tiago_premium_dual_tone_upholstery_design,
      },
      {
        title: "Smart Digital Steering Wheel",
        description:
          "A smooth ergonomic vibe with controls that just click—everything is right where you need it.",
        imageUrl: tiago_smart_digital_steering_wheel_design,
      },
      {
        title: "Advanced Digital Instrument Cluster",
        description:
          "For laid-back driving, enjoy smart support with the fully-equipped Digital Instrument Cluster.",
        imageUrl: advanced_digital_instument,
      },
    ],
  ],
};

async function loadCityOutdoorImages() {
  const CityImages = await Promise.all(
    Array.from({ length: 80 }, async (_, index) => {
      try {
        const module = await import(
          `../../../assets/images/day-night/tiago-ev/City/city-${index}.jpeg`
        );
        return module.default;
      } catch (error) {
        return null;
      }
    })
  ).then((images) => images.filter((img) => img !== null));

  const OutdoorImages = await Promise.all(
    Array.from({ length: 78 }, async (_, index) => {
      try {
        const module = await import(
          `../../../assets/images/day-night/tiago-ev/Outdoor/outdoor-${index}.jpeg`
        );
        return module.default;
      } catch (error) {
        return null;
      }
    })
  ).then((images) => images.filter((img) => img !== null));

  return { imageCity: CityImages, imageOutdoor: OutdoorImages };
}

export const loadtiagoEvView360 = loadView360Images;
export const loadtiagoEvCityOutdoor = loadCityOutdoorImages;
export const tiagoevPerformanceHero = {
  topTitle: "Performance",
  heading: "Powered by electricity, fueled by pure chill.",
  subHeading: "",
  imageUrl: performance_7,
};

export const tiagoevPerformanceHero1 = {
  topTitle: "Performance",
  heading: "Powered by electricity, fueled by pure chill.",
};

export const tiagoevPerformanceTabFeature1 = {
  heading: "Effortless vibes, exciting drives",
  subHeading: "Smoothly powerful – and chill!",
  content: [
    {
      title: "Higher Range - 293#km",
      description: "Take your EV further.",
      imageUrl: performance,
    },
    {
      title: "Fully Automatic Drive",
      description: "No gears, no fuss. Just pure driving fun.",
      imageUrl: performance,
    },
    {
      title: "0 to 60 km/h in 5.7^ seconds",
      description: "Ready, set, go—acceleration that/’s always on point.",
      imageUrl: product_page,
    },
    {
      title: "Sport mode",
      description: "Turn up the speed, just like that.",
      imageUrl: Drive_mode,
    },
  ],
};

export const tiagoevperformanceSliderFeature = {
  topTitle: "",
  heading: "Battery Pack Selection",

  content: [
    [
      {
        title: "Tiago.ev MR",
        description:
          "Battery Pack (kWh) - 19.2, Range (km) - 223#, Accelaration (0-60 kmph) - 6.2^ secs, Power (kW) - 45, Torque (Nm) - 110",
        imageUrl: performance_7,
      },
      {
        title: "Tiago.ev LR",
        description:
          "Battery Pack (kWh) - 24, Range (km) - 293#, Accelaration (0-60 kmph) - 5.7^ secs, Power (kW) - 55,Torque (Nm) - 114",
        imageUrl: performance_7,
      },
    ],
  ],
};

export const tiagoevperformanceSliderFeature1 = {
  content: [
    [
      {
        title: "7.2 kW AC Fast Home Wall Box Charger",
        description:
          "Battery Pack (kWh) - 19.2, Range (km) - 223#, Accelaration (0-60 kmph) - 6.2^ secs, Power (kW) - 45, Torque (Nm) - 110SOC 10%-100% in 2.6 hrs▲ (Medium Range) or 3.6 hrs▲ (Long Range).",
        imageUrl: CCS2Charger,
      },
      {
        title: "3.3 kW AC Home Wall Box Charger",
        description:
          "SOC 10%-100% in 6.9 hrs▲ (Medium Range) or 8.7 hrs▲ (Long Range).",
        imageUrl: battery,
      },
      {
        title: "DC Fast Charger",
        description: "SOC 10% - 80% in 58▲ mins for both, Medium & Long Range",
        imageUrl: dc_fast_charger,
      },
      {
        title: "15A Portable Charging Cable",
        description:
          "SOC 10%-100% in 6.9 hrs▲ (Medium Range) or 8.7 hrs▲ (Long Range).",
        imageUrl: a_portable_charger,
      },
    ],
  ],
};

export const tiagoevtechnologyHero = {
  topTitle: "Technology",
  heading: "Evolve from boring drives to happening vibes",
};

export const tiagoevtechnologyHero1 = {
  heading: "26.03 cm Floating Touchscreen Infotainment System",
  subHeading:
    "Set the vibe with the infotainment system, bringing immersive sound that makes every drive an experience.",
  imageUrl: tiago_ev_infotainment,
};

export const tiagoevtechnologySliderFeature1 = {
  content: [
    [
      {
        title: "4 Speakers",
        description: "Make every drive a concert with the 4 speaker system.",
        imageUrl: speaker,
      },
      {
        title: "Wireless Android Auto™ & Apple CarPlay™",
        description:
          "Stay connected, hands-free — groove to music, make calls, and get directions, effortlessly.",
        imageUrl: apple_carplay,
      },
      {
        title: "Steering Mounted Audio Controls",
        description:
          "Relax! Everything’s within reach with the steering wheel controls.",
        imageUrl: cruise_control,
      },
      {
        title: "USB C type Charger in front (45W)",
        description:
          "When your devices are charged, your vibe stays easygoing.",
        imageUrl: charger_in_front,
      },
    ],
  ],
};

// export const tiagoevcomfortHero = {
//   topTitle: "Comfort",
//   heading: "Travel in style, feel at home",
// };

export const tiagoevcomfortSliderFeature = {
  topTitle: "Comfort",
  heading: "Travel in style, feel at home",

  content: [
    [
      {
        title: "Push Entry Push Start (PEPS)",
        description: "The best of drives, begin effortlessly.",
        imageUrl: push_entry_push_start,
      },
      {
        title: "Cruise Control",
        description:
          "Cruise through long drives effortlessly—just one button to set the pace.",
        imageUrl: cruise_control_comfort,
      },
      {
        title: "Fully Automatic Temperature Control",
        description:
          "Stay cool with automatic temperature control, plus a new Pollen filter for fresh air.",
        imageUrl: fully_automatic_temperature_control,
      },
      {
        title: "Rain Sensing Wipers",
        description:
          "Enhanced visibility and safety, even when the weather’s acting up.",
        imageUrl: rain_sensing_wiper,
      },
      {
        title: "Automatic Headlamps",
        description: "Perfect road lighting that kicks in automatically.",
        imageUrl: led_headlamp,
      },
      {
        title: "Electrically Adjustable ORVM",
        description:
          "Tight parking spots? Relax. Tiago.ev’s electric ORVM has got you covered.",
        imageUrl: electrically_adjustable,
      },
      {
        title: "6 Way Adjustable Driver Seat",
        description: "Drive comfortably and set your perfect driving position ",
        imageUrl: height_adjustable_seat,
      },
    ],
    [
      {
        title: "Cooled Glove Box",
        description:
          "Enjoy cool beverages on the go with Tiago.ev's cooled glove box.",
        imageUrl: cooled_glove_box,
      },
      {
        title: "Electric Tailgate Release",
        description: "Release tailgate effortlessly with one button.",
        imageUrl: electric_tailgat_release,
      },
      {
        title: "Follow Me Home Lights",
        description: "Lights will guide you home.",
        imageUrl: follow_me_home_headlamps,
      },
      {
        title: "Boot Space",
        description:
          "Bring along everything you need because you have 240 litres of boot space.",
        imageUrl: bootspace,
      },
    ],
  ],
};

export const tiagoevsafetyHero1 = {
  topTitle: "Safety",
  heading: "Safety is always top of mind, never a second thought",
  imageUrl: product_safety,
};

export const tiagoevsafetyTabFeature = {
  heading: "Cruise safe, stay cool",
  subHeading: "Safety is always top of mind, never a second thought.",
  content: [
    {
      title: "IP67 Rated Battery Pack and Motor",
      description: "Relax, this ride’s got you covered.",
      imageUrl: multi_drive_modes,
    },
    {
      title: "Dual Front Airbags",
      description:
        "Drive worry free in the Tiago.ev, knowing dual front airbags have your safety covered.",
      imageUrl: airbag,
    },
    {
      title: "Electronic Stability Program (ESP)",
      description:
        "Stay confidently in control with Electronic Stability Control, ensuring seamless handling on every turn.",
      imageUrl: abs,
    },
    {
      title: "Hill Hold Control",
      description:
        "Chill on hills with a feature that stops your car from rolling back while you get ready to move.",
      imageUrl: hill_ascend_control,
    },
    {
      title: "HD Rear View Camera with guidelines",
      description:
        "Parking is now a breeze with the digital HD reverse camera, audible signal, and dynamic guideways.",
      imageUrl: camera_with_guidelines,
    },
    {
      title: "Rear Wiper with Washer & Defogger",
      description:
        "Rain or shine, enjoy carefree drives with a rear wiper and washer.",
      imageUrl: electric_tailgat_release_safety,
    },
    {
      title: "ISOFIX",
      description: "Your kids' safety, your peace of mind.",
      imageUrl: rear_seats_3_point,
    },
    {
      title: "i-TPMS",
      description:
        "No pressure—just drive easy with the Tyre Pressure Monitoring System that keeps you informed.",
      imageUrl: i_tpms,
    },
  ],
};

export const tiagoevFindDealer = {
  backgroundImage: Taigo_ev_dealer,
  title: "Find Dealership",
  description:
    "Find a Tata Motors car dealership nearest to you, using the dealer locator.",
  buttonText: "Find Now",
  buttonLink: "/dealer-locator",
  position: "right",
};

export const tiagoevtestDriveCard = {
  imageSrc: Tiago_ev_testdrive,
  title: "Schedule a Test Drive",
  description:
    "We know you will love our cars, which is why you can book a test drive online at the nearest dealership.",
  buttonText: "Book a test drive",
  buttonLink: "/test-drive",
};

export const tiagoevCompare = {
  imageSrc: Tiago_ev_614x400,
  title: "Compare",
  description:
    "Use our compare tool to find the best model for you and your family.",
  buttonText: "Compare",
  buttonLink: "/tiago.ev/compare",
};
