import { motion } from "framer-motion";
import { skillCategories } from "@/data/skills";

const colorMap = {
  primary: "bg-primary",
  secondary: "bg-secondary",
  accent: "bg-accent",
};

const textColorMap = {
  primary: "text-primary",
  secondary: "text-secondary",
  accent: "text-accent",
};

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-mono text-sm text-secondary mb-2">
            {"// Compétences"}
          </h2>

          <h3 className="text-3xl md:text-4xl font-bold mb-12">
            Mes <span className="text-gradient">Technos</span> 
          </h3>

          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((cat, ci) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: ci * 0.1, duration: 0.5 }}
                className="glass rounded-xl p-6"
              >
                <h4
                  className={`font-mono font-semibold mb-5 ${
                    textColorMap[cat.color]
                  }`}
                >
                  {cat.title}
                </h4>

                <div className="space-y-4">
                  {cat.skills.map((skill, si) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-1.5">
                        <span className="text-sm font-medium text-foreground">
                          {skill.name}
                        </span>

                        <span className="text-xs text-muted-foreground font-mono">
                          {skill.level}%
                        </span>
                      </div>

                      <div className="h-2 rounded-full bg-muted overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{
                            delay: ci * 0.1 + si * 0.08,
                            duration: 0.8,
                            ease: "easeOut",
                          }}
                          className={`h-full rounded-full ${
                            colorMap[cat.color]
                          }`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;