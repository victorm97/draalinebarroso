import React from 'react';
import { MaterialIcon } from '@/shared/ui';
import { FAQ_ITEMS } from '../data/landingContent';
import styles from './FaqSection.module.css';

export const FaqSection: React.FC = () => {
  return (
    <section id="duvidas" className={styles.section}>
      <div className="site-container">
        <div className={`reveal ${styles.header}`}>
          <p className={styles.eyebrow}>FAQ</p>
          <h2 className={styles.title}>Dúvidas Frequentes</h2>
        </div>

        <div className={styles.list}>
          {FAQ_ITEMS.map((item) => (
            <div
              key={item.id}
              className={`reveal ${item.delayClass}`.trim()}
            >
              <div className={styles.item}>
                <details className={styles.details}>
                  <summary className={styles.summary}>
                    <h3 className={styles.question}>{item.question}</h3>
                    <MaterialIcon name="expand_more" className={styles.chevron} />
                  </summary>
                  <div className={styles.answer}>{item.answer}</div>
                </details>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
