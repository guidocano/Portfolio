import { useEffect, useRef } from "react";
import Typed from "typed.js";
import Container from "./Container";

export default function Home() {
  const el1 = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const typed1 = new Typed(el1.current, {
      strings: ["a developer.", "a product maker.", "a problem solver."],
      typeSpeed: 100,
      backSpeed: 60,
      loop: true,
    });

    return () => {
      typed1.destroy();
    };
  }, []);

  return (
    <section
      id="home"
      className="flex h-screen min-h-[500px] py-[90px] text-white font-ubuntu
      bg-[#222] photo-bg bg-no-repeat bg-cover bg-fixed bg-[position:60%_50%] max-[500px]:bg-[position:30%_50%]"
    >
      <Container className="w-full flex my-auto">
        <div>
          <div className="text-[27px]">Hello, my name is</div>
          <div className="text-[75px] font-semibold ml-[-3px] max-[1200px]:text-[70px] max-[690px]:text-[60px] max-[500px]:text-[50px]">
            Guido Calciano
          </div>
          {/* [&_span] styles every span inside: the typed text and the blinking cursor Typed.js adds */}
          <div className="text-[40px] my-[5px] max-[1200px]:text-[35px] max-[690px]:text-[32px] [&_span]:text-[#2878c9] [&_span]:font-medium">
            And I'm <span ref={el1}></span>
          </div>
        </div>
      </Container>
    </section>
  );
}
