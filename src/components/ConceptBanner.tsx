import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Info } from "lucide-react";

export default function ConceptBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (!sessionStorage.getItem('lm_concept_dismissed')) {
        setOpen(true);
      }
    } catch {
      setOpen(true);
    }
  }, []);

  const dismiss = () => {
    setOpen(false);
    try {
      sessionStorage.setItem('lm_concept_dismissed', '1');
    } catch {
      /* ignore */
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.96 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-[60] max-w-[320px] w-[calc(100vw-2rem)] sm:w-[320px] rounded-xl bg-[#15302E] backdrop-blur-md text-[#EDE7DA] shadow-2xl border border-[#D9B98A]/25 overflow-hidden mx-auto my-4"
          role="status"
        >
          <div className="flex items-start gap-3 p-4 pr-3">
            <Info className="shrink-0 mt-0.5 text-[#D9B98A]" size={16} aria-hidden="true" />
            <p className="text-[12px] leading-relaxed text-[#EDE7DA]/90 flex-1">
              Proposta conceitual não oficial. Conteúdo e dados podem ser fictícios e devem ser confirmados antes da publicação.
            </p>
            <button
              onClick={dismiss}
              aria-label="Fechar aviso"
              className="shrink-0 -mt-1 -mr-1 p-1.5 rounded-md text-[#EDE7DA]/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X size={15} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
