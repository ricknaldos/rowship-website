'use client';

import { useState, useEffect, useRef } from 'react';
import KPIsUI from './KPIsUI';
import { KPIsContainerProps } from './KPIs.d';

// KPI data with numeric values for animation (moved outside component to avoid re-creation)
const kpisData = [
  {
    value: '$100MM+',
    numericValue: 100,
    suffix: 'MM+',
    prefix: '$',
    label: 'Total value locked enabled',
  },
  {
    value: '$1B+',
    numericValue: 1,
    suffix: 'B+',
    prefix: '$',
    label: 'Total volume enabled',
  },
  {
    value: '9',
    numericValue: 9,
    suffix: '',
    prefix: '',
    label: 'Chains actively supported',
  },
];

export default function KPIs({ className }: KPIsContainerProps) {
  const [hasAnimated, setHasAnimated] = useState(false);
  const [animatedValues, setAnimatedValues] = useState([0, 0, 0]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const currentRef = sectionRef.current;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);

            // Animate each KPI
            kpisData.forEach((kpi, index) => {
              const duration = 2000; // 2 seconds
              const steps = 60;
              const increment = kpi.numericValue / steps;
              let currentStep = 0;

              const timer = setInterval(() => {
                currentStep++;
                const newValue = Math.min(
                  currentStep * increment,
                  kpi.numericValue
                );

                setAnimatedValues((prev) => {
                  const updated = [...prev];
                  updated[index] = newValue;
                  return updated;
                });

                if (currentStep >= steps) {
                  clearInterval(timer);
                }
              }, duration / steps);
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [hasAnimated]);

  // Format displayed values
  const displayedKpis = kpisData.map((kpi, index) => ({
    value: hasAnimated
      ? `${kpi.prefix}${Math.round(animatedValues[index])}${kpi.suffix}`
      : `${kpi.prefix}0${kpi.suffix}`,
    label: kpi.label,
  }));

  return <KPIsUI ref={sectionRef} kpis={displayedKpis} className={className} />;
}
