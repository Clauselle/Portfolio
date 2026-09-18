import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    toast({
      title: "Message envoyé !",
      description:
        "Merci de m'avoir contactée. Je vous répondrai dans les plus brefs délais.",
    });

    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-mono text-sm text-secondary mb-2">
            {"// Contact"}
          </h2>

          <h3 className="text-3xl md:text-4xl font-bold mb-12">
            Restons en <span className="text-gradient">Contact</span>
          </h3>

          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {/* Informations */}
            <div className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                Je suis toujours ouverte à l'échange autour de nouveaux
                projets, d'idées créatives ou d'opportunités professionnelles.
                N'hésitez pas à me contacter pour discuter de vos projets et
                de la manière dont je pourrais contribuer à leur réalisation.
              </p>

              <div className="space-y-4">
                {[
                  {
                    icon: Mail,
                    label: "clauselleratovoarisoa@gmail.com",
                    href: "mailto:clauselleratovoarisoa@gmail.com",
                  },
                  {
                    icon: Github,
                    label: "github.com/Clauselle",
                    href: "https://github.com/Clauselle",
                  },
                  {
                    icon: Linkedin,
                    label: "linkedin.com/in/clauselle",
                    href: "https://linkedin.com/in/clauselle",
                  },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
                  >
                    <div className="p-2 rounded-md glass group-hover:border-primary/50 transition-colors">
                      <item.icon size={18} />
                    </div>

                    <span className="text-sm">{item.label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Formulaire */}
            <form
              onSubmit={handleSubmit}
              className="glass rounded-xl p-6 space-y-4"
            >
              <Input
                placeholder="Votre nom"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                required
                className="bg-muted/50 border-border"
              />

              <Input
                type="email"
                placeholder="Votre adresse e-mail"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                required
                className="bg-muted/50 border-border"
              />

              <Textarea
                placeholder="Votre message"
                rows={5}
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
                required
                className="bg-muted/50 border-border resize-none"
              />

              <Button
                type="submit"
                className="w-full glow-primary font-mono"
              >
                <Send size={16} className="mr-2" />
                Envoyer le message
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;