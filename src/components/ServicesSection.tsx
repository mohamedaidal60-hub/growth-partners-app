import { motion } from "framer-motion";
import { fadeUp, staggerContainer, useScrollAnimation } from "@/lib/animations";
import { Sun, Wind, Home, Layers } from "lucide-react";
import solarImg from "@/assets/service-solar.jpg";
import pacImg from "@/assets/service-pac.jpg";
import isolationImg from "@/assets/service-isolation.jpg";
import comblesImg from "@/assets/service-combles.jpg";

const services = [
  {
    icon: Sun,
    title: "Panneaux Photovoltaïques",
    description: "Produisez votre propre électricité grâce au soleil pour réduire durablement votre dépendance énergétique.",
    image: solarImg,
    features: ["Autoconsommation", "Revente surplus", "Garantie 25 ans"],
  },
  {
    icon: Wind,
    title: "Pompe à Chaleur",
    description: "Remplacez votre chauffage énergivore par un système performant utilisant l'air pour réduire vos factures.",
    image: pacImg,
    features: ["Air/Eau", "COP élevé", "Silencieuse"],
  },
  {
    icon: Home,
    title: "Isolation Extérieure",
    description: "Protégez votre façade et supprimez les ponts thermiques pour un confort optimal en toute saison.",
    image: isolationImg,
    features: ["Ponts thermiques", "Esthétique", "Durabilité"],
  },
  {
    icon: Layers,
    title: "Isolation des Combles",
    description: "Stoppez jusqu'à 30% des déperditions de chaleur par le toit avec une solution rapide et efficace.",
    image: comblesImg,
    features: ["Soufflage", "Rapide", "-30% pertes"],
  },
];

const ServicesSection = () => {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="services" className="py-24 bg-secondary/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-glow/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.span variants={fadeUp} className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-4">
            🌱 Nos Services
          </motion.span>
          <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-4">
            Nos Solutions de Rénovation Énergétique
          </motion.h2>
          <motion.p variants={fadeUp} className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Chaque projet commence par une analyse précise de vos besoins pour garantir une performance optimale.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <motion.div
                className="group relative bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-500 border border-border/50"
                whileHover={{ y: -8 }}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                    width={800}
                    height={600}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex gap-2">
                    {service.features.map((f) => (
                      <span key={f} className="px-2.5 py-1 rounded-full bg-primary/80 text-primary-foreground text-xs font-medium backdrop-blur-sm">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
                      <service.icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="text-xl font-heading font-bold text-foreground">{service.title}</h3>
                  </div>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <motion.a
                    href="#contact"
                    className="inline-flex items-center text-primary font-semibold text-sm group/link"
                    whileHover={{ x: 5 }}
                  >
                    Demander une étude →
                  </motion.a>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
