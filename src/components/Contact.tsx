import "./../App.css";

type ContactItem = {
    icon: string;
    title: string;
    subtitle: string;
    link: string;
    target?: "_blank"
}

const contactItems: ContactItem[] = [
  {
    icon: "fas fa-envelope",
    title: "guidocalciano@gmail.com",
    subtitle: "Email",
    link: "mailto:guidocalciano@gmail.com",
  },
  {
    icon: "fab fa-github",
    title: "/guidocano",
    subtitle: "GitHub",
    link: "https://github.com/guidocano",
    target: "_blank",
  },
  {
    icon: "fab fa-linkedin",
    title: "/gcalciano",
    subtitle: "LinkedIn",
    link: "https://www.linkedin.com/in/gcalciano/",
    target: "_blank",
  },
];

function ContactCard({ icon, title, subtitle, link, target } : ContactItem) {
  const rel = target ? "noreferrer" : undefined;
  return (
    <div className="flex h-[55px] items-center">
      <a target={target} rel={rel} href={link}>
        <i className={`${icon} text-[#2878c9] text-[30px]`} />
      </a>
      <div className="ml-[30px] mt-[20px]">
        <a
          className="font-medium"
          target={target}
          rel={rel}
          href={link}
        >
          {title}
        </a>
        <div className="text-[#555]">{subtitle}</div>
      </div>
    </div>
  );
}


export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="max-width">
        <h2 className="title">Contact info</h2>
        <div className="contact-content">
          <div className="column left">
            <div className="my-[10px]">
              
              <div className="flex h-[55px] items-center">
                <i className="fas fa-map-marker-alt text-[#2878c9] text-[30px]"></i>
                <div className="ml-[30px] mt-[20px]">
                  <div className="font-medium">Buenos Aires, Argentina</div>
                  <div className="text-[#555]">GMT-3</div>
                </div>
              </div>

              {contactItems.map(({ icon, title, subtitle, link, target }) => {
                return (
                  <ContactCard
                    icon={icon}
                    title={title}
                    subtitle={subtitle}
                    link={link}
                    target={target}
                    key={title}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
