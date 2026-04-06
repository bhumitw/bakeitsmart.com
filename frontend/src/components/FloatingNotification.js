import { useState, useEffect } from "react";
import { X } from "lucide-react";

export const FloatingNotification = () => {
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 3500);
    return () => clearTimeout(timer);
  }, []);

  if (!show || dismissed) return null;

  return (
    <div className="fixed bottom-5 left-5 z-50 max-w-xs animate-fade-up">
      <div className="bg-background rounded-xl p-4 shadow-lg border border-[hsl(var(--border))] flex items-start gap-3">
        <div className="w-8 h-8 rounded-full bg-[hsl(var(--terracotta-pale))] flex items-center justify-center shrink-0 text-sm">
          🧁
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-sans-clean text-xs font-semibold text-espresso">
            Manya just enrolled!
          </p>
          <p className="font-sans-clean text-xs text-muted-foreground mt-0.5">
            Cafe & Commercial Style Baking · 13 min ago
          </p>
        </div>
        <button
          onClick={() => setDismissed(true)}
          className="text-muted-foreground hover:text-espresso shrink-0"
          aria-label="Dismiss"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
};
