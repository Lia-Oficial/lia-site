'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

// Links para seções da mesma página (ex.: "/#sobre") só rolam até a seção, sem mudar a URL.
// Vindo de outra página, a navegação usa o "#" para chegar à seção e depois ele sai do endereço:
// a URL fica sempre limpa, como a da própria página.
export default function SectionLinks() {
  const pathname = usePathname();

  useEffect(() => {
    // Captura no documento: roda antes do <Link>, que respeita o preventDefault e não navega.
    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      const anchor = (event.target as Element | null)?.closest('a');
      if (!anchor || anchor.target === '_blank') return;

      const url = new URL(anchor.href, window.location.href);
      if (!url.hash || url.origin !== window.location.origin) return;
      if (url.pathname !== window.location.pathname) return;

      const section = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!section) return;

      event.preventDefault();
      section.scrollIntoView();
    };

    document.addEventListener('click', onClick, true);

    return () => document.removeEventListener('click', onClick, true);
  }, []);

  // Tira o "#..." da URL depois que a página já chegou à seção.
  useEffect(() => {
    const clearHash = () => {
      if (!window.location.hash) return;

      const { pathname: path, search } = window.location;
      window.history.replaceState(window.history.state, '', path + search);
    };

    const timer = window.setTimeout(clearHash, 400);
    window.addEventListener('hashchange', clearHash);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('hashchange', clearHash);
    };
  }, [pathname]);

  return null;
}
