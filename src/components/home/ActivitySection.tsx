import Image from 'next/image';

import ExpandableCard from '@/components/ui/ExpandableCard';
import SectionHeader from '@/components/ui/SectionHeader';
import { activities } from '@/data/activities';
import { CALENDAR_PANEL_ID } from '@/data/calendar';
import { asset } from '@/lib/asset';

import styles from './ActivitySection.module.css';

// Logo depois do "Sobre": mostra que a liga se encontra de verdade, toda semana.
export default function ActivitySection() {
  return (
    <section className={`section ${styles.section}`} aria-labelledby="atividades-titulo">
      <span className={styles.glow} aria-hidden="true" />

      <div className="container">
        <SectionHeader
          eyebrow="Encontros e eventos"
          titleId="atividades-titulo"
          title={
            <>
              A LIA em <em>movimento.</em>
            </>
          }
          description="Toda semana a liga se reúne para estudar e tocar os projetos. Abaixo, um pouco de como são esses encontros e dos eventos que vêm pela frente."
          action={{ label: 'Ver calendário', popoverTarget: CALENDAR_PANEL_ID }}
        />

        <ul className={`${styles.grid} reveal`}>
          {activities.map((activity) => (
            <li key={activity.title}>
              <ExpandableCard className={styles.card}>
                <div className={styles.media}>
                  <Image
                    src={asset(activity.image)}
                    alt={activity.imageAlt}
                    fill
                    sizes="(max-width: 760px) 90vw, 560px"
                  />
                </div>
                <div className={styles.body}>
                  <span className={styles.kind}>{activity.kind}</span>
                  <h3 className={styles.title}>{activity.title}</h3>
                  <p className={styles.description}>{activity.description}</p>
                  <p className={styles.meta}>{activity.meta}</p>
                </div>
              </ExpandableCard>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
