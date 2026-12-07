'use client';

import { useEffect, useRef, useState } from 'react';

const GAP = 10;
const SCREEN_MARGIN = 12;

// Posiciona a janela alinhada à direita do botão, abaixo dele, ou acima se não couber.
// `height` é a altura aproximada da janela, usada só para decidir esse lado.
function placePanel(trigger: HTMLElement, panel: HTMLElement, width: number, height: number) {
  const bounds = trigger.getBoundingClientRect();
  const screenWidth = document.documentElement.clientWidth;
  const screenHeight = window.innerHeight;
  const panelWidth = Math.min(width, screenWidth - SCREEN_MARGIN * 2);
  const left = Math.min(
    Math.max(bounds.right - panelWidth, SCREEN_MARGIN),
    screenWidth - panelWidth - SCREEN_MARGIN,
  );
  const fitsBelow = bounds.bottom + GAP + height <= screenHeight;
  const opensUp = !fitsBelow && bounds.top > height;

  panel.style.width = `${panelWidth}px`;
  panel.style.left = `${left}px`;
  panel.style.top = opensUp ? 'auto' : `${bounds.bottom + GAP}px`;
  panel.style.bottom = opensUp ? `${screenHeight - bounds.top + GAP}px` : 'auto';
}

// Janela flutuante presa a um botão, feita com o popover nativo: fica acima de tudo e já fecha
// com um clique fora ou com a tecla Esc. Usada pelo "Fale conosco" e pelo calendário.
export function useFloatingPanel(width: number, height: number) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  const place = () => {
    if (triggerRef.current && panelRef.current) {
      placePanel(triggerRef.current, panelRef.current, width, height);
    }
  };

  // Aberta, a janela acompanha o botão; se ele sair de cena (menu do celular), ela fecha.
  useEffect(() => {
    if (!open) return;

    const onViewportChange = () => {
      const trigger = triggerRef.current;
      const panel = panelRef.current;
      if (!trigger || !panel) return;

      if (trigger.getClientRects().length) placePanel(trigger, panel, width, height);
      else panel.hidePopover();
    };

    window.addEventListener('scroll', onViewportChange, { passive: true });
    window.addEventListener('resize', onViewportChange);

    return () => {
      window.removeEventListener('scroll', onViewportChange);
      window.removeEventListener('resize', onViewportChange);
    };
  }, [open, width, height]);

  return {
    triggerRef,
    panelRef,
    open,
    close: () => panelRef.current?.hidePopover(),
    // Espalhe na janela: posiciona antes de abrir e guarda o estado.
    panelEvents: {
      onBeforeToggle: (event: { newState: string }) => {
        if (event.newState === 'open') place();
      },
      onToggle: (event: { newState: string }) => setOpen(event.newState === 'open'),
    },
  };
}
