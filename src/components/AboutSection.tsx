import { motion } from "framer-motion";
import { Code2, Database, Layers } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-mono text-sm text-secondary mb-2">{"// About me"}</h2>
          <h3 className="text-3xl md:text-4xl font-bold mb-8">
            Passionate <span className="text-gradient">Engineer</span>
          </h3>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I'm a Software Engineer with a strong foundation in computer science, specializing in 
                software engineering and database systems. I'm passionate about designing robust, 
                scalable architectures and crafting elegant solutions to complex problems.
              </p>
              <p>
                My expertise spans fullstack development — from building responsive user interfaces 
                with React to designing resilient backend systems with Java and Spring Boot. I have a 
                deep understanding of relational databases, data modeling, and performance optimization.
              </p>
              <p>
                I thrive in collaborative environments and enjoy turning ideas into production-ready 
                software that makes a real impact.
              </p>
            </div>

            <div className="grid gap-4">
              {[
                { icon: Code2, title: "Software Engineering", desc: "Clean code, design patterns, and scalable architectures", color: "primary" },
                { icon: Database, title: "Database Design", desc: "Schema design, optimization, and data modeling with UML", color: "secondary" },
                { icon: Layers, title: "Fullstack Development", desc: "End-to-end development from UI to server and data layer", color: "accent" },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  className="glass rounded-lg p-5 flex gap-4 items-start hover:border-primary/50 transition-colors group"
                >
                  <div className={`p-2 rounded-md bg-${item.color}/10 text-${item.color} group-hover:glow-${item.color} transition-all`}>
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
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

export default AboutSection;