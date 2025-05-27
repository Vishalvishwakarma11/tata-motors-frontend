import React from "react";
import { Link } from "react-router-dom";

const SiteMapData = [
  {
    title: "Global",
    links: [
      { name: "Home", url: "/" },
      { name: "Dealer locator", url: "/dealer-locator" },
      { name: "Test Drive", url: "/test-drive" },
    ],
  },
  {
    title: "Our Models",
    links: [
      {
        name: "Tiago.ev",
        url: "/tiago.ev",
        sublinks: [
          { name: "Overview", url: "/tiago.ev/overview" },
          { name: "Specification", url: "/tiago.ev/specs" },
          { name: "Compare", url: "/tiago.ev/compare" },
          { name: "Price", url: "/tiago.ev/price" },
        ],
      },
      {
        name: "Punch.ev",
        url: "/punch.ev",
        sublinks: [
          { name: "Overview", url: "/punch.ev/overview" },
          { name: "Specification", url: "/punch.ev/specs" },
          { name: "Compare", url: "/punch.ev/compare" },
          { name: "Price", url: "/punch.ev/price" },
        ],
      },
      {
        name: "Nexon.ev",
        url: "/nexon.ev",
        sublinks: [
          { name: "Overview", url: "/nexon.ev/overview" },
          { name: "Specification", url: "/nexon.ev/specs" },
          { name: "Compare", url: "/nexon.ev/compare" },
          { name: "Price", url: "/nexon.ev/price" },
        ],
      },
    ],
  },
  {
    title: "Services",
    links: [{ name: "Book a Service", url: "/Service" }],
  },
  {
    title: "Quick Links",
    links: [
      { name: "Contact Us", url: "/contact" },
      { name: "Privacy Policy", url: "/privacy-policy" },
      { name: "Terms & Condition", url: "/terms-conditions" },
    ],
  },
];

const Sitemap = () => {
  return (
    <div className="max-w-[1270px]  mx-auto p-10">
      <div className=" px-4  text-[#383737]">
        <div className="font-semibold text-[32px] leading-8 sm:text-[40px] sm:leading-10 md:text-[52px] md:leading-[57.2px] lg:text-[88px] lg:leading-[88px]">
          Sitemap
        </div>
      </div>

      {SiteMapData.map((section, index) => (
        <React.Fragment key={index}>
          <div className="w-full">
            <div className="tml-comp sitemap-comp pt-6 px-4">
              <div className="font-medium text-[#383737] text-[22px] leading-[24px] lg:text-[30px] lg:leading-[30px]">
                {section.title}
              </div>
              <div className="pt-2 lg:pt-0">
                <div className="flex flex-wrap">
                  {section.links.map((link, linkIndex) => (
                    <div
                      key={linkIndex}
                      className={`w-1/2 md:w-1/4 xl:w-1/6 py-4 lg:py-10 ${
                        link.sublinks || index === SiteMapData.length - 1
                          ? "border-none"
                          : "border-b border-[#eaeaec]"
                      }`}
                    >
                      <Link
                        to={link.url}
                        target="_parent"
                        className={`block text-base lg:text-lg leading-5 text-[#383737] tracking-normal no-underline ${
                          link.sublinks && "pb-4 md:pb-6 font-bold"
                        }`}
                        role="button"
                      >
                        {link.name}
                      </Link>
                      {link.sublinks && (
                        <div className="pt-2">
                          {link.sublinks.map((sublink, sublinkIndex) => (
                            <div key={sublinkIndex} className="pb-6">
                              <Link
                                to={sublink.url}
                                target="_parent"
                                className="text-base lg:text-lg font-light leading-5 text-[#383737] tracking-normal no-underline"
                                role="button"
                              >
                                {sublink.name}
                              </Link>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {index < SiteMapData.length - 1 && (
            <div className="divider w-full">
              <div className="divider-comp px-4">
                <div className="divider-line bg-[#212529] h-px" />
              </div>
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default Sitemap;
