import React from 'react';
import { X } from 'lucide-react';
import { useToast } from '../../hooks/use-toast';

function Toaster() {
  const { toasts, dismiss } = useToast();

  return (
    <div className="fixed top-4 right-4 z-[100] flex w-full max-w-sm flex-col gap-3">
      {toasts.map((item) => (
        <div
          key={item.id}
          className="rounded-lg border border-purple-500/30 bg-gray-900/95 p-4 text-white shadow-lg backdrop-blur"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              {item.title ? <p className="font-semibold text-purple-300">{item.title}</p> : null}
              {item.description ? <p className="mt-1 text-sm text-gray-200">{item.description}</p> : null}
            </div>
            <button
              type="button"
              onClick={() => dismiss(item.id)}
              className="rounded p-1 text-gray-300 hover:bg-white/10"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export { Toaster };
