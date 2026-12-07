import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SITE_LINKS } from '@/shared/lib/constants';
import { FloatingWhatsApp } from '@/shared/ui';
import styles from './LegalPageLayout.module.css';

interface LegalPageLayoutProps {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}

export const LegalPageLayout: React.FC<LegalPageLayoutProps> = ({
  eyebrow,
  title,
  children,
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={`site-container ${styles.headerInner}`}>
          <Link to="/" aria-label="Voltar para a página inicial">
            <img
              src="/logo-aline-barroso.svg"
              alt="Aline Barroso — Advogada"
              className={styles.logo}
            />
          </Link>
          <Link to="/" className={styles.backLink}>
            Voltar ao início
          </Link>
        </div>
      </header>

      <main className={styles.main}>
        <div className={`site-container ${styles.content}`}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1 className={styles.title}>{title}</h1>
          <div className={styles.body}>{children}</div>
        </div>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerLinks}>
          <Link className={styles.footerLink} to="/termos">
            Termos de Uso
          </Link>
          <Link className={styles.footerLink} to="/privacidade">
            Privacidade
          </Link>
          <Link className={styles.footerLink} to="/#contato">
            Contato
          </Link>
          <a
            className={styles.footerLink}
            href={SITE_LINKS.oabSp}
            target="_blank"
            rel="noopener noreferrer"
          >
            OAB/SP
          </a>
        </div>
      </footer>

      <FloatingWhatsApp />
    </div>
  );
};
