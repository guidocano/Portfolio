import { useEffect, useState } from "react";
import Container from "./Container";

type NavLink = {
  href: string;
  label: string;
};

const navLinks: NavLink[] = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About me" },
  { href: "#services", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [isSticky, setIsSticky] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      className={`fixed w-full z-[999] font-ubuntu transition-all duration-300 ease-in-out
      ${isSticky ? "py-[8px] bg-[#2878c9]" : "py-[30px]"}`}
    >
      <Container className="flex items-center justify-between">
        <div>
          <a href="#" className="text-white text-[25px] font-semibold">
            <span className={`transition-all duration-300 ease-in-out ${isSticky ? "text-white" : "text-[#2878c9]"}`}>
              guidodev
            </span>
            .com.ar
          </a>
        </div>
        <ul
          className={`max-[1200px]:fixed max-[1200px]:top-0 max-[1200px]:h-screen max-[1200px]:w-full max-[1200px]:bg-[#111] max-[1200px]:text-center max-[1200px]:pt-[80px] max-[1200px]:transition-all duration-300 ease-in-out
          ${isMenuOpen ? "max-[1200px]:left-0" : "max-[1200px]:-left-full"}`}
        >
          {navLinks.map(({ href, label }) => (
            <li key={href} className="inline-block max-[1200px]:block">
              <a
                href={href}
                onClick={() => setIsMenuOpen(false)}
                className={`block text-white text-[18px] font-medium ml-[25px] transition-colors duration-300 ease-in-out
                max-[1200px]:inline-block max-[1200px]:my-[20px] max-[1200px]:ml-0 max-[1200px]:text-[25px]
                ${isSticky ? "hover:text-white hover:[text-shadow:2px_2px_5px_#014386]" : "hover:text-[#2878c9]"}`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div
          className="hidden text-white text-[23px] cursor-pointer max-[1200px]:block max-[1200px]:z-[999]"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <i className={`fas ${isMenuOpen ? "fa-times" : "fa-bars"}`}></i>
        </div>
      </Container>
    </nav>
  );
}
