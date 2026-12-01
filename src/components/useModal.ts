import { useEffect } from 'react';

/** Escape to close, arrow keys (optional), and body scroll lock while a modal is open. */
export function useModal(
  isOpen: boolean,
  onClose: () => void,
  keys: { onPrev?: () => void; onNext?: () => void } = {}
) {
  const { onPrev, onNext } = keys;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev?.();
      if (e.key === 'ArrowRight') onNext?.();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose, onPrev, onNext]);
}
