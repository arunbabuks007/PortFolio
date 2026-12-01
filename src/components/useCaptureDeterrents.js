import { useEffect } from 'react';

export function useCaptureDeterrents(edition) {
  useEffect(() => {
    let timer;
    let overlay;
    const clear = () => {
      window.clearTimeout(timer);
      overlay?.remove();
      overlay = undefined;
    };
    const blur = () => {
      clear();
      overlay = document.createElement('div');
      overlay.setAttribute('aria-hidden', 'true');
      Object.assign(overlay.style, {
        position: 'fixed', inset: '0', backdropFilter: 'blur(25px)',
        zIndex: '9999', pointerEvents: 'none',
      });
      document.body.append(overlay);
      timer = window.setTimeout(clear, 2000);
    };
    const keyDown = (event) => {
      const key = event.key.toLowerCase();
      if (key === 'f12' || (event.ctrlKey && (key === 'u' || (event.shiftKey && ['i', 'j'].includes(key))))) {
        event.preventDefault();
      }
      if (event.ctrlKey && key === 's') {
        event.preventDefault();
        window.alert('Save is disabled.');
      }
    };
    const keyUp = (event) => {
      if (event.key === 'PrintScreen') event.preventDefault();
      if (event.key === 'PrintScreen' || event.metaKey) blur();
    };
    window.addEventListener('keydown', keyDown);
    window.addEventListener('keyup', keyUp);
    return () => {
      window.removeEventListener('keydown', keyDown);
      window.removeEventListener('keyup', keyUp);
      clear();
    };
  }, [edition]);
}
