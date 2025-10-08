import clsx from "clsx";
import styles from "./Contact.module.scss";
import { ContactUIProps } from "./Contact.d";

export default function ContactUI({
  className,
  cursorPosition,
  showCustomCursor,
}: ContactUIProps) {
  return (
    <div className={clsx(styles.contact, className)}>
      {/* Custom Cursor */}
      {showCustomCursor && (
        <div
          className={styles.contact__customCursor}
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
            className={styles.contact__cursorCircle}
          >
            <circle cx="12" cy="12" r="12" fill="#0817C6" />
          </svg>
        </div>
      )}

      <div className={styles.contact__title}>
        <p>Let&apos;s talk</p>
      </div>
      <div className={styles.contact__subtitle}>
        <p>
          <span>Send us a </span>
          <a
            href="https://t.me/DanielTKilleen"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.contact__link}
          >
            TG
          </a>
          <span> or </span>
          <a
            href="https://calendly.com/daniel-rowship/30min"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.contact__link}
          >
            Book a call
          </a>
        </p>
      </div>
    </div>
  );
}
