import React, { useEffect, useState } from 'react';
import { SITE_LINKS } from '@/shared/lib/constants';
import { WhatsAppIcon } from '../SocialIcons/WhatsAppIcon';
import styles from './FloatingWhatsApp.module.css';

export const FloatingWhatsApp: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = (): void => {
      setIsScrolled(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <a
      href={SITE_LINKS.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      id="whatsapp-button"
      className={`${styles.button} ${isScrolled ? styles.active : ''}`}
      aria-label="Falar pelo WhatsApp"
    >
      <WhatsAppIcon className={styles.icon} />
    </a>
  );
};
