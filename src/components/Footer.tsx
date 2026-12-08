import './../App.css'

export default function Footer() {
    return (
      <footer className="bg-white px-[23px] py-[15px] text-center text-[#413f3f]">
        <span>
          <span className="text-[#2878c9]">guidodev</span>
          <span>.com.ar</span> | <a target="_blank" rel="noreferrer" href="https://www.linkedin.com/in/gcalciano/" className="text-[#2878c9] hover:underline">Guido Calciano</a> |{" "}
          <span className="far fa-copyright"></span> {new Date().getFullYear()}
          <span className="max-[500px]:hidden"> All rights reserved</span>.
        </span>
      </footer>
    )
}