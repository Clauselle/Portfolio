import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import profileImage from "@/assets/Clauselle.jpg";

const roles = [
  "Ingénieure Logiciel",
  "Développeuse Fullstack",
  "Spécialiste Bases de Données",
];

const HeroSection = () => {
  const [typed, setTyped] = useState("");
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIdx];
    const timeout = deleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!deleting) {
        if (charIdx < current.length) {
          setTyped(current.slice(0, charIdx + 1));
          setCharIdx(charIdx + 1);
        } else {
          setTimeout(() => setDeleting(true), 1800);
        }
      } else {
        if (charIdx > 0) {
          setTyped(current.slice(0, charIdx - 1));
          setCharIdx(charIdx - 1);
        } else {
          setDeleting(false);
          setRoleIdx((roleIdx + 1) % roles.length);
        }
      }
    }, timeout);

    return () => clearTimeout(timer);
  }, [charIdx, deleting, roleIdx]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Grille d'arrière-plan */}
      <div className="absolute inset-0 bg-[linear-gradient(hsl(var(--border)/0.3)_1px,transparent_1px),linear-gradient(90deg,hsl(var(--border)/0.3)_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* Halo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[120px]" />

      <div className="relative container mx-auto px-4 z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-center gap-12 lg:gap-20">

          {/* Contenu texte */}
          <div className="text-center lg:text-left max-w-3xl">

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="font-mono text-sm text-secondary mb-4"
            >
              {"// Bonjour, je suis"}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-6"
            >
              <span className="text-gradient">Clauselle</span>
              <br />
              <span className="text-foreground">RATOVOARISOA</span>
            </motion.h1>

            {/* Rôle animé */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="font-mono text-lg md:text-2xl text-muted-foreground mb-6 h-8"
            >
              <span className="text-primary">{">"} </span>
              <span>{typed}</span>
              <span className="animate-blink text-secondary">|</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-10 text-base md:text-lg"
            >
              Je conçois et développe des solutions logicielles modernes,
              évolutives et élégantes, en combinant développement web,
              données et technologies innovantes.
            </motion.p>

            {/* Boutons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="flex gap-4 justify-center lg:justify-start flex-wrap"
            >
              <Button
                asChild
                size="lg"
                className="glow-primary font-mono"
              >
                <a href="#projects">Voir mes projets</a>
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="font-mono border-primary/50 hover:bg-primary/10"
              >
                <a href="#contact">Me contacter</a>
              </Button>
            </motion.div>
          </div>

          {/* Photo de profil */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="relative flex-shrink-0"
          >
            {/* Halo autour de la photo */}
            <div className="absolute inset-0 rounded-full bg-primary/20 blur-3xl scale-110" />

            {/* Cercle extérieur */}
            <div className="relative w-64 h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full p-1 bg-gradient-to-br from-primary via-secondary to-primary">

              {/* Photo */}
              <div className="w-full h-full rounded-full overflow-hidden border-4 border-background">
                <img
                  src={profileImage}
                  alt="Clauselle RATOVOARISOA"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Petit élément décoratif */}
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-2 -right-2 w-16 h-16 rounded-full bg-background border border-primary/40 flex items-center justify-center shadow-lg"
            >
              <span className="font-mono text-primary text-xl">
                {"</>"}
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* Flèche vers la section suivante */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="mt-20 text-center"
        >
          <a
            href="#about"
            className="inline-block animate-bounce text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowDown size={28} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;