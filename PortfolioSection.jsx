import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

const projects = [
  {
    id: 1,
    title: "NEURAL DREAMS",
    category: "AI ART / EXPERIMENTAL",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1600",
    link: "#"
  },
  {
    id: 2,
    title: "VIRTUAL ARCHIVE",
    category: "WEB3 / INTERACTIVE",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=1600",
    link: "#"
  },
  {
    id: 3,
    title: "CYBERNETIC SOUL",
    category: "MOTION / 3D",
    image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=1600",
    link: "#"
  },
  {
    id: 4,
    title: "LIQUID LOGIC",
    category: "BRANDING / GENERATIVE",
    image: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=1600",
    link: "#"
  }
];

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="py-24 px-6 md:px-12 border-b border-ink/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <p className="section-number mb-4">01 / SELECTED PROJECTS</p>
            <h2 className="font-display font-bold text-5xl md:text-7xl text-ink uppercase tracking-tight leading-none">
              ИЗБРАННЫЕ <br />
              <span className="text-blue-accent">ЭКСПЕРИМЕНТЫ</span>
            </h2>
          </div>
          <div className="md:max-w-xs">
            <p className="text-ink/50 text-sm font-mono leading-relaxed uppercase tracking-wider">
              ПОДБОРКА РАБОТ, ГДЕ ТЕХНОЛОГИИ СТАНОВЯТСЯ ПРОДОЛЖЕНИЕМ МЫСЛИ.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-x-12 md:gap-y-24">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
