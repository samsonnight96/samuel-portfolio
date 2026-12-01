import { useEffect, useRef } from 'react';

// Shared across every open modal: modals can stack (a trailer opened from a scheda),
// so the scroll lock is counted and keys go only to the topmost modal.
const stack: object[] = [];

/** Escape to close, arrow keys (optional), and body scroll lock while a modal is open. */
export function useModal(
  isOpen: boolean,
  onClose: () => void,
  keys: { onPrev?: () => void; onNext?: () => void } = {}
) {
  // Latest handlers without re-running the lock effect on every parent render.
  const handlers = useRef({ onClose, ...keys });
  handlers.current = { onClose, ...keys };

  useEffect(() => {
    if (!isOpen) return;
    const me = {};
    stack.push(me);
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (stack[stack.length - 1] !== me) return;
      const h = handlers.current;
      if (e.key === 'Escape') h.onClose();
      if (e.key === 'ArrowLeft') h.onPrev?.();
      if (e.key === 'ArrowRight') h.onNext?.();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      stack.splice(stack.indexOf(me), 1);
      if (stack.length === 0) document.body.style.overflow = '';
    };
  }, [isOpen]);
}
