import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  ChevronUp,
} from "lucide-react";
import { useEffect, useState } from "react";
import { IoCloseSharp } from "react-icons/io5";
import { RxHamburgerMenu } from "react-icons/rx";
import { Link, useLocation, useNavigate } from "react-router-dom";
import nexonev from "../../assets/images/nav-imgs/nexon-ev.webp";
import nexon from "../../assets/images/nav-imgs/nexon-nav.webp";
import punchev from "../../assets/images/nav-imgs/punch-ev.webp";
import punch from "../../assets/images/nav-imgs/punch-nav.webp";
import tiagoev from "../../assets/images/nav-imgs/tiago-ev.png";
import tiago from "../../assets/images/nav-imgs/tiago-nav.png";
import tataLogo from "../../assets/images/tata_white_logo.webp";
import productData from "../../utils/productData";

const isLaunched = true;

export const carData = [
  { name: "Tiago.ev", image: tiagoev, link: "/tiago.ev", isLaunched },
  { name: "Punch.ev", image: punchev, link: "/punch.ev", isLaunched },
  { name: "Nexon.ev", image: nexonev, link: "/nexon.ev", isLaunched },
  { name: "Tiago", image: tiago, link: "/tiago" },
  { name: "Punch", image: punch, link: "/punch" },
  { name: "Nexon", image: nexon, link: "/nexon" },
];

const sidebarLinks = [
  {
    name: "Models",
    submenu: carData.map((car) => ({
      name: car.name,
      link: `${car.link}/overview`,
      image: car.image,
    })),
  },
  { name: "Book a Test Drive", link: "/test-drive" },
  { name: "Book a Service", link: "/service" },
  { name: "Dealer Locator", link: "/dealer-locator" },
  { name: "Sitemap", link: "/sitemap" },
  {
    name: "About Us",
    submenu: [
      { name: "Our Story", link: "/brand-story" },
      { name: "News and Events", link: "/news-events" },
    ],
  },
];

const getProductLinks = (productName) => [
  { name: "Overview", link: `/${productName}/overview` },
  { name: "Specs", link: `/${productName}/specs` },
  { name: "Price", link: `/${productName}/price` },
  { name: "Compare", link: `/${productName}/compare` },
  { name: "Brochure", link: `/${productName}/brochure`, isDownload: true },
];

const Navbar = () => {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAboutUsOpen, setIsAboutUsOpen] = useState(false);
  const [isProductDropdownOpen, setIsProductDropdownOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  const productName = location.pathname.split("/")[1]?.toLowerCase();
  const isProductPage = carData.some(
    (car) => productName == car.name.toLowerCase()
  );

  const productLinks = getProductLinks(productName);
  const activeProductLink =
    productLinks.find((link) => location.pathname == link.link) ||
    (isProductPage ? productLinks[0] : null);

  const handleCarNavigation = (car) => {
    if (!car.isLaunched) {
      return;
    }
    navigate(`${car.link}/overview`);
    setIsSidebarOpen(false);
    setActiveSubmenu(null);
  };

  useEffect(() => {
    if (
      isProductPage &&
      !productLinks.some((link) => location.pathname == link.link)
    ) {
      navigate(`/${productName}/overview`);
    }
  }, [isProductPage, location.pathname, navigate, productName]);

  useEffect(() => {
    const handleScroll = () => setScrollPosition(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleDownload = () => {
    const formattedProductName = productName.replace(/\.(.)/, (_, char) =>
      char.toUpperCase()
    );

    const brochureFile = productData[formattedProductName]?.brochure?.file;

    if (brochureFile) {
      const link = document.createElement("a");
      link.href = brochureFile;
      const displayName = formattedProductName
        .replace(/^./, (c) => c.toUpperCase())
        .replace(/Ev$/, ".ev");
      // .replace(/Ice$/, ".ice");
      link.download = `${displayName}_Brochure.pdf`;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }

    setIsProductDropdownOpen(false);
    setIsSidebarOpen(false);
  };

  const handleSubmenuClick = (submenuName) => {
    setActiveSubmenu(submenuName);
  };

  const handleBackClick = () => {
    setActiveSubmenu(false);
  };

  return (
    <div>
      <nav
        className={`flex justify-between items-center min-h-[82px] p-4 md:px-[25px] z-[999] fixed top-0 right-0 left-0 transition-colors duration-300 ${
          location.pathname != "/" || (scrollPosition > 50 && !activeSubmenu)
            ? "bg-white lg:shadow-xl"
            : "bg-transparent"
        }`}
      >
        {!activeSubmenu ? (
          <>
            <Link
              to="/"
              onClick={(e) => {
                setIsSidebarOpen(false);
                if (location.pathname === "/") {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
            >
              <img
                src={tataLogo}
                alt="tata-motors-logo"
                className={`${
                  location.pathname != "/" ||
                  scrollPosition > 50 ||
                  isSidebarOpen
                    ? "invert"
                    : ""
                }`}
              />
            </Link>

            {isProductPage && (
              <ul className="hidden md:flex gap-8">
                {productLinks.map((item, index) => (
                  <li
                    key={index}
                    className="text-[#7a8084] font-medium md:text-[20px] text-[14px]"
                  >
                    {item.isDownload ? (
                      <button
                        onClick={handleDownload}
                        className={`${
                          location.pathname == item.link
                            ? "text-black border-b-2 border-black"
                            : "text-[#7a8084] hover:text-black"
                        }`}
                      >
                        {item.name}
                      </button>
                    ) : (
                      <Link
                        onClick={() => setIsSidebarOpen(false)}
                        to={item.link}
                        className={`${
                          location.pathname == item.link
                            ? "text-black border-b-2 border-black"
                            : "text-[#7a8084] hover:text-black"
                        }`}
                      >
                        {item.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            )}

            {isProductPage && activeProductLink && !isSidebarOpen && (
              <div className="flex md:hidden relative items-center">
                <button
                  onClick={() =>
                    setIsProductDropdownOpen(!isProductDropdownOpen)
                  }
                  className={`font-medium text-[14px] flex justify-center items-center ${
                    location.pathname == activeProductLink.link
                      ? "text-black"
                      : "text-[#7a8084]"
                  }`}
                >
                  {activeProductLink.name}
                  <span className="ml-1">
                    {isProductDropdownOpen ? <ChevronUp /> : <ChevronDown />}
                  </span>
                </button>
                {isProductDropdownOpen && (
                  <div className="fixed top-[82px] left-0 right-0 bg-white shadow-md z-50 md:hidden">
                    <div className="flex flex-col items-center p-4">
                      {productLinks.map((item, index) =>
                        item.isDownload ? (
                          <button
                            key={index}
                            onClick={handleDownload}
                            className={`block py-3 px-4 w-full text-center text-[16px] font-medium ${
                              location.pathname == item.link
                                ? "text-black"
                                : "text-[#7a8084] hover:text-black"
                            }`}
                          >
                            {item.name}
                          </button>
                        ) : (
                          <Link
                            key={index}
                            to={item.link}
                            onClick={() => {
                              setIsProductDropdownOpen(false);
                              setIsSidebarOpen(false);
                            }}
                            className={`block py-3 px-4 w-full text-center text-[16px] font-medium ${
                              location.pathname == item.link
                                ? "text-black"
                                : "text-[#7a8084] hover:text-black"
                            }`}
                          >
                            {item.name}
                          </Link>
                        )
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="flex gap-4 md:gap-8">
              {!isSidebarOpen ? (
                <RxHamburgerMenu
                  color={
                    location.pathname != "/" ||
                    scrollPosition > 100 ||
                    isSidebarOpen
                      ? "#000"
                      : "#fff"
                  }
                  className="cursor-pointer text-[28px] md:text-[40px]"
                  onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                />
              ) : (
                <IoCloseSharp
                  color={
                    location.pathname != "/" ||
                    scrollPosition > 100 ||
                    isSidebarOpen
                      ? "#000"
                      : "#fff"
                  }
                  className="cursor-pointer text-[28px] md:text-[40px]"
                  onClick={() => setIsSidebarOpen(false)}
                />
              )}
            </div>
          </>
        ) : (
          <div className="flex w-full items-center justify-between px-4 mb-6">
            <button
              onClick={handleBackClick}
              className="text-[#383737] font-medium text-[16px] flex items-center"
            >
              <ArrowLeft></ArrowLeft>
            </button>
            <h2 className="text-2xl font-semibold">
              {activeSubmenu === "Models" ? "Our Models" : activeSubmenu}
            </h2>
            <IoCloseSharp
              color="#000"
              className="cursor-pointer text-[28px]"
              onClick={() => {
                setIsSidebarOpen(false), setActiveSubmenu(false);
              }}
            />
          </div>
        )}
      </nav>

      <div
        className={`flex flex-col h-full w-full z-[990] fixed top-0 bottom-0 right-0 left-0 bg-white transform transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="bg-white z-50 w-full py-4 md:pt-[120px] pt-[90px] h-full md:hidden">
          {activeSubmenu ? (
            <div className="h-full overflow-y-auto pb-[40px]">
              {activeSubmenu === "Models" && (
                <div className="px-4">
                  <p className="text-[#383737] mb-6 text-sm text-center font-light">
                    Drive NEW FOREVER. A whole new range of cars from Tata
                    Motors.
                  </p>
                  <div className="grid grid-cols-1 gap-4">
                    {carData.map((car, index) => (
                      <div key={index} className="text-center">
                        <div
                          className={`${
                            !car.isLaunched
                              ? "cursor-not-allowed opacity-70"
                              : "cursor-pointer"
                          }`}
                          onClick={() => handleCarNavigation(car)}
                          role="link"
                          tabIndex={car.isLaunched ? 0 : -1}
                          aria-disabled={!car.isLaunched}
                        >
                          <img
                            src={car.image}
                            alt={car.name}
                            className="w-full h-32 object-contain mb-2"
                          />
                          <h3 className="text-lg font-medium">{car.name}</h3>
                          <p className="text-blue-500 flex items-center justify-center gap-2 text-base">
                            {car.isLaunched ? "Learn More" : "Coming Soon"}{" "}
                            <ArrowRight size={19} />
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSubmenu === "About Us" && (
                <div className="px-4">
                  <ul className="space-y-4">
                    {sidebarLinks
                      .find((item) => item.name === activeSubmenu)
                      ?.submenu.map((subItem, subIndex) => (
                        <li key={subIndex}>
                          <Link
                            to={subItem.link}
                            onClick={() => {
                              setIsSidebarOpen(false);
                              setActiveSubmenu(null);
                            }}
                            className="block text-[#7a8084] hover:text-black py-2 text-[16px] font-medium text-center"
                          >
                            {subItem.name}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <div className="h-full overflow-y-auto pb-[40px] p-3">
              <ul className="space-y-4 px-4">
                {sidebarLinks.map((item, index) => (
                  <li
                    key={index}
                    className="text-[#7a8084] font-medium text-[18px]"
                  >
                    {item.submenu ? (
                      <button
                        onClick={() => handleSubmenuClick(item.name)}
                        className="flex items-center justify-between w-full text-[#7a8084] hover:text-black"
                      >
                        {item.name}
                        <ChevronRight></ChevronRight>
                      </button>
                    ) : (
                      <Link
                        onClick={() => setIsSidebarOpen(false)}
                        to={item.link}
                        className="block text-[#7a8084] hover:text-black"
                      >
                        {item.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="hidden md:flex flex-row h-full w-full">
          <div className="bg-white z-50 md:w-1/5 w-fit py-4 md:pt-[90px] h-full relative">
            <div className="h-full overflow-y-auto pb-[40px]">
              <ul className="space-y-4 lg:pl-10 lg:pt-10">
                {sidebarLinks.map((item, index) => (
                  <li
                    key={index}
                    className="px-4 py-2 text-[#7a8084] font-medium md:text-[20px] text-[14px]"
                    onMouseEnter={() =>
                      item.submenu &&
                      item.name === "About Us" &&
                      setIsAboutUsOpen(true)
                    }
                    onMouseLeave={() =>
                      item.submenu &&
                      item.name === "About Us" &&
                      setIsAboutUsOpen(false)
                    }
                  >
                    <div className="flex items-center justify-between">
                      {item.submenu ? (
                        <span
                          className="text-[#7a8084] hover:text-black cursor-pointer"
                          // onClick={() =>
                          //   item.name !== "About Us" &&
                          //   navigate(item.submenu[0].link) &&
                          //   setIsSidebarOpen(false)
                          // }
                        >
                          {item.name}
                        </span>
                      ) : (
                        <Link
                          onClick={() => setIsSidebarOpen(false)}
                          to={item.link}
                          className="text-[#7a8084] hover:text-black"
                        >
                          {item.name}
                        </Link>
                      )}
                      {item.submenu && item.name === "About Us" && (
                        <svg
                          className={`w-4 h-4 transform transition-transform duration-300 ${
                            isAboutUsOpen ? "rotate-0" : "rotate-90"
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      )}
                    </div>

                    {item.submenu && item.name === "About Us" && (
                      <div
                        className={`pl-4 transition-all min-w-max duration-300 ease-in-out ${
                          isAboutUsOpen ? "block" : "hidden"
                        } absolute bg-white p-4 left-full top-0 w-3/4 h-full space-y-4 pt-[90px] lg:pt-[130px]`}
                      >
                        {item.submenu.map((subItem, subIndex) => (
                          <Link
                            key={subIndex}
                            onClick={() => setIsSidebarOpen(false)}
                            to={subItem.link}
                            className="block text-[#7a8084] hover:text-black py-2"
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex-1 p-4 bg-[#F8F8F8] text-[#383737] md:pt-[90px] lg:pt-[130px] h-full">
            <h2 className="md:text-[40px] text-2xl font-semibold mb-2 text-center">
              Drive your NEW FOREVER
            </h2>
            <p className="text-[#383737] mb-6 md:text-lg text-sm text-center font-light">
              A whole new range of cars from Tata Motors.
            </p>
            <div className="h-full overflow-y-auto pb-[130px]">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {carData.map((car, index) => (
                  <div key={index} className="text-center">
                    <div
                      className={`${
                        !car.isLaunched
                          ? "cursor-not-allowed opacity-70"
                          : "cursor-pointer"
                      }`}
                      onClick={() => handleCarNavigation(car)}
                      role="link"
                      tabIndex={car.isLaunched ? 0 : -1}
                      aria-disabled={!car.isLaunched}
                    >
                      <img
                        src={car.image}
                        alt={car.name}
                        className="w-full h-32 object-contain mb-2"
                      />
                      <h3 className="text-lg font-medium">{car.name}</h3>
                      <p className="text-blue-500 flex items-center justify-center gap-2 text-base">
                        {car.isLaunched ? "Learn More" : "Coming Soon"}{" "}
                        <ArrowRight size={19} />
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
