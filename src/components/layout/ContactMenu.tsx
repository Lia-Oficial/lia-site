'use client';

import { useId, type ReactNode } from 'react';

import { ArrowIcon, InstagramIcon, LinkedinIcon, MailIcon } from '@/components/ui/Icons';
import { site } from '@/data/site';

import styles from './ContactMenu.module.css';
import { useFloatingPanel } from './useFloatingPanel';

const options = [
  { label: 'E-mail', detail: site.email, href: site.emailHref, Icon: MailIcon },
  { label: 'Instagram', detail: site.instagramHandle, href: site.instagram, Icon: InstagramIcon },
  { label: 'LinkedIn', detail: site.linkedinName, href: site.linkedin, Icon: LinkedinIcon },
];

const PANEL_WIDTH = 320;
// Altura aproximada da janela: decide se ela abre abaixo ou acima do botão.
const PANEL_HEIGHT = 290;

type ContactMenuProps = {
  className?: string;
  children: ReactNode;
};

// Botão de contato que abre uma janela flutuante com as opções de e-mail, Instagram e LinkedIn.
export default function ContactMenu({ className = '', children }: ContactMenuProps) {
  const panelId = useId();
  const { triggerRef, panelRef, close, panelEvents } = useFloatingPanel(PANEL_WIDTH, PANEL_HEIGHT);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={`btn btn-primary ${className}`}
        popoverTarget={panelId}
      >
        {children}
      </button>

      <div
        ref={panelRef}
        id={panelId}
        popover="auto"
        role="dialog"
        aria-labelledby={`${panelId}-titulo`}
        className={styles.panel}
        {...panelEvents}
      >
        <p id={`${panelId}-titulo`} className={styles.title}>
          Como prefere falar com a LIA?
        </p>

        {options.map(({ label, detail, href, Icon }) => (
          <a
            key={label}
            href={href}
            className={styles.option}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
          >
            <span className={styles.icon}>
              <Icon />
            </span>
            <span className={styles.text}>
              <span className={styles.label}>{label}</span>
              <span className={styles.detail}>{detail}</span>
            </span>
            <ArrowIcon className={styles.arrow} />
          </a>
        ))}
      </div>
    </>
  );
}
