import { motion } from "framer-motion";
import { GraduationCap, Briefcase } from "lucide-react";

const timeline = [
  {
    icon: GraduationCap,
    title: "Ingénierie Informatique",
    subtitle: "Université — Génie Logiciel",
    description:
      "Formation approfondie en informatique, couvrant les fondamentaux de l'informatique, les algorithmes, les structures de données et les principes du génie logiciel.",
    period: "2020 — 2023",
  },
  {
    icon: GraduationCap,
    title: "Spécialisation en Génie Logiciel",
    subtitle: "Génie Logiciel & Bases de Données",
    description:
      "Spécialisation approfondie en architecture logicielle, patrons de conception, systèmes de bases de données et modélisation UML.",
    period: "2023 — 2025",
  },
  {
    icon: Briefcase,
    title: "Développeuse Fullstack",
    subtitle: "Projets & Freelance",
    description:
      "Conception et développement d'applications web modernes avec Java, Spring Boot, React et PostgreSQL. Conception de schémas de bases de données et d'architectures évolutives.",
    period: "2024 — Aujourd'hui",
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-mono text-sm text-secondary mb-2">
            {"// Expérience"}
          </h2>

          <h3 className="text-3xl md:text-4xl font-bold mb-12">
            Mon <span className="text-gradient">Parcours</span>
          </h3>

          <div className="relative max-w-2xl mx-auto">
            {/* Ligne verticale */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-accent" />

            <div className="space-y-10">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  className="relative pl-16"
                >
                  {/* Point */}
                  <div className="absolute left-3.5 top-1 w-5 h-5 rounded-full bg-background border-2 border-primary flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>

                  <div className="glass rounded-xl p-5 hover:border-primary/50 transition-colors">
                    <div className="flex items-center gap-2 mb-1">
                      <item.icon size={16} className="text-secondary" />

                      <span className="font-mono text-xs text-secondary">
                        {item.period}
                      </span>
                    </div>

                    <h4 className="font-bold text-foreground">
                      {item.title}
                    </h4>

                    <p className="text-sm text-primary mb-2">
                      {item.subtitle}
                    </p>

                    <p className="text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;