import "./../App.css";

type ProjectItem = {
    title: string; 
    description: string;
    link: string;
    icon: string;
    badge?: string
}

const projectItems : ProjectItem[] = [
  {
    title: "Stampit", 
    description: "Travel social network to collect passport stamps of the places you visit. Built with Next.js and Supabase.",
    link: "https://sellando.com.ar",
    icon: "fa-solid fa-plane-departure",
    badge: "Latest"
  }, 
  {
    title: "Movie Tracker",
    description: "React app to search movies, browse upcoming releases and save favorites.",
    link: "https://guidocano.github.io/movies/",
    icon: "fa-solid fa-film"
  },
  {
    title: "Global Search Engine",
    description: "React interface integrating Google, YouTube, and Image REST APIs in a single site.",
    link: "https://guidocano.github.io/google-clone/",
    icon: "fa-solid fa-magnifying-glass"
  },
  {
    title: "Sticky Notes App",
    description: "React productivity tool with full CRUD operations, filtering, and archiving.",
    link: "https://guidocano.github.io/take-note/",
    icon: "take-note fa-solid fa-note-sticky"
  }
];

function ProjectCard ({title, description, link, icon, badge}: ProjectItem) {
  return (
          <div className="card">
            <a
              href={link}
              target="_blank"
              rel="noreferrer"
              className="hyper"
            >
              {badge && <span className="badge">{badge}</span>}
              <div className="box">
                <i className={icon}></i>
                <div className="text">{title}</div>
                <p>
                  {description}
                </p>
              </div>
            </a>
          </div>
  )
};

export default function Projects() {
  return (
    <section className="services" id="services">
      <div className="max-width">
        <h2 className="title">My Projects</h2>
        <div className="serv-content">

          {
          projectItems.map((project) => {
            return <ProjectCard title={project.title} description={project.description} icon={project.icon} badge={project.badge} link={project.link} key={project.title}/>
          })
          }

        </div>

        <p className="more-projects">
          <a href="https://github.com/guidocano" target="_blank" rel="noreferrer">
            More on GitHub <i className="fa-solid fa-arrow-right"></i>
          </a>
        </p>
      </div>
    </section>
  );
}
