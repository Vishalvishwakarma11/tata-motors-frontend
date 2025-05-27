import { Copy, Facebook } from "lucide-react";
import React, { useState } from "react";
import { RiTwitterXFill } from "react-icons/ri";

const ArticleHeadline = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("https://example.com/article-link");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const article = {
    category: "Event",
    title: "Bharat Mobility Global Expo 2024",
    subtitle: "Greenest, Smartest, and Feature-loaded",
    description: [
      "Tata Motors, India’s leading automobile and mobility company, is exhibiting an impressive array of present and future-ready vehicles and solutions designed to revolutionize personal mobility, people mobility, and cargo transport at the Bharat Mobility Global Expo 2024 being held from 1-3 February 2024 at the Bharat Mandapam, New Delhi.",
      "The Expo, a first-of-its-kind global mobility show in India, will have Tata Motors combine its inherent passion for ‘made in India’ and fundamental strength in engineering with expertise in human-centric design and new-age innovation to showcase the future of mobility.",
    ],
    date: "February 1-3, 2024",
    link: "https://example.com/event-link",
    socialLinks: [
      {
        platform: "Facebook",
        url: "https://www.facebook.com/people/Tata-Motors-Cars-Mauritius/61573373694595/?mibextid=wwXIfr&rdid=edQFJug4j21pGFl8&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F18BBDGJjHU%2F%3Fmibextid%3DwwXIfr",
        icon: <Facebook size={10} className="w-5 h-5" />,
      },
      {
        platform: "Twitter",
        url: "http://www.twitter.com/share?url={0}",
        icon: <RiTwitterXFill size={10} className="w-5 h-5" />,
      },
    ],
  };

  return (
    <div className="pt-6 pb-6 p-10">
      {article.category && (
        <span className="text-sm md:text-base font-normal text-[#646464]">
          {article.category}
        </span>
      )}

      {article.title && (
        <p className="text-[#383737] mt-2 mb-4 text-xl md:text-2xl font-semibold leading-snug">
          {article.title}
        </p>
      )}

      {article.category == "Event" && article.subtitle && (
        <p className="text-lg md:text-xl font-medium text-[#383737] mb-4">
          {article.subtitle}
        </p>
      )}

      <div className="text-[#383737]  mb-4 space-y-2">
        {article.description &&
          article.description.map((para, index) => (
            <p key={index} className="text-sm md:text-base leading-relaxed">
              {para}
            </p>
          ))}
      </div>

      {article.category == "Event" && article.date && (
        <span className="text-[#7a8084] text-xs md:text-sm font-light">
          {article.date}
        </span>
      )}

      <div className="mt-6 pt-6 border-t border-[#eaeaec]">
        <div className="flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0 items-center md:items-start">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <span
              className="cursor-pointer text-[#307fe2] text-sm md:text-base flex items-center gap-1"
              onClick={handleCopy}
            >
              <Copy strokeWidth="1.2px" size={16} className="w-5 h-5" />
              <span>{copied ? "Copied!" : "Copy Link"}</span>
            </span>
          </div>

          <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
            {article.socialLinks &&
              article.socialLinks.map((link, index) => (
                <a
                  key={index}
                  className="flex items-center gap-1 text-[#307fe2] text-sm md:text-base"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={link.url}
                >
                  {link.icon}
                  <span>{link.platform}</span>
                </a>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleHeadline;
