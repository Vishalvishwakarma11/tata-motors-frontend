import callImage from "../../assets/images/call-center/Call Centre-1.png";
import salesImage from "../../assets/images/call-center/Sales.png";
import serviceImage from "../../assets/images/call-center/Service.png";
import DesignImg2 from "../../assets/images/events/safari-red-dark-2-1920x1067-new.webp";
import DesignImg4 from "../../assets/images/events/curvv-5-1920x1067-new.webp";


import ModelSelection from "../CarModels/ModelSelection";
import SalesForm from "../Sales/SalesForms";
import ServiceForms from "../ServiceForm/ServiceForms";


const sharedSupportContent = {
    title: "Contact us",
    subtitle:
        "If you can’t find the answer you’re looking for above then get in touch with our support team directly either online or by phone.",
    subtitletwo: "Simply select a topic below"
};


export const registerSales = {
    ...sharedSupportContent,
    items: [
        {
            id: "sales",
            label: "Sales",
            image: salesImage,
            component: ModelSelection,
        },
    ],
};


export const registerService = {
    ...sharedSupportContent,
    items: [
        {
            id: "service",
            label: "Service",
            image: serviceImage,
            component: ServiceForms,
        },
    ],
};


export const registerInterest = {
    title: "Register your interest",
    subtitle: "",
    items: [
        {
            id: "interest",
            label: "Click here",
            image: callImage,
            component: SalesForm,
        },
    ],
};

export const combinedSalesAndService = {
    title: sharedSupportContent.title,
    subtitle: sharedSupportContent.subtitle,
    items: [
        ...registerSales.items,
        ...registerService.items,
    ],
};

export const designsDesktopImg = [

    {
        image: DesignImg2,
        description: "New Nexon.ev Concept",
    },

    {
        image: DesignImg4,
        description: "Tata Punch.ev Concept",
    },
];


export const designsMobileImg = [

    {
        image: DesignImg2,
        description: "New Nexon.ev Concept    ",
    },

    {
        image: DesignImg4,
        description: "Tata Punch.ev Concept",
    },
];

