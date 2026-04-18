import { motion } from "framer-motion";
import { fadeUp, staggerContainer, useScrollAnimation } from "@/lib/animations";
import { Banknote, BadgePercent, CreditCard, PercentCircle } from "lucide-react";

const aides = [
  {
    icon: Banknote,
    title: "MaPrimeRénov' 2026",
    desc: "La subvention de l'État pour vos travaux selon vos revenus.",
    color: "bg-emerald-500/10 text-emerald-600",
  },
  {
    icon: BadgePercent,
    title: "Primes CEE",
    desc: "Aide financière immédiate versée par les fournisseurs d'énergie.",
    color: "bg-teal-500/10 text-teal-600",
  },
  {
    icon: CreditCard,
    title: "Éco-PTZ",
    desc: "Prêt à 0% d'intérêt pour financer votre reste à charge.",
    color: "bg-cyan-500/10 text-cyan-600",
  },
  {
    icon: PercentCircle,
    title: "TVA à 5,5%",
    desc: "Réduction de taxe appliquée directement sur votre facture.",
    color: "bg-green-500/10 text-green-600",
  },
];

const AdvantagesSection = () => {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="avantages" className="py-24 gradient-cta relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(160_100%_45%/0.15),transparent_50%)]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.span variants={fadeUp} className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-primary-foreground/10 text-primary-foreground text-sm font-medium mb-4 border border-primary-foreground/20">
            🌱 Aides & Avantages
          </motion.span>
          <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-heading font-bold text-primary-foreground mb-4">
            Financez jusqu'à 90% de vos travaux
          </motion.h2>
          <motion.p variants={fadeUp} className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            Grâce à notre certification RGE, bénéficiez du cumul des aides de l'État pour réduire vos coûts.
          </motion.p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {aides.map((aide, i) => (
            <motion.div
              key={aide.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
            >
              <motion.div
                className="bg-primary-foreground/10 backdrop-blur-md border border-primary-foreground/15 rounded-2xl p-6 text-center hover:bg-primary-foreground/15 transition-all h-full"
                whileHover={{ y: -6, scale: 1.02 }}
              >
                <div className={`w-14 h-14 rounded-2xl ${aide.color} flex items-center justify-center mx-auto mb-4 bg-primary-foreground/20`}>
                  <aide.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-heading font-bold text-primary-foreground mb-2">{aide.title}</h3>
                <p className="text-sm text-primary-foreground/70">{aide.desc}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-primary-foreground/60 mt-8 text-sm"
        >
          Nos experts gèrent toute votre paperasse et déduisent vos aides directement du devis.
        </motion.p>
      </div>
    </section>
  );
};

export default AdvantagesSection;
