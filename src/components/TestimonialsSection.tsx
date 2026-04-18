import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp, useScrollAnimation } from "@/lib/animations";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Jean-Claude MOUGIN",
    text: "Enfin des professionnels qui ne forcent pas la main ! L'étude de rentabilité était claire et honnête. Depuis l'installation de mes panneaux, ma facture d'électricité a été divisée par deux.",
    rating: 5,
    service: "Panneaux Photovoltaïques",
  },
  {
    name: "Pierre AUDY",
    text: "J'appréhendais l'avance des frais pour ma pompe à chaleur. L'équipe s'est occupée de tout le dossier MaPrimeRénov' et je n'ai payé que mon reste à charge. Installation propre et techniciens très pédagogues.",
    rating: 5,
    service: "Pompe à Chaleur",
  },
  {
    name: "Marie DUPONT",
    text: "Un vrai gain de confort thermique immédiat. La maison garde la fraîcheur l'été et la chaleur l'hiver. Le suivi administratif est un vrai plus, je n'ai eu aucune paperasse à gérer.",
    rating: 5,
    service: "Isolation Extérieure",
  },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);
  const { ref, isInView } = useScrollAnimation();

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="temoignages" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,hsl(160_84%_39%/0.05),transparent_60%)]" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-4">
            ⭐ Témoignages
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground">
            Ce que nos clients disent de nous
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="bg-card rounded-3xl p-8 md:p-12 shadow-elevated border border-border/50 relative"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-primary/10" />
              <div className="flex gap-1 mb-4">
                {[...Array(testimonials[current].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-lg md:text-xl text-foreground/90 mb-6 leading-relaxed italic">
                "{testimonials[current].text}"
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-heading font-bold text-foreground">{testimonials[current].name}</div>
                  <div className="text-sm text-primary">{testimonials[current].service}</div>
                </div>
                <div className="flex gap-2">
                  <motion.button
                    onClick={prev}
                    className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-accent transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <ChevronLeft className="w-5 h-5 text-foreground" />
                  </motion.button>
                  <motion.button
                    onClick={next}
                    className="w-10 h-10 rounded-full bg-primary flex items-center justify-center"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <ChevronRight className="w-5 h-5 text-primary-foreground" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  i === current ? "bg-primary w-8" : "bg-border"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
