import styles from './Orbit.module.css';

// Anéis decorativos de fundo, no traço fino dos círculos das ilustrações dos projetos. Um ponto
// de luz percorre cada anel devagar. O posicionamento fica com quem usa (via className).
export default function Orbit({ className = '' }: { className?: string }) {
  return (
    <span className={`${styles.orbit} ${className}`} aria-hidden="true">
      <span className={styles.outer}>
        <span className={styles.node} />
      </span>
      <span className={styles.inner}>
        <span className={`${styles.node} ${styles.nodeBlue}`} />
      </span>
    </span>
  );
}
