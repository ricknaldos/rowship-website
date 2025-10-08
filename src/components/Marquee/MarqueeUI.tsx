import clsx from 'clsx';
import styles from './Marquee.module.scss';
import { MarqueeUIProps } from './Marquee.d';

export default function MarqueeUI({
  text = "Paddling's easier with friends.",
  speed = 50,
  className,
}: MarqueeUIProps) {
  return (
    <div
      className={clsx(styles['marquee'], className)}
      role="region"
      aria-label="Scrolling text animation"
    >
      <div
        className={styles['marquee__track']}
        style={{
          animationDuration: `${speed}s`,
        }}
      >
        {/* Duplicate text exactly 2 times for seamless infinite loop */}
        <div className={styles['marquee__content']}>
          <p className={styles['marquee__text']}>{text}</p>
        </div>
        <div className={styles['marquee__content']}>
          <p className={styles['marquee__text']} aria-hidden="true">
            {text}
          </p>
        </div>
      </div>
    </div>
  );
}
