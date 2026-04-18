import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { User, Mail, Phone, Wrench, MessageSquare, CheckCircle, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const steps = [
  { key: "full_name", label: "Votre nom complet", icon: User, placeholder: "Ex: Jean Dupont", type: "text" },
  { key: "email", label: "Votre email", icon: Mail, placeholder: "Ex: jean@email.com", type: "email" },
  { key: "phone", label: "Votre téléphone", icon: Phone, placeholder: "Ex: 06 12 34 56 78", type: "tel" },
  { key: "service_type", label: "Service souhaité", icon: Wrench, placeholder: "", type: "select" },
  { key: "message", label: "Votre message (optionnel)", icon: MessageSquare, placeholder: "Décrivez votre projet...", type: "textarea" },
];

const services = [
  "Panneaux Photovoltaïques",
  "Pompe à Chaleur",
  "Isolation Extérieure",
  "Isolation des Combles",
  "Autre",
];

const MultiStepForm = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleNext = async () => {
    const step = steps[currentStep];
    if (step.key !== "message" && !formData[step.key]) {
      toast({ title: "Champ requis", description: "Veuillez remplir ce champ.", variant: "destructive" });
      return;
    }

    if (currentStep < steps.length - 1) {
      setCurrentStep((s) => s + 1);
    } else {
      setLoading(true);
      const { error } = await supabase.from("leads" as any).insert([formData] as any);
      setLoading(false);
      if (error) {
        toast({ title: "Erreur", description: "Une erreur est survenue.", variant: "destructive" });
      } else {
        setSubmitted(true);
        toast({ title: "Merci !", description: "Votre demande a bien été envoyée." });
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleNext();
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-12"
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 0.6 }}
          className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle className="w-10 h-10 text-primary" />
        </motion.div>
        <h3 className="text-2xl font-heading font-bold text-foreground mb-2">Merci pour votre demande !</h3>
        <p className="text-muted-foreground">Un expert vous contactera sous 24h.</p>
      </motion.div>
    );
  }

  const step = steps[currentStep];

  return (
    <div className="max-w-md mx-auto">
      {/* Progress */}
      <div className="flex gap-1.5 mb-8">
        {steps.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 rounded-full flex-1 transition-all duration-500 ${
              i <= currentStep ? "bg-primary" : "bg-border"
            }`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
              <step.icon className="w-5 h-5 text-primary" />
            </div>
            <label className="text-lg font-heading font-semibold text-foreground">{step.label}</label>
          </div>

          {step.type === "select" ? (
            <div className="grid grid-cols-1 gap-2 mb-6">
              {services.map((s) => (
                <motion.button
                  key={s}
                  onClick={() => setFormData({ ...formData, [step.key]: s })}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    formData[step.key] === s
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card border-border hover:border-primary/50"
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {s}
                </motion.button>
              ))}
            </div>
          ) : step.type === "textarea" ? (
            <textarea
              value={formData[step.key] || ""}
              onChange={(e) => setFormData({ ...formData, [step.key]: e.target.value })}
              placeholder={step.placeholder}
              rows={4}
              className="w-full p-4 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none mb-6"
            />
          ) : (
            <input
              type={step.type}
              value={formData[step.key] || ""}
              onChange={(e) => setFormData({ ...formData, [step.key]: e.target.value })}
              placeholder={step.placeholder}
              onKeyDown={handleKeyDown}
              autoFocus
              className="w-full p-4 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all mb-6"
            />
          )}
        </motion.div>
      </AnimatePresence>

      <div className="flex gap-3">
        {currentStep > 0 && (
          <motion.button
            onClick={() => setCurrentStep((s) => s - 1)}
            className="px-6 py-3 rounded-xl border border-border text-foreground font-medium hover:bg-secondary transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Retour
          </motion.button>
        )}
        <motion.button
          onClick={handleNext}
          disabled={loading}
          className="flex-1 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold flex items-center justify-center gap-2 shadow-glow hover:shadow-elevated transition-all disabled:opacity-50"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {loading ? "Envoi..." : currentStep === steps.length - 1 ? "Envoyer" : "Suivant"}
          <ArrowRight className="w-4 h-4" />
        </motion.button>
      </div>
    </div>
  );
};

export default MultiStepForm;
