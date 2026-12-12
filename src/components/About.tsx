import Typed from "typed.js";
import { useEffect, useRef } from "react";
import Container from "./Container";
import SectionTitle from "./SectionTitle";

export default function About() {
  const typedRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const typed2 = new Typed(typedRef.current, {
      strings: ["a developer."],
      typeSpeed: 200,
      loop: false,
    });

    return () => {
      typed2.destroy();
    };
  }, []);

  return (
    <section className="py-[90px] font-poppins" id="about">
      <Container>
        <SectionTitle title="About me" subtitle="who I am" />
        <div className="flex flex-wrap items-center justify-between">
          <div className="max-[1200px]:w-full max-[1200px]:flex-[100%]">
            {/* [&_span] styles every span inside: the typed text and the blinking cursor Typed.js adds */}
            <div className="text-[25px] font-semibold mb-[10px] max-[500px]:text-[19px] [&_span]:text-[#2878c9]">
              I'm Guido and I'm <span ref={typedRef}></span>
            </div>
            <p className="text-justify">
              I'm a software developer based in Buenos Aires, Argentina (GMT-3). Since 2023 I've been
              building business applications and process automations for global teams at{" "}
              <strong>Boehringer Ingelheim</strong>, working in English every day with stakeholders
              across the US and Europe.
              <br/><br/>
              My main focus now is web development with <strong>React</strong>, <strong>Next.js</strong>{" "}
              and <strong>TypeScript</strong>. My most recent project is{" "}
              <a href="https://sellando.com.ar" target="_blank" rel="noreferrer" className="text-[#2878c9] font-semibold hover:underline">Stampit</a>, a travel
              social network where users collect illustrated stamps for the places they visit,
              starting with Argentina. I built it end to end, from product and design to deployment, using AI-assisted
              development, and it's live in production.
              <br/><br/>
              I hold a degree in <strong>Psychology</strong> from the University of Buenos Aires, which
              shapes how I approach products: I think about the people using them as much as the code
              behind them.
            </p>
          </div>
          <div className="w-1/2 mx-auto pt-[30px] text-center max-[1200px]:w-[90%] max-[500px]:mt-[-25px]">
            <br/>
            <a
              href="./assets/Guido_Calciano_Software_Developer_CV.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-block bg-[#2878c9] text-white text-[17px] font-medium py-[10px] px-[30px] mt-[20px] rounded-[6px] border-2 border-[#2878c9] transition-all duration-300 ease-in-out hover:bg-transparent hover:text-[#2878c9]"
            >
              Download CV
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
