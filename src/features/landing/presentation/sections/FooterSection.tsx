import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_LINKS } from '@/shared/lib/constants';
import styles from './FooterSection.module.css';

export const FooterSection: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <img
          alt="Aline Barroso — Advogada"
          className={styles.logo}
          height={220}
          loading="lazy"
          src="/logo-aline-barroso.svg"
          width={180}
        />

        <nav className={styles.links} aria-label="Links institucionais">
          <Link className={styles.link} to="/termos">
            Termos de Uso
          </Link>
          <Link className={styles.link} to="/privacidade">
            Privacidade
          </Link>
          <Link className={styles.link} to="/#contato">
            Contato
          </Link>
          <a
            className={styles.link}
            href={SITE_LINKS.oabSp}
            target="_blank"
            rel="noopener noreferrer"
          >
            OAB/SP
          </a>
        </nav>
      </div>
    </footer>
  );
};
