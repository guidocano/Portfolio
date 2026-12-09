import './../App.css'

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
              <section className="skills" id="skills">
        <div className="max-width">
          <h2 className="title">My skills</h2>
          <div className="skills-content flex flex-wrap items-baseline justify-between">

            <div className="w-1/3 max-[1200px]:w-full max-[1200px]:mb-[35px]">
              <div className="text-[20px] font-semibold mb-[10px]">Frontend & Web</div>
              {skillsWeb.map(({title, icon}) => {
                return (
                  <SkillCard title={title} icon={icon} key={title}/>
                )
              })}
            </div>

            <div className="w-1/3 max-[1200px]:w-full max-[1200px]:mb-[35px]">
              <div className="text-[20px] font-semibold mb-[10px]">Business Apps & Automation</div>
              {skillsBusiness.map(({title, icon}) => {
                return (
                  <SkillCard title={title} icon={icon} key={title}/>
                )
              })}
            </div>

            <div className="w-1/3 max-[1200px]:w-full max-[1200px]:mb-[35px]">
              <div className="text-[20px] font-semibold mb-[10px]">Languages</div>
              {skillsLanguage.map(({title, icon}) => {
                return (
                  <SkillCard title={title} icon={icon} key={title}/>
                )
              })}
            </div>

          </div>
        </div>
      </section>
    )
}