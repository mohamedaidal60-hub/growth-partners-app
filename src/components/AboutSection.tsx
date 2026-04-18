import { motion } from "framer-motion";
import { fadeUp, slideInLeft, slideInRight, staggerContainer, useScrollAnimation, useCountUp } from "@/lib/animations";
import { Award, HeartHandshake, CheckCircle } from "lucide-react";
import aboutImg from "@/assets/about-family.jpg";

const highlights = [
  { icon: Award, title: "+10 Ans d'expertise", desc: "Un savoir-faire reconnu dans les métiers du génie thermique et de l'isolation." },
  { icon: HeartHandshake, title: "100% Accompagné", desc: "Nous gérons pour vous l'intégralité des dossiers de subventions." },
  { icon: CheckCircle, title: "Qualité RGE", desc: "Nos travailleurs sont des artisans « Reconnus Garants de l'Environnement »." },
];

const AboutSection = () => {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="apropos" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.span variants={fadeUp} className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-4">
            🌱 Qui sommes-nous ?
          </motion.span>
          <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-4">
            Accélérer la transition énergétique,<br />un foyer à la fois.
          </motion.h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={slideInLeft}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-elevated">
              <img src={aboutImg} alt="Famille heureuse dans leur maison rénovée" className="w-full h-[400px] object-cover" loading="lazy" width={800} height={600} />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
            <motion.div
              className="absolute -bottom-6 -right-6 bg-card rounded-2xl p-4 shadow-elevated border border-border"
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <div className="text-3xl font-heading font-bold text-primary">98%</div>
              <div className="text-sm text-muted-foreground">Clients satisfaits</div>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={slideInRight}
          >
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Nous croyons qu'une rénovation énergétique réussie repose sur deux piliers : 
              une expertise technique de pointe et un accompagnement humain sans faille.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Spécialistes de l'habitat durable, nous aidons les propriétaires à transformer 
              leurs logements en espaces plus économes, plus confortables et plus respectueux 
              de l'environnement. De l'étude thermique initiale à la mise en service de vos 
              équipements, nos équipes vous guident à chaque étape.
            </p>

            <div className="space-y-4">
              {highlights.map((h, i) => (
                <motion.div
                  key={h.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="flex gap-4 p-4 rounded-xl bg-secondary/50 hover:bg-accent transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                    <h.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-foreground">{h.title}</h4>
                    <p className="text-sm text-muted-foreground">{h.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
