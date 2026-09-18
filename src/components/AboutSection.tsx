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
          <h2 className="font-mono text-sm text-secondary mb-2">
            {"// À propos de moi"}
          </h2>

          <h3 className="text-3xl md:text-4xl font-bold mb-8">
            Ingénieure <span className="text-gradient">Passionnée</span>
          </h3>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Je suis ingénieure logiciel avec une solide formation en
                informatique, spécialisée en génie logiciel et en systèmes de
                bases de données. Je suis passionnée par la conception
                d'architectures robustes et évolutives ainsi que par la
                création de solutions élégantes à des problèmes complexes.
              </p>

              <p>
                Mon expertise couvre le développement fullstack, de la
                conception d'interfaces utilisateur responsives avec React à
                la mise en place de systèmes backend performants. Je possède
                également de solides connaissances en bases de données
                relationnelles, en modélisation des données et en optimisation
                des performances.
              </p>

              <p>
                J'apprécie particulièrement les environnements collaboratifs
                et j'aime transformer les idées en solutions logicielles
                concrètes, fiables et prêtes à être mises en production.
              </p>
            </div>

            <div className="grid gap-4">
              {[
                {
                  icon: Code2,
                  title: "Génie Logiciel",
                  desc: "Code propre, patrons de conception et architectures évolutives",
                  color: "primary",
                },
                {
                  icon: Database,
                  title: "Conception de Bases de Données",
                  desc: "Conception de schémas, optimisation et modélisation des données avec UML",
                  color: "secondary",
                },
                {
                  icon: Layers,
                  title: "Développement Fullstack",
                  desc: "Développement de bout en bout, de l'interface utilisateur au serveur et à la couche de données",
                  color: "accent",
                },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  className="glass rounded-lg p-5 flex gap-4 items-start hover:border-primary/50 transition-colors group"
                >
                  <div
                    className={`p-2 rounded-md bg-${item.color}/10 text-${item.color} group-hover:glow-${item.color} transition-all`}
                  >
                    <item.icon size={24} />
                  </div>

                  <div>
                    <h4 className="font-semibold text-foreground mb-1">
                      {item.title}
                    </h4>

                    <p className="text-sm text-muted-foreground">
                      {item.desc}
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

export default AboutSection;