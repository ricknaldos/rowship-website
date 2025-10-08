import clsx from 'clsx';
import { forwardRef } from 'react';
import styles from './KPIs.module.scss';
import { KPIsUIProps } from './KPIs.d';

const KPIsUI = forwardRef<HTMLElement, KPIsUIProps>(
  ({ kpis, className }, ref) => {
    return (
      <section ref={ref} className={clsx(styles.kpis, className)}>
        {kpis.map((kpi, index) => (
          <div key={index} className={styles.kpis__item}>
            <div className={styles.kpis__value}>{kpi.value}</div>
            <div className={styles.kpis__label}>{kpi.label}</div>
          </div>
        ))}
      </section>
    );
  }
);

KPIsUI.displayName = 'KPIsUI';

export default KPIsUI;
