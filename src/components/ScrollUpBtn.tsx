import './../App.css'
import { useEffect, useState } from 'react';

export default function ScrollUpBtn() {

  const [showScrollBtn, setShowScrollBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollBtn(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);


    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

    return (
      <button
        className={`fixed right-[30px] z-[9999] h-[45px] w-[42px] text-white text-[20px] cursor-pointer leading-[45px] bg-[#2878c9] rounded-[6px] transition-all duration-300 ease-in-out hover:brightness-90 
        max-[500px]:right-[15px] max-[500px]:h-[38px] max-[500px]:w-[35px] max-[500px]:leading-[38px]
        ${showScrollBtn ? 
        "bottom-[20px] opacity-100 max-[500px]:bottom-[15px]" : 
        "bottom-[10px] opacity-0 pointer-events-none"}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <i className="fas fa-angle-up"></i>
      </button>
    )
}