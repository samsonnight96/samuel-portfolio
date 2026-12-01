import React from 'react';
import { X } from 'lucide-react';
import { useModal } from './useModal';

interface ModalProps {
  label: string;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  /** Spot colour of the work shown, carried by the panel's accents. */
  spot?: string;
  /** Full-bleed ink stage (viewers) instead of a sleeve panel. */
  stage?: boolean;
  className?: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ label, onClose, onPrev, onNext, spot, stage, className = '', children }) => {
  useModal(true, onClose, { onPrev, onNext });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="fixed inset-0 z-[100] bg-ink/92 overflow-y-auto"
      style={spot ? ({ '--spot': spot } as React.CSSProperties) : undefined}
      onClick={onClose}
    >
      <div className={stage ? 'min-h-full' : 'min-h-full flex items-center justify-center p-3 sm:p-5'}>
        <div
          className={stage ? `field-ink relative min-h-screen flex flex-col ${className}` : `field-paper relative w-full border-2 rule ${className}`}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            autoFocus
            aria-label="Chiudi"
            className="absolute top-3 right-3 z-30 w-11 h-11 grid place-items-center bg-[var(--btn-bg)] text-[var(--btn-fg)] hover:opacity-85"
          >
            <X className="w-5 h-5" />
          </button>
          {children}
        </div>
      </div>
    </div>
  );
};
