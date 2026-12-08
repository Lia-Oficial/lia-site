import type { Metadata } from 'next';

import MemberCard from '@/components/team/MemberCard';
import SectionHeader from '@/components/ui/SectionHeader';
import { generalSupervisors, projectOnlyMembers, secretariat, supervisors } from '@/data/members';

import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Equipe',
  description:
    'Conheça a supervisão, a equipe de secretaria da LIA e os integrantes de cada projeto.',
};

export default function TeamPage() {
  return (
    <div className={`container page-enter ${styles.page}`}>
      <SectionHeader
        as="h1"
        eyebrow="Equipe"
        titleId="equipe-titulo"
        title={
          <>
            As pessoas por trás da <em>LIA.</em>
          </>
        }
        description="Da organização da liga ao desenvolvimento dos projetos, conheça quem transforma ideias em prática."
      />

      <section aria-labelledby="supervisao-geral-titulo">
        <h2 id="supervisao-geral-titulo" className={`${styles.groupTitle} reveal`}>
          Supervisão geral das Ligas
        </h2>
        <ul className={`${styles.grid} ${styles.gridFeatured} reveal`}>
          {generalSupervisors.map((member) => (
            <li key={member.id}>
              <MemberCard member={member} />
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.group} aria-labelledby="supervisao-titulo">
        <h2 id="supervisao-titulo" className={`${styles.groupTitle} reveal`}>
          Supervisão
        </h2>
        <ul className={`${styles.grid} ${styles.gridFeatured} reveal`}>
          {supervisors.map((member) => (
            <li key={member.id}>
              <MemberCard member={member} />
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.group} aria-labelledby="secretaria-titulo">
        <h2 id="secretaria-titulo" className={`${styles.groupTitle} reveal`}>
          Equipe de secretaria
        </h2>
        <ul className={`${styles.grid} ${styles.gridFeatured} reveal`}>
          {secretariat.map((member) => (
            <li key={member.id}>
              <MemberCard member={member} showProjects />
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.group} aria-labelledby="integrantes-titulo">
        <h2 id="integrantes-titulo" className={`${styles.groupTitle} reveal`}>
          Integrantes dos projetos
        </h2>
        <ul className={`${styles.grid} reveal`}>
          {projectOnlyMembers.map((member) => (
            <li key={member.id}>
              <MemberCard member={member} showProjects />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
