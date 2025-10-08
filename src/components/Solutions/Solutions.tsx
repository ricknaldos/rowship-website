'use client';

import { useState, useEffect } from 'react';
import SolutionsUI from './SolutionsUI';
import { SolutionsContainerProps } from './Solutions.d';

export default function Solutions({ className }: SolutionsContainerProps) {
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [showCustomCursor, setShowCustomCursor] = useState(false);

  useEffect(() => {
    setShowCustomCursor(true);

    const handleMouseMove = (e: MouseEvent) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };

    document.addEventListener('mousemove', handleMouseMove);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Mock data for Solutions with improved structure
  const solutionsData = {
    title: 'Engineering solutions',
    description: 'Building the future of decentralized technology',
    services: [
      {
        name: 'Full-Stack Development',
        description: 'Complete end-to-end delivery: smart contracts, frontend, backend, and design. One team, full ownership.',
      },
      {
        name: 'DeFi Strategy & Deployment',
        description: 'Deep DeFi expertise with our own capital on the line. Custom strategies and protocol design from practitioners.',
      },
      {
        name: 'Security & Audits',
        description: 'Previous auditors on our team. Frequently ship production code with zero hacks or security incidents.',
      },
      {
        name: 'Avalanche L1 Expertise',
        description: 'One of the few teams with production Avalanche L1 launch experience. We know the full process and gotchas.',
      },
      {
        name: 'Liquidity Architecture',
        description: 'Capital-efficient pools and yield strategies engineered from real trading experience.',
      },
      {
        name: 'White Glove Service',
        description: 'We cost more than many teams, but less headache and a better product make us worth it.',
      },
    ],
  };

  return (
    <SolutionsUI
      solutions={solutionsData}
      className={className}
      cursorPosition={cursorPosition}
      showCustomCursor={showCustomCursor}
    />
  );
}
