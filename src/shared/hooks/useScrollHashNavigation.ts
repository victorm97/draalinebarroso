import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Garante rolagem suave até âncoras (#sobre, #contato, etc.) ao navegar entre rotas.
 */
export function useScrollHashNavigation(): void {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    const targetId = hash.replace('#', '');
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash, pathname]);
}
