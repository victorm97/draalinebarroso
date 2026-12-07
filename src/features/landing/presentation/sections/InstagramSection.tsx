import React, { useEffect } from 'react';
import { SITE_LINKS } from '@/shared/lib/constants';
import styles from './InstagramSection.module.css';

export const InstagramSection: React.FC = () => {
  useEffect(() => {
    const existingScript = document.querySelector<HTMLScriptElement>(
      `script[src="${SITE_LINKS.elfsightScriptUrl}"]`,
    );

    if (existingScript) return;

    const script = document.createElement('script');
    script.src = SITE_LINKS.elfsightScriptUrl;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <section className={styles.section} id="instagram">
      <div className={`site-container ${styles.container}`}>
        <p className={`reveal ${styles.eyebrow}`}>Acompanhe no Instagram</p>
        <div
          className={SITE_LINKS.elfsightAppClass}
          data-elfsight-app-lazy=""
        />
      </div>
    </section>
  );
};
