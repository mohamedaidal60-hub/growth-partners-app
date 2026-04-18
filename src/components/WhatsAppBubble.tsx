import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { MessageCircle, X } from "lucide-react";

const WhatsAppBubble = () => {
  const [tooltip, setTooltip] = useState(true);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {tooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="absolute bottom-16 right-0 bg-card rounded-xl p-3 shadow-elevated border border-border min-w-[200px]"
          >
            <button
              onClick={() => setTooltip(false)}
              className="absolute top-1 right-1 text-muted-foreground hover:text-foreground"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <p className="text-sm text-foreground font-medium pr-4">Besoin d'aide ? 💬</p>
            <p className="text-xs text-muted-foreground">Discutez avec un expert</p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href="https://wa.me/33123456789?text=Bonjour, je souhaite un renseignement sur vos services de rénovation énergétique."
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <MessageCircle className="w-7 h-7 text-primary-foreground" fill="currentColor" />
      </motion.a>
    </div>
  );
};

export default WhatsAppBubble;
