import { useEffect } from 'react';

export default function ModalSheet({ open, onClose, children }) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      id="phoneModal"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="absolute inset-0 z-50 bg-cocoa/45 dark:bg-black/65 backdrop-blur-sm flex items-end sm:items-center justify-center p-3 sm:p-4"
    >
      <div
        id="phoneModalContent"
        className="w-full max-h-[86%] overflow-y-auto phone-scroll rounded-[32px] bg-oat dark:bg-twilight-card border-2 border-sakura-200 dark:border-twilight-border p-5 shadow-2xl sheet-enter relative"
      >
        {children}
      </div>
    </div>
  );
}
