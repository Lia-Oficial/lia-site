'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLayoutEffect, useRef, useState } from 'react';

import { ArrowIcon } from '@/components/ui/Icons';
import { projects } from '@/data/projects';
import { asset } from '@/lib/asset';

import styles from './ProjectShowcase.module.css';

// Palavra decorativa repetida em contorno no fundo do painel, atrás da lista e da imagem.
const BACKGROUND_WORD = 'INTELIGÊNCIA';
const BACKGROUND_LINES = 5;

// No computador: lista dos projetos à esquerda e o escolhido em destaque à direita, numa tela só.
// Em telas menores a lista some e os projetos aparecem em sequência, cada um com imagem e texto.
export default function ProjectShowcase() {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  // Um único destaque desliza até o projeto escolhido, em vez de cada item acender sozinho.
  useLayoutEffect(() => {
    const list = listRef.current;
    const indicator = indicatorRef.current;
    if (!list || !indicator) return;

    const place = () => {
      const item = list.querySelectorAll<HTMLElement>('button')[active];
      if (!item) return;
      indicator.style.setProperty('--y', `${item.offsetTop}px`);
      indicator.style.setProperty('--h', `${item.offsetHeight}px`);
      indicator.dataset.ready = 'true';
    };

    place();
    const observer = new ResizeObserver(place);
    observer.observe(list);

    return () => observer.disconnect();
  }, [active]);

  return (
    <div className={`${styles.stage} reveal`}>
      <span className={styles.glow} aria-hidden="true" />
      <span className={styles.glowTop} aria-hidden="true" />

      <div className={styles.word} aria-hidden="true">
        {Array.from({ length: BACKGROUND_LINES }, (_, line) => (
          <span key={line} className={styles.wordLine}>
            {BACKGROUND_WORD}
          </span>
        ))}
      </div>

      <div ref={listRef} className={styles.list}>
        <span ref={indicatorRef} className={styles.indicator} aria-hidden="true" />
        <ol className={styles.items} aria-label="Escolha um projeto">
          {projects.map((project, index) => (
            <li key={project.slug}>
              <button
                type="button"
                className={`${styles.item} ${index === active ? styles.itemActive : ''}`}
                aria-controls={`destaque-${project.slug}`}
                aria-pressed={index === active}
                onClick={() => setActive(index)}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
              >
                <span className={styles.itemNumber}>0{index + 1}</span>
                <span className={styles.itemText}>
                  <span className={styles.itemName}>{project.title}</span>
                  <span className={styles.itemArea}>{project.areas[0]}</span>
                </span>
                <ArrowIcon className={styles.itemArrow} />
              </button>
            </li>
          ))}
        </ol>
      </div>

      <ol className={styles.slides}>
        {projects.map((project, index) => (
          <li
            key={project.slug}
            id={`destaque-${project.slug}`}
            className={`${styles.slide} ${index === active ? styles.slideActive : ''}`}
          >
            <div className={styles.frame}>
              <Image
                src={asset(project.image)}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 860px) 90vw, (max-width: 1240px) 55vw, 680px"
              />
            </div>

            <div className={styles.copy}>
              <p className={styles.question}>{project.question}</p>
              <h3 className={styles.name}>{project.title}</h3>
              <p className={styles.summary}>{project.description[0]}</p>
              <Link
                href={`/projetos/${project.slug}`}
                className={`btn btn-panel ${styles.link}`}
                aria-label={`Ver projeto ${project.title}`}
              >
                Ver projeto
                <ArrowIcon />
              </Link>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
