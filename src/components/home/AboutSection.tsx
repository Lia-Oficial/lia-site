import { Fragment } from 'react';

import Orbit from '@/components/ui/Orbit';
import { areas, stats } from '@/data/projects';

import styles from './AboutSection.module.css';

const pillars = [
  {
    title: 'Aprender',
    description:
      'Estudamos Inteligência Artificial em grupo e dividimos o que cada um descobre, indo além do conteúdo da sala de aula.',
  },
  {
    title: 'Construir',
    description:
      'Levamos as ideias para a prática com pesquisas, experimentos e projetos que resolvem problemas reais.',
  },
  {
    title: 'Colaborar',
    description:
      'Juntamos pessoas com interesses parecidos e habilidades diferentes, para que cada projeto cresça com a troca.',
  },
];

// Quantas etiquetas de área vão em cada linha.
const AREAS_PER_ROW = 3;

const numbers = [
  { value: stats.projects, label: 'projetos' },
  { value: stats.people, label: 'integrantes' },
  { value: stats.areas, label: 'áreas de estudo' },
];

export default function AboutSection() {
  return (
    <section id="sobre" className={`section ${styles.section}`} aria-labelledby="sobre-titulo">
      <Orbit className={styles.orbit} />

      <div className={`container ${styles.grid}`}>
        <div className={`${styles.intro} reveal`}>
          <span className="eyebrow">Sobre a LIA</span>
          <h2 id="sobre-titulo" className={styles.title}>
            A teoria é só <em>o ponto de partida.</em>
          </h2>
          <p className={styles.description}>
            A LIA reúne estudantes da Universidade CEUMA com uma curiosidade em comum: entender como
            a Inteligência Artificial funciona e o que dá para construir com ela. Cada projeto
            começa com uma pergunta e ganha forma com o trabalho em equipe.
          </p>

          <dl className={styles.numbers}>
            {numbers.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>

          {/* Responde à pergunta "quais são as áreas?": a lista sai dos próprios projetos. */}
          <ul className={styles.areas} aria-label="Áreas de estudo">
            {areas.map((area, index) => (
              <Fragment key={area}>
                <li>{area}</li>
                {(index + 1) % AREAS_PER_ROW === 0 && index < areas.length - 1 && (
                  <li className={styles.areasBreak} aria-hidden="true" />
                )}
              </Fragment>
            ))}
          </ul>
        </div>

        <ol className={`${styles.pillars} reveal`}>
          {pillars.map((pillar, index) => (
            <li key={pillar.title} className={styles.pillar}>
              <span className={styles.index}>0{index + 1}</span>
              <div>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
