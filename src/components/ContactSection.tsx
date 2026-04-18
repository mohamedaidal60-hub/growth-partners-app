import { motion } from "framer-motion";
import { fadeUp, useScrollAnimation } from "@/lib/animations";
import MultiStepForm from "./MultiStepForm";

const ContactSection = () => {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,hsl(160_84%_39%/0.08),transparent_50%)]" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-4">
            📋 Contact
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-4">
            Prêt à transformer votre habitat ?
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Obtenez votre étude énergétique personnalisée gratuitement.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-lg mx-auto bg-card rounded-3xl p-8 shadow-elevated border border-border/50"
        >
          <MultiStepForm />
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
