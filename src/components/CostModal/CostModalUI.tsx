import clsx from 'clsx';
import styles from './CostModal.module.scss';
import { CostModalUIProps } from './CostModal.d';

export default function CostModalUI({
  isOpen,
  onClose,
  onOverlayClick,
  onKeyDown,
  cursorPosition,
  showCustomCursor,
  className,
}: CostModalUIProps) {
  return (
    <div
      className={clsx(
        styles['cost-modal'],
        {
          [styles['cost-modal--open']]: isOpen,
        },
        className
      )}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cost-modal-title"
      tabIndex={-1}
      onClick={onOverlayClick}
      onKeyDown={onKeyDown}
    >
      {/* Custom Cursor */}
      {showCustomCursor && (
        <div
          className={styles['cost-modal__customCursor']}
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
            className={styles['cost-modal__cursorCircle']}
          >
            <circle cx="12" cy="12" r="12" fill="#0817C6" />
          </svg>
        </div>
      )}

      {/* Overlay backdrop */}
      <div className={styles['cost-modal__overlay']} aria-hidden="true" />

      {/* Modal content */}
      <div className={styles['cost-modal__container']}>
        <div className={styles['cost-modal__content']}>
          {/* Close button */}
          <button
            className={styles['cost-modal__close']}
            onClick={onClose}
            aria-label="Close modal"
            type="button"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M18 6L6 18M6 6L18 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {/* Message */}
          <p className={styles['cost-modal__message']}>
            Our monthly engagement starts at $25k USD per month. Quality engineering for committed on chain protocols only.
          </p>

          {/* CTA Button */}
          <a
            href="https://t.me/DanielTKilleen"
            target="_blank"
            rel="noopener noreferrer"
            className={styles['cost-modal__cta']}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={styles['cost-modal__cta-icon']}
            >
              <path
                d="M2.5 10L17.5 10M17.5 10L10 2.5M17.5 10L10 17.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Let's talk
          </a>
        </div>
      </div>
    </div>
  );
}
