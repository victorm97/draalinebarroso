import React from 'react';
import { SITE_LINKS } from '@/shared/lib/constants';
import { WhatsAppIcon } from '@/shared/ui';
import { HERO_NAVIGATION_LINKS } from '../data/landingContent';
import styles from './HeroSection.module.css';

export const HeroSection: React.FC = () => {
  return (
    <section className={styles.section} id="inicio">
      {/* Fundo Desktop */}
      <div className={styles.desktopBg} aria-hidden="true">
        <div className={styles.desktopBgBase} />
        <div className={styles.desktopPhotoWrap}>
          <img
            src="/foto-nova.jpg"
            className={styles.heroPhoto}
            alt="Dra. Aline Barroso"
          />
          <div className={styles.photoGradientRight} />
          <div className={styles.photoGradientBottom} />
        </div>
        <div className={styles.desktopOverlayGradient} />
      </div>

      {/* Hero Mobile (Centralizado com moldura) */}
      <div className={styles.mobileHero}>
        <div className="reveal">
          <img
            alt="Aline Barroso"
            className={styles.mobileLogo}
            src="/logo-aline-barroso.svg"
          />
        </div>

        <div className={`reveal delay-100 ${styles.mobilePhotoGroup}`}>
          <div className={styles.mobileFrameOuter} aria-hidden="true" />
          <div className={styles.mobileFrameInner} aria-hidden="true" />
          <div className={styles.mobilePhotoBox}>
            <img
              src="/foto-nova.jpg"
              className={styles.heroPhoto}
              alt="Dra. Aline Barroso"
            />
          </div>
        </div>

        <div className={`reveal delay-200 ${styles.mobileContent}`}>
          <div className={styles.mobileTextGroup}>
            <h1 className={styles.mobileTitle}>
              Cada demanda merece atenção{' '}
              <span className={styles.accentItalic}>estratégica</span>, clareza
              jurídica e atuação comprometida.
            </h1>
            <p className={styles.mobileSubtitle}>
              Assessoria e consultoria jurídica especializadas em Direito do
              Trabalho, Empresarial e Previdenciário, em Taubaté.
            </p>
          </div>

          <div className={styles.mobileCtaWrap}>
            <a
              href={SITE_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.mobileCta}
            >
              <WhatsAppIcon className={styles.mobileCtaIcon} />
              Falar com a Dra. Aline
            </a>
          </div>

          <nav className={`reveal delay-300 ${styles.mobileNav}`} aria-label="Navegação rápida">
            {HERO_NAVIGATION_LINKS.map((item) => (
              <a key={item.href} className={styles.mobileNavLink} href={item.href}>
                {item.mobileLabel}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Conteúdo Desktop */}
      <div className={`site-container ${styles.desktopContent}`}>
        <div className={`reveal ${styles.desktopStack}`}>
          <nav className={styles.desktopNav} aria-label="Navegação principal">
            {HERO_NAVIGATION_LINKS.map((item) => (
              <a key={item.href} className={styles.desktopNavPill} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <h1 className={styles.desktopTitle}>
            Cada demanda merece atenção{' '}
            <span className={styles.accentItalic}>estratégica</span>, clareza
            jurídica e atuação comprometida.
          </h1>

          <p className={styles.desktopSubtitle}>
            Assessoria e consultoria jurídica especializadas em Direito do
            Trabalho, Empresarial e Previdenciário, em Taubaté.
          </p>

          <div className={styles.desktopCtaWrap}>
            <a
              href={SITE_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.desktopCta}
            >
              <WhatsAppIcon className={styles.desktopCtaIcon} />
              Falar com a Dra. Aline
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
