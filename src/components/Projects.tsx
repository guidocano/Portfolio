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
          <div className="relative bg-[#222] text-center rounded-[6px] py-[50px] px-[25px] cursor-pointer transition-all duration-300 ease-in-out border-[5px] border-[#111] hover:bg-[#2878c9] group">
            <a href={link} target="_blank" rel="noreferrer" className="hyper">
              {badge && <span className="absolute top-[12px] right-[12px] bg-[#2878c9] text-white text-[12px] font-semibold tracking-[0.5px] uppercase py-[3px] px-[10px] rounded-[20px] transition-all duration-300 ease-in-out group-hover:bg-white group-hover:text-[#2878c9]">{badge}</span>}
              <div className="transition-all duration-300 ease-in-out group-hover:scale-105">
                <i className={`${icon} text-[50px] text-[#2878c9] transition-colors duration-300 ease-in-out group-hover:text-white`}/>
                <div className="text-[25px] font-medium mt-[10px] mb-[7px]">{title}</div>
                <p>{description}</p>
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
        <div className="serv-content grid grid-cols-4 gap-[15px] max-[1200px]:grid-cols-2 max-[690px]:grid-cols-1">

          {
          projectItems.map((project) => {
            return <ProjectCard title={project.title} description={project.description} icon={project.icon} badge={project.badge} link={project.link} key={project.title}/>
          })
          }

        </div>

        <p className="text-center mt-[30px] text-[#2878c9] font-medium">
          <a href="https://github.com/guidocano" target="_blank" rel="noreferrer" className='hover:underline'>
            More on GitHub <i className="fa-solid fa-arrow-right"></i>
          </a>
        </p>
      </div>
    </section>
  );
}
