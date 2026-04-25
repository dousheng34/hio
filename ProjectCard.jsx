import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index % 2 * 0.2 }}
      className="group cursor-pointer"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-100 mb-6">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-ink/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Hover info */}
        <div className="absolute bottom-0 left-0 w-full p-8 translate-y-full group-hover:translate-y-0 transition-transform duration-500 flex items-center justify-between">
          <span className="label-mono text-bone text-[10px] tracking-widest uppercase">VIEW CASE STUDY</span>
          <div className="w-10 h-10 rounded-full bg-blue-accent flex items-center justify-center text-bone">
            <ArrowUpRight size={20} />
          </div>
        </div>
      </div>

      <div className="flex items-start justify-between">
        <div>
          <p className="label-mono text-[10px] text-ink/40 mb-2 uppercase tracking-[0.2em]">
            {project.category}
          </p>
          <h3 className="font-display font-bold text-2xl md:text-3xl text-ink uppercase group-hover:text-blue-accent transition-colors">
            {project.title}
          </h3>
        </div>
        <span className="font-mono text-sm text-ink/20">0{project.id}</span>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
