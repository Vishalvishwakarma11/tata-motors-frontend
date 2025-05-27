import { useState, useEffect } from "react";
import { FaWhatsapp, FaArrowUp } from "react-icons/fa";

const FloatingButtons = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  const handleScroll = () => {
    setShowScrollTop(window.scrollY > 600);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-6 right-6 flex flex-col items-end space-y-3 z-50">
      <a
        href="https://wa.me/yourNumberHere"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-full shadow-lg transition"
      >
        <FaWhatsapp size={24} />
      </a>

      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="border-[#383737] border bg-white text-white p-3 shadow-lg transition"
        >
          <FaArrowUp className="text-black" size={20} />
        </button>
      )}
    </div>
  );
};

export default FloatingButtons;
