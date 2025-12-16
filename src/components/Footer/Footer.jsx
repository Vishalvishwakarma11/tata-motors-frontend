import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import { ArrowRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import tataLogo from "../../assets/images/tata-new-logo.webp";

const Footer = () => {
  const location = useLocation();
  const handleHomeClick = (e) => {
    if (location.pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const navigation = [
    { label: "Tiago", link: "/tiago" },
    { label: "Punch", link: "/punch" },
    { label: "Nexon", link: "/nexon" },
  ];

  const navigationEv = [
    { label: "Tiago.ev", link: "/tiago.ev" },
    { label: "Punch.ev", link: "/punch.ev" },
    { label: "Nexon.ev", link: "/nexon.ev" },
  ];

  const helpLinks = [
    { label: "Book a Service", link: "/service" },
    { label: "Dealer Locator", link: "/dealer-locator" },
  ];

  const quickLinks = [
    { label: "Contact Us", link: "/contact" },
    { label: "Privacy Policy", link: "/privacy-policy" },
    { label: "Terms & Condition", link: "/terms-conditions" },
  ];

  const socialLinks = [
    {
      label: "Facebook",
      link: "https://www.facebook.com/people/Tata-Motors-Cars-Mauritius/61573373694595/?mibextid=wwXIfr&rdid=edQFJug4j21pGFl8&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F18BBDGJjHU%2F%3Fmibextid%3DwwXIfr",
      icon: <FaFacebook className="h-6 w-6" />,
    },
    {
      label: "Instagram",
      link: "https://www.instagram.com/tatamotorscars_mauritius/?igsh=OG51aHQwMmFvM2No#",
      icon: <FaInstagram className="h-6 w-6" />,
    },
    {
      label: "Youtube",
      link: "https://www.youtube.com/channel/UCGk_EOyEtbl-XdbVHRPwnfQ",
      icon: <FaYoutube className="h-6 w-6" />,
    },
  ];

  return (
    <footer className="bg-[#212529] text-white py-8">
      <div className="max-w-[1270px] mx-auto px-4 flex flex-col md:flex-row justify-between items-start">
        {/*  <div className=" mb-6 md:mb-0">
          <div className="font-bold mb-4 mt-1 text-xl">
            <img src={tataLogo} alt="tata-motors-logo" className="invert" />
          </div>
          <nav className="flex flex-col gap-3">
            <Link
              to="/"
              onClick={handleHomeClick}
              className="hover:text-gray-300 flex items-center gap-1"
            >
              TATA <ArrowRight size={17} />
            </Link>
          </nav>
        </div>*/}
        []
        {/* <div className="mb-6 md:mb-0">
          <div className="font-bold mb-4 text-xl">Tata Cars</div>
          <div className="font-semibold mb-2 text-xl"> ICE </div>
          <nav className="flex flex-col gap-3">
            {navigation.map((item) => (
              <Link
                key={item.label}
                to={item.link}
                className="hover:text-gray-300 flex items-center gap-2"
              >
                {item.label} <ArrowRight size={17} />
              </Link>
            ))}
          </nav>
        </div> */}
        <div className="mb-6 md:mb-0">
          <div className="font-bold mb-4 text-xl">Tata Cars</div>
          {/* <div className="font-semibold mt-10 mb-2 text-xl"> EV </div> */}
          <nav className="flex flex-col gap-3">
            {navigationEv.map((item) => (
              <Link
                key={item.label}
                to={item.link}
                className="hover:text-gray-300 flex items-center gap-2"
              >
                {item.label} <ArrowRight size={17} />
              </Link>
            ))}
          </nav>
        </div>
        <div className="  mb-6 md:mb-0">
          <div className="font-bold mb-4 text-xl">Help</div>
          <nav className="flex flex-col gap-3">
            {helpLinks.map((item) => (
              <Link
                key={item.label}
                to={item.link}
                className="hover:text-gray-300 flex items-center md:justify-center gap-2"
              >
                {item.label} <ArrowRight size={17} />
              </Link>
            ))}
          </nav>
        </div>
        <div className="  mb-6 md:mb-0">
          <div className="font-bold mb-4 text-xl">Quick Links</div>
          <nav className="flex flex-col gap-3">
            {quickLinks.map((item) => (
              <Link
                key={item.label}
                to={item.link}
                className="hover:text-gray-300 flex items-center gap-2"
              >
                {item.label} <ArrowRight size={17} />
              </Link>
            ))}
          </nav>
        </div>
        <div className=" ">
          <div className="font-bold mb-4 text-xl">Social</div>
          <div className="">
            {socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.link}
                className="hover:text-gray-300 flex gap-4 mb-4"
                target="_blank"
              >
                {item.icon}
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 pt-4 border-t border-t-gray-500 text-center text-sm">
        Copyright © {new Date().getFullYear()} TATA Motors. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
