import React from 'react';
import { ABOUT_PARAGRAPHS } from '../data/landingContent';
import styles from './AboutSection.module.css';

export const AboutSection: React.FC = () => {
  return (
    <section className={styles.section} id="sobre">
      <div className={`site-container ${styles.grid}`}>
        <div className={`reveal ${styles.photoColumn}`}>
          <div className={styles.decorativeBorder} aria-hidden="true" />
          <div className={styles.photoFrame}>
            <img
              className={styles.photo}
              alt="Dra. Aline Barroso"
              src="/dra-aline-sobre.jpg"
            />
          </div>
        </div>

        <div className={`reveal delay-200 ${styles.contentColumn}`}>
          <p className={styles.eyebrow}>Trajetória e Propósito</p>
          <h2 className={styles.title}>
            Dra. Aline Barroso
            <br />
            <span className={styles.oab}>OAB/SP 498.466</span>
          </h2>
          <div className={styles.paragraphs}>
            {ABOUT_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
