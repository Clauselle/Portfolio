import { motion } from "framer-motion";
import { Download, FileText, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const CVSection = () => {
  return (
    <section id="cv" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <div className="glass rounded-xl p-8 md:p-10 text-center">
            <div className="flex justify-center mb-5">
              <div className="p-4 rounded-full bg-primary/10 text-primary">
                <FileText size={32} />
              </div>
            </div>

            <h2 className="font-mono text-sm text-secondary mb-2">
              {"// Curriculum Vitae"}
            </h2>

            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Mon <span className="text-gradient">CV</span>
            </h3>

            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Découvrez mon parcours, mes compétences, mes expériences et mes
              projets à travers mon curriculum vitae.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              {/* Télécharger le CV */}
              <Button
                asChild
                size="lg"
                className="glow-primary font-mono"
              >
                <a
                  href="/cv-clauselle-ratovoarisoa.pdf"
                  download="CV_Clauselle_Ratovoarisoa.pdf"
                >
                  <Download size={18} className="mr-2" />
                  Télécharger mon CV
                </a>
              </Button>

              {/* Consulter le CV */}
              <Button
                asChild
                variant="outline"
                size="lg"
                className="font-mono border-primary/50 hover:bg-primary/10"
              >
                <a
                  href="/cv-clauselle-ratovoarisoa.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink size={18} className="mr-2" />
                  Consulter mon CV
                </a>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CVSection;