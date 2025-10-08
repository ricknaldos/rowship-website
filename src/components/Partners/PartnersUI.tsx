import clsx from 'clsx';
import Image from 'next/image';
import styles from './Partners.module.scss';
import { PartnersUIProps } from './Partners.d';

export default function PartnersUI({ partners, className }: PartnersUIProps) {
  return (
    <section className={clsx(styles.partners, className)}>
      <h2 className={styles.partners__title}>Built by the team that worked on</h2>

      <div className={styles.partners__logosContainer}>
        {partners.map((partner, index) => (
          <div
            key={index}
            className={styles.partners__logoContainer}
          >
            <Image
              src={partner.logo}
              alt={partner.name}
              width={partner.width}
              height={partner.height}
              className={styles.partners__logo}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
