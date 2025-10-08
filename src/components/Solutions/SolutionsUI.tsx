import clsx from 'clsx';
import Link from 'next/link';
import styles from './Solutions.module.scss';
import { SolutionsUIProps } from './Solutions.d';

export default function SolutionsUI({
  solutions,
  className,
  cursorPosition,
  showCustomCursor,
}: SolutionsUIProps) {
  return (
    <section id="solutions" className={clsx(styles.solutions, className)}>
      {/* Custom Cursor */}
      {showCustomCursor && (
        <div
          className={styles.solutions__customCursor}
          style={{
            left: `${cursorPosition.x}px`,
            top: `${cursorPosition.y}px`,
            position: 'fixed',
            pointerEvents: 'none',
          }}
          aria-hidden="true"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={styles.solutions__cursorCircle}
          >
            <circle cx="12" cy="12" r="12" fill="#0817C6" />
          </svg>
        </div>
      )}

      {/* Section Header */}
      <div className={styles.solutions__header}>
        <h2 className={styles.solutions__title}>{solutions.title}</h2>
        <p className={styles.solutions__description}>{solutions.description}</p>
      </div>

      {/* Services Grid */}
      <div className={styles.solutions__grid}>
        {solutions.services.map((service, index) => (
          <div
            key={index}
            className={styles.solutions__serviceCard}
          >
            <div className={styles.solutions__serviceNumber}>
              {String(index + 1).padStart(2, '0')}
            </div>
            <h3 className={styles.solutions__serviceName}>{service.name}</h3>
            <p className={styles.solutions__serviceDescription}>
              {service.description}
            </p>
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <div className={styles.solutions__cta}>
        <Link
          href="https://calendly.com/daniel-rowship/30min"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.solutions__ctaButton}
        >
          <span className={styles.solutions__ctaText}>
            Start your project with us
          </span>
          <svg
            className={styles.solutions__ctaArrow}
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5 12H19M19 12L12 5M19 12L12 19"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>
    </section>
  );
}
