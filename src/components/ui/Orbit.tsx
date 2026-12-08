'use client';

import { useEffect, useRef } from 'react';

import styles from './Orbit.module.css';

// Anéis decorativos de fundo, no traço fino dos círculos das ilustrações dos projetos. Um ponto
// de luz percorre cada anel devagar. O posicionamento fica com quem usa (via className).
// O giro pausa fora da tela: animação parada não custa nada a cada quadro.
export default function Orbit({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const orbit = ref.current;
    if (!orbit) return;

    const observer = new IntersectionObserver(([entry]) => {
      orbit.dataset.paused = String(!entry.isIntersecting);
    });
    observer.observe(orbit);

    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref} className={`${styles.orbit} ${className}`} aria-hidden="true">
      <span className={styles.outer}>
        <span className={styles.node} />
      </span>
      <span className={styles.inner}>
        <span className={`${styles.node} ${styles.nodeBlue}`} />
      </span>
    </span>
  );
}
