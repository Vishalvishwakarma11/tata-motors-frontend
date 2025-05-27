import { useRef, useEffect, useState } from "react";
import { sections } from "./termsConditionData";

const TermsAndCondition = () => {
  const sectionRefs = useRef({});
  const containerRef = useRef(null);
  const sidebarRef = useRef(null);
  const listItemRefs = useRef({});
  const [activeSection, setActiveSection] = useState(sections[0].id);

  const scrollToSection = (id) => {
    const ref = sectionRefs.current[id];
    if (ref) {
      ref.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(id);
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const currentId = entry.target.id;
            setActiveSection(currentId);

            const activeItem = listItemRefs.current[currentId];
            if (activeItem && sidebarRef.current) {
              const sidebar = sidebarRef.current;

              if (window.innerWidth < 768) {
                activeItem.scrollIntoView({
                  behavior: "smooth",
                  inline: "center",
                  block: "nearest",
                });
              } else {
                const itemTop = activeItem.offsetTop;
                const itemBottom = itemTop + activeItem.offsetHeight;
                const sidebarTop = sidebar.scrollTop;
                const sidebarBottom = sidebarTop + sidebar.clientHeight;

                if (itemTop < sidebarTop) {
                  sidebar.scrollTo({ top: itemTop - 20, behavior: "smooth" });
                } else if (itemBottom > sidebarBottom) {
                  sidebar.scrollTo({
                    top: itemBottom - sidebar.clientHeight + 20,
                    behavior: "smooth",
                  });
                }
              }
            }
          }
        });
      },
      {
        root: containerRef.current,

        rootMargin: "-30% 0px -10% 0px",
        threshold: 0,
      }
    );

    Object.values(sectionRefs.current).forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => {
      Object.values(sectionRefs.current).forEach((section) => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  return (
    <div className="flex flex-col items-center md:flex-row h-screen w-full overflow-hidden xl:px-10 lg:gap-24 md:gap-16">
      <div className="w-full md:w-1/4 ">
        <div className="md:h-auto md:items-center md:sticky justify-start md:justify-center">
          <div
            ref={sidebarRef}
            className="sidebar-scroll flex md:sticky md:top-[120px] overflow-x-auto md:overflow-y-auto whitespace-nowrap md:whitespace-normal md:max-h-[60vh] w-full hide-scrollbar-mobile"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            <ul
              className="flex md:block w-full md:w-auto space-x-4 md:space-x-0 md:space-y-2 px-4 text-sm md:text-base snap-x snap-mandatory"
              style={{ scrollSnapType: "x mandatory" }}
            >
              {sections.map((section) => (
                <li
                  key={section.id}
                  ref={(el) => (listItemRefs.current[section.id] = el)}
                  onClick={() => scrollToSection(section.id)}
                  className={`cursor-pointer px-2 md:px-6 py-2 md:py-2 transition relative md:whitespace-normal snap-start
                        ${
                          activeSection == section.id
                            ? "font-semibold text-[#1a1a1a] md:border-l-4 border-blue-600"
                            : "text-[#7a8084]"
                        }`}
                >
                  {section.title}
                  {activeSection == section.id && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 md:hidden" />
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div
        ref={containerRef}
        className="w-full md:w-3/4 p-4 md:p-6 overflow-y-auto h-full space-y-12 no-scrollbar"
      >
        {sections.map((section) => (
          <div
            key={section.id}
            ref={(el) => (sectionRefs.current[section.id] = el)}
            id={section.id}
            className="scroll-mt-20"
          >
            <p className="text-lg leading-10 md:text-[40px] font-semibold mb-4 text-[#383737]">
              {section.title}
            </p>
            <div className="space-y-4 text-sm md:text-lg font-light text-[#383737]">
              {section.content.map((block, idx) => {
                switch (block.type) {
                  case "paragraph":
                    return <p key={idx}>{block.text}</p>;
                  case "bullets":
                    return (
                      <ul key={idx} className="list-disc pl-5">
                        {block.items.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    );
                  case "ordered":
                    return (
                      <ol key={idx} className="list-decimal pl-5">
                        {block.items.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ol>
                    );
                  case "link":
                    return (
                      <a
                        key={idx}
                        href={block.text}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 underline break-all"
                      >
                        {block.text}
                      </a>
                    );
                  default:
                    return null;
                }
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TermsAndCondition;
