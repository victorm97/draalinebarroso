import React from 'react';
import { SITE_LINKS } from '@/shared/lib/constants';
import {
  InstagramIcon,
  MapPinIcon,
  MaterialIcon,
  WhatsAppIcon,
} from '@/shared/ui';
import { CONTACT_DETAILS, OFFICE_ADDRESSES } from '../data/landingContent';
import styles from './ContactSection.module.css';

export const ContactSection: React.FC = () => {
  return (
    <section className={styles.section} id="contato">
      <div className="site-container">
        <div className={`reveal ${styles.header}`}>
          <h2 className={styles.title}>Contato</h2>
          <p className={styles.subtitle}>
            Entre em contato para atendimento jurídico especializado.
          </p>
        </div>

        <div className={styles.grid}>
          {/* Coluna Esquerda: Mapa */}
          <div className={`reveal ${styles.mapWrapper}`}>
            <iframe
              title="Localização do escritório Dra. Aline Barroso em Taubaté"
              src={SITE_LINKS.googleMapsEmbed}
              className={styles.mapFrame}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Coluna Direita: Informações */}
          <div className={`reveal delay-200 ${styles.infoColumn}`}>
            <div className={styles.infoGroups}>
              <div className={styles.infoGroup}>
                <h3 className={styles.groupTitle}>Endereços</h3>
                {OFFICE_ADDRESSES.map((address, index) => (
                  <div
                    key={address.id}
                    className={`${styles.infoRowStart} ${index > 0 ? styles.addressSpacer : ''}`.trim()}
                  >
                    <MaterialIcon
                      name={address.icon}
                      className={styles.addressIcon}
                    />
                    <p className={styles.addressText}>
                      {address.buildingName && (
                        <>
                          <strong>{address.buildingName}</strong>
                          <br />
                        </>
                      )}
                      {address.lines.map((line, lineIndex) => (
                        <React.Fragment key={line}>
                          {line}
                          {lineIndex < address.lines.length - 1 && <br />}
                        </React.Fragment>
                      ))}
                    </p>
                  </div>
                ))}
              </div>

              <div className={`${styles.infoGroup} ${styles.contactGroup}`}>
                <h3 className={styles.groupTitle}>Contato</h3>
                <div className={styles.infoRowCenter}>
                  <MaterialIcon name="mail" className={styles.contactIcon} />
                  <p className={styles.contactText}>{CONTACT_DETAILS.email}</p>
                </div>
                <div className={styles.infoRowCenter}>
                  <MaterialIcon name="call" className={styles.contactIcon} />
                  <p className={styles.contactText}>{CONTACT_DETAILS.phone}</p>
                </div>
              </div>
            </div>

            {/* Redes Sociais */}
            <div className={styles.socials}>
              <a
                href={SITE_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="Instagram Dra. Aline Barroso"
              >
                <InstagramIcon className={styles.socialIcon} />
              </a>
              <a
                href={SITE_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="WhatsApp Dra. Aline Barroso"
              >
                <WhatsAppIcon className={styles.socialIcon} variant="filled" />
              </a>
              <a
                href={SITE_LINKS.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="Localização no Google Maps"
              >
                <MapPinIcon className={styles.socialIcon} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
