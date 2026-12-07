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

function SkillCard ({title, icon} : SkillItem) {
  return (
              <div>
                <i className={icon}></i>
                <span>{title}</span>
              </div>
  )
}


export default function Skills () {
    return (
              <section className="skills" id="skills">
        <div className="max-width">
          <h2 className="title">My skills</h2>
          <div className="skills-content">

            <div className="column" id="tecno">
              <div className="text">Frontend & Web</div>
              {skillsWeb.map(({title, icon}) => {
                return (
                  <SkillCard title={title} icon={icon} key={title}/>
                )
              })}
            </div>

            <div className="column">
              <div className="text">Business Apps & Automation</div>
              {skillsBusiness.map(({title, icon}) => {
                return (
                  <SkillCard title={title} icon={icon} key={title}/>
                )
              })}
            </div>

            <div className="column">

              <div className="text">Languages:</div>

              <div>
                <div>
                  <i className="fas fa-globe-europe"></i>
                  <span className="lang">English:</span> <span>Bilingual (C2)</span>
                </div>

                <div>
                  <i className="fas fa-globe-americas"></i>
                  <span className="lang">Spanish:</span> <span>Native</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    )
}