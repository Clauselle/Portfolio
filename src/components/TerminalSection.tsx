import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

const commands: Record<string, string> = {
  whoami: "Clauselle Ratovoarisoa — Ingénieure Logiciel",

  skills:
    "Java, Spring Boot, React, Tailwind, PostgreSQL, MySQL, Node.js, PHP, Git",

  projects:
    "3 projets disponibles — tapez 'list' pour les consulter",

  list:
    "1. Plateforme de financement participatif\n2. Application de gestion des tâches\n3. Tableau de bord Data",

  education:
    "Ingénierie Informatique — Génie Logiciel & Base de Données",

  contact:
    "clauselleratovoarisoa@gmail.com | github.com/clauselle | linkedin.com/in/clauselle",

  help:
    "Commandes disponibles : whoami, skills, projects, list, education, contact, clear",
};

const TerminalSection = () => {
  const [history, setHistory] = useState<
    { cmd: string; output: string }[]
  >([
    {
      cmd: "",
      output:
        'Bienvenue sur clauselle.dev — Tapez "help" pour afficher les commandes disponibles.',
    },
  ]);

  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const cmd = input.trim().toLowerCase();

    if (!cmd) return;

    if (cmd === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    const output =
      commands[cmd] ||
      `Commande introuvable : ${cmd}. Tapez "help" pour afficher les commandes disponibles.`;

    setHistory((h) => [...h, { cmd: input, output }]);
    setInput("");
  };

  return (
    <section id="terminal" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-mono text-sm text-secondary mb-2">
            {"// Interactif"}
          </h2>

          <h3 className="text-3xl md:text-4xl font-bold mb-12">
            Mon <span className="text-gradient">Terminal</span> 
          </h3>

          <div className="max-w-2xl mx-auto glass rounded-xl overflow-hidden">
            {/* Barre de titre */}
            <div className="flex items-center gap-2 px-4 py-3 bg-muted/50 border-b border-border">
              <span className="w-3 h-3 rounded-full bg-destructive" />
              <span className="w-3 h-3 rounded-full bg-secondary" />
              <span className="w-3 h-3 rounded-full bg-secondary" />

              <span className="ml-3 font-mono text-xs text-muted-foreground">
                clauselle@portfolio:~
              </span>
            </div>

            {/* Corps du terminal */}
            <div className="p-4 font-mono text-sm h-72 overflow-y-auto space-y-2">
              {history.map((entry, i) => (
                <div key={i}>
                  {entry.cmd && (
                    <div className="flex gap-2">
                      <span className="text-secondary">$</span>
                      <span className="text-foreground">
                        {entry.cmd}
                      </span>
                    </div>
                  )}

                  <div className="text-muted-foreground whitespace-pre-line pl-4">
                    {entry.output}
                  </div>
                </div>
              ))}

              <div ref={endRef} />

              <form
                onSubmit={handleSubmit}
                className="flex gap-2 items-center"
              >
                <span className="text-secondary">$</span>

                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="flex-1 bg-transparent outline-none text-foreground caret-secondary"
                  autoFocus
                  spellCheck={false}
                />
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TerminalSection;