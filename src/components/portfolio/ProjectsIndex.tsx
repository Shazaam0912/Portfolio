import { motion, AnimatePresence } from "framer-motion";
import { Project } from "@/types/project";
import { useState } from "react";

interface ProjectsIndexProps {
  projects: Project[];
}

export const ProjectsIndex = ({ projects }: ProjectsIndexProps) => {
  return (
    <div className="px-6 mb-24">
      <motion.div layout className="max-w-6xl mx-auto space-y-6">
        <AnimatePresence mode="popLayout">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ 
                duration: 0.3,
                delay: index * 0.03,
                layout: { duration: 0.3 }
              }}
            >
              <ProjectIndexItem project={project} index={0} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

const ProjectIndexItem = ({ project, index }: { project: Project; index: number }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group"
    >
      <a
        href={`/projects/${project.id}`}
        className="flex gap-6 items-center bg-card rounded-2xl p-4 hover:shadow-card-hover transition-all duration-300 hover:scale-[1.01]"
      >
        {/* Thumbnail */}
        <div className="relative w-48 h-32 flex-shrink-0 rounded-xl overflow-hidden bg-muted">
          <img
            src={imageError ? "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80" : project.thumbnail}
            alt={project.alt}
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            className={`w-full h-full object-cover transition-all duration-700 ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          {project.subtitle && (
            <p className="text-sm text-muted-foreground mb-3">{project.subtitle}</p>
          )}
          {project.tags && (
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2 py-1 bg-accent text-accent-foreground rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Metadata */}
        <div className="flex flex-col items-end gap-2 text-sm text-muted-foreground">
          {project.year && <span>{project.year}</span>}
          {project.type && <span className="text-xs">{project.type}</span>}
        </div>
      </a>
    </motion.article>
  );
};
