import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useMetryx } from '../context/MetryxContext';

export const ToastBanner: React.FC = () => {
  const { toast } = useMetryx();

  return (
    <div className="pointer-events-none fixed bottom-20 md:bottom-6 right-4 z-[90] flex justify-end">
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-2.5 rounded-full border border-[var(--accent)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-bold text-[var(--text-primary)] shadow-xl backdrop-blur-md"
          >
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-foreground)]">
              <Check className="h-3 w-3 stroke-[3]" />
            </span>
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
