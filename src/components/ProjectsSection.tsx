import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/projects";

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-mono text-sm text-secondary mb-2">
            {"// Projets"}
          </h2>

          <h3 className="text-3xl md:text-4xl font-bold mb-12">
            Mes <span className="text-gradient">Réalisations</span>
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="glass rounded-xl overflow-hidden group hover:border-primary/50 transition-all duration-300"
              >
                {/* Barre colorée */}
                <div className="h-1 bg-gradient-to-r from-primary via-secondary to-accent" />

                <div className="p-6">
                  <h4 className="text-xl font-bold text-foreground mb-2 group-hover:text-gradient transition-all">
                    {project.title}
                  </h4>

                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mb-4">
                    <p className="text-xs font-mono text-secondary mb-2">
                      Fonctionnalités :
                    </p>

                    <ul className="space-y-1">
                      {project.features.map((f) => (
                        <li
                          key={f}
                          className="text-xs text-muted-foreground flex items-center gap-2"
                        >
                          <span className="w-1 h-1 rounded-full bg-primary" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.technologies.map((t) => (
                      <span
                        key={t}
                        className="text-xs font-mono px-2 py-1 rounded-md bg-muted text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    {project.liveUrl && (
                      <Button
                        asChild
                        size="sm"
                        variant="outline"
                        className="text-xs border-primary/50 hover:bg-primary/10"
                      >
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink size={14} className="mr-1" />
                          Démo en ligne
                        </a>
                      </Button>
                    )}

                    {project.githubUrl && (
                      <Button
                        asChild
                        size="sm"
                        variant="outline"
                        className="text-xs border-primary/50 hover:bg-primary/10"
                      >
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github size={14} className="mr-1" />
                          GitHub
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;