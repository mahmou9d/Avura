import { useEffect, useState } from "react";
import { GiPerfumeBottle } from "react-icons/gi";

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {visible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 left-8 z-50 w-14 h-14 bg-gradient-to-br from-[#d4af37] to-[#8b6914] hover:from-[#b8941f] hover:to-[#d4af37] rounded-full shadow-lg hover:shadow-2xl -all -300 flex items-center justify-center group"
          dir="ltr"
        >
          <div>
            <GiPerfumeBottle className="text-[#1a0f0a] text-2xl group-hover:scale-110 -transform" />
          </div>
        </button>
      )}
    </>
  );
};

export default ScrollToTop;
