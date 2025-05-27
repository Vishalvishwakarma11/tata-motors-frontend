import BrandStoryBanner from "../../assets/images/brand-story/banner/brand-story-banner.webp";
import BrandStoryMobile from "../../assets/images/brand-story/banner/mobile/brand-story-banner.webp";
import BrandStoryTab from "../../assets/images/brand-story/banner/tab/brand-story-banner.webp";
import CustomerBanner from "../../assets/images/brand-story/customer/brand-story-customer-new.webp";
import CustomerMobile from "../../assets/images/brand-story/customer/tab/brand-story-customer-new.webp";
import CustomerTab from "../../assets/images/brand-story/customer/tab/brand-story-customer-new.webp";

import DesignImg1 from "../../assets/images/overview-nexon-ev/find-dealership-1.avif"
import DesignImg2 from "../../assets/images/brand-story/design/06.webp";
import DesignImg3 from "../../assets/images/brand-story/design/05.webp";
import DesignImg4 from "../../assets/images/brand-story/design/01.webp";
import DesignImg5 from "../../assets/images/brand-story/design/04.webp";

import feature1 from "../../assets/images/overview-nexon-ev/find-dealership-1.avif";
import feature2 from "../../assets/images/brand-story/performance/performance-tile-second.webp";
import feature3 from "../../assets/images/brand-story/performance/performance-tile-third.webp";
import safety1 from "../../assets/images/brand-story/safety/safety-tile-first.webp";
import safety2 from "../../assets/images/brand-story/safety/safety-tile-second.webp";
import safety3 from "../../assets/images/brand-story/safety/safety-tile-third.webp";



export const ourStory = {
    subtitle: "Brand Story",
    title: "NEW FOREVER",
    imageMobile: BrandStoryMobile,
    imageTablet: BrandStoryTab,
    imageDesktop: BrandStoryBanner,

};

export const newsEvents = {
    imageMobile: BrandStoryMobile,
    imageTablet: BrandStoryTab,
    imageDesktop: BrandStoryBanner,

};

export const customerImg = {
    title: "Customer",
    imageMobile: CustomerMobile,
    imageTablet: CustomerTab,
    imageDesktop: CustomerBanner,

};

export const featurePerformance = {
    title: "Performance",
    description:
        "Our performance determines your performance. Which is why we break milestones and set new benchmarks. We keep going till we optimize every car. That is how we keep your experience with Tata Motors New Forever.",
    tiles: [
        {
            type: "text-image",
            textSide: "left",
            title: "Performance",
            description:
                "Our performance determines your performance. Which is why we break milestones and set new benchmarks. We keep going till we optimize every car. That is how we keep your experience with Tata Motors New Forever.",
            image: feature1,
            alt: "Car 1",
        },
        {
            type: "image-row",
            images: [
                {
                    src: feature2,
                    alt: "Car 2",
                },
                {
                    src: feature3,
                    alt: "Car 3",
                },
            ],
        },
    ],
};

export const featureSafety = {
    title: "Safety",

    tiles: [
        {
            type: "text-image",
            textSide: "left",
            title: "Safety",
            description:
                "Safety is fundamental to the ethos of Tata Motors. Our quest is to invent and innovate newer ways that elevate your safety. We believe your peace of mind is the best comfort our cars can provide. This is why we adapt every day to make sure our safety measures are New Forever.",
            image: safety1,
            alt: "Car 1",
        },
        {
            type: "image-row",
            images: [
                {
                    src: safety2,
                    alt: "Car 2",
                },
                {
                    src: safety3,
                    alt: "Car 3",
                },
            ],
        },
    ],
};


export const designsDesktopImg = [
    {
        image: DesignImg1,
        title: "Design",
    },
    {
        image: DesignImg2,
        title: "Design",
    },
    {
        image: DesignImg3,
        title: "Design",
    },
    {
        image: DesignImg4,
        title: "Design",
    },
    {
        image: DesignImg5,
        title: "Design",
    },
];


export const designsMobileImg = [
    {
        image: DesignImg1,
        title: "Design",
    },
    {
        image: DesignImg2,
        title: "Design",
    },
    {
        image: DesignImg3,
        title: "Design",
    },
    {
        image: DesignImg4,
        title: "Design",
    },
    {
        image: DesignImg5,
        title: "Design",
    },
];


export const description = `At Tata Motors, it’s not about a new car it’s about a new experience. We constantly strive for happy drives and beautiful journeys. We bring innovation to categories and new life to old icons. We evolve every day, taking pride in our style and prioritizing your safety. We assure you a drive that stays New Forever. Welcome to Tata Motors.`;



export const descriptionDesign = `Our designing is not limited to new cars. We pride in perfecting our existing designs. We go the extra mile in reimagining existing ideas to ensure that our designs never go out of style and your drive remains New Forever. `;