import Container from "./Container";
import SectionTitle from "./SectionTitle";

type SkillItem = {
  title: string;
  icon: string;
}

const skillsWeb : SkillItem[] = [
  {
    title: "React.js / Next.js",
    icon: "fa-brands fa-react"
  }, 
  {
    title: "JavaScript / TypeScript",
    icon: "fab fa-js-square"
  },
  {
    title: "Node.js",
    icon: "fa-brands fa-node-js"
  },
  {
    title: "SQL / Supabase",
    icon: "fas fa-database"
  },
  {
    title: "Git",
    icon: "fa-brands fa-git-alt"
  },
  {
    title: "HTML5 / CSS3",
    icon: "fa-brands fa-html5"
  },
  {
    title: "AI-assisted development",
    icon: "fa-brands fa-claude"
  }
];

const skillsBusiness : SkillItem[] = [
  {
    title: "Power Apps",
    icon: "fa-brands fa-windows"
  },
  {
    title: "Power Automate",
    icon: "fa-brands fa-windows"
  },
  {
    title: "Copilot Studio",
    icon: "fa-brands fa-windows"
  },
  {
    title: "SharePoint",
    icon: "fa-brands fa-windows"
  }
];

const skillsLanguage : SkillItem[] = [
  {
    title: "English: Bilingual (C2)",
    icon: "fas fa-globe-europe"
  },
  {
    title: "Spanish: Native",
    icon: "fas fa-globe-americas"
  }
];

function SkillColumn({ heading, items }: { heading:string, items:SkillItem[] }) {
  return (
      <div className="w-1/3 max-[1200px]:w-full max-[1200px]:mb-[35px]">
        <div className="text-[20px] font-semibold mb-[10px]">{heading}</div>
        {items.map(({title, icon}) => {
          return (
            <SkillCard title={title} icon={icon} key={title}/>
          )
        })}
      </div>
  )
}

function SkillCard ({title, icon} : SkillItem) {
  return (
              <div>
                <i className={`${icon} text-[30px] p-[2px] pr-[10px] text-[#2878c9] align-sub`}></i>
                <span className="font-medium text-[18px]">{title}</span>
              </div>
  )
}


export default function Skills () {
    return (
      <section className="py-[90px] font-poppins" id="skills">
        <Container>
          <SectionTitle title="My skills" subtitle="what I know" />
          <div className="flex flex-wrap items-baseline justify-between">

            <SkillColumn heading='Frontend & Web' items={skillsWeb} />
            <SkillColumn heading='Business Apps & Automation' items={skillsBusiness} />
            <SkillColumn heading='Languages' items={skillsLanguage} />

          </div>
        </Container>
      </section>
    )
}