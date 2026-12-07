import React from 'react';
import { MaterialIcon } from '@/shared/ui';
import { PRACTICE_AREAS } from '../data/landingContent';
import styles from './PracticeAreasSection.module.css';

export const PracticeAreasSection: React.FC = () => {
  return (
    <section className={styles.section} id="atuacao">
      <div className="site-container">
        <div className={`reveal ${styles.header}`}>
          <p className={styles.eyebrow}>Áreas de Atuação</p>
          <h2 className={styles.title}>
            Expertise técnica voltada para soluções eficientes
          </h2>
        </div>

        <div className={styles.grid}>
          {PRACTICE_AREAS.map((area) => (
            <div
              key={area.id}
              className={`reveal ${area.delayClass} ${styles.cardReveal}`.trim()}
            >
              <article className={styles.card}>
                <div className={styles.watermark} aria-hidden="true">
                  <MaterialIcon name={area.icon} className={styles.watermarkIcon} />
                </div>

                <MaterialIcon name={area.icon} className={styles.icon} />
                <h3 className={styles.cardTitle}>{area.title}</h3>
                <p className={styles.cardDescription}>{area.description}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
