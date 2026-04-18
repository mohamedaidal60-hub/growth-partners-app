import { motion } from "framer-motion";
import { fadeUp, staggerContainer, useScrollAnimation } from "@/lib/animations";
import { ShieldCheck, FileText, Cpu, Search } from "lucide-react";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Expertise Certifiée RGE",
    desc: "Nos installations sont réalisées par des experts qualifiés, garantissant un travail aux normes et l'accès aux aides.",
  },
  {
    icon: FileText,
    title: "Accompagnement Administratif",
    desc: "Nous gérons l'intégralité de vos dossiers de subventions pour simplifier vos démarches de A à Z.",
  },
  {
    icon: Cpu,
    title: "Matériel Haute Performance",
    desc: "Nous sélectionnons exclusivement des équipements durables issus des meilleures technologies européennes.",
  },
  {
    icon: Search,
    title: "Étude Personnalisée Gratuite",
    desc: "Chaque projet débute par une analyse technique rigoureuse pour vous proposer la solution la plus rentable.",
  },
];

const WhyUsSection = () => {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section className="py-24 bg-secondary/30 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.span variants={fadeUp} className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-4">
            🌱 Pourquoi nous choisir ?
          </motion.span>
          <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-heading font-bold text-foreground">
            L'expertise au service de votre habitat
          </motion.h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 30, rotateY: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
            >
              <motion.div
                className="bg-card rounded-2xl p-6 shadow-card border border-border/50 h-full hover:shadow-elevated transition-all group"
                whileHover={{ y: -8, scale: 1.02 }}
              >
                <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                  <r.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-lg font-heading font-bold text-foreground mb-2">{r.title}</h3>
                <p className="text-sm text-muted-foreground">{r.desc}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
