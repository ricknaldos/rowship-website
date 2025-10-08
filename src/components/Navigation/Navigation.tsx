'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import NavigationUI from './NavigationUI';
import CostModal from '../CostModal/CostModal';
import { NavigationContainerProps } from './Navigation.d';

export default function Navigation({ className }: NavigationContainerProps) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isCostModalOpen, setIsCostModalOpen] = useState(false);

  // Pages where navigation should always be in scrolled state
  const alwaysScrolledPages = ['/projects', '/contact'];
  const shouldAlwaysBeScrolled = alwaysScrolledPages.includes(pathname);

  // Reset scroll state when pathname changes
  useEffect(() => {
    if (shouldAlwaysBeScrolled) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  }, [pathname, shouldAlwaysBeScrolled]);

  useEffect(() => {
    // If on a page that should always show scrolled state, skip scroll listener
    if (shouldAlwaysBeScrolled) {
      return;
    }

    const handleScroll = () => {
      // Find MainBanner element
      const mainBanner = document.querySelector('[aria-label="Main banner"]');

      if (mainBanner) {
        const bannerHeight = (mainBanner as HTMLElement).clientHeight;
        const scrollPosition = window.scrollY;
        const shouldBeScrolled = scrollPosition >= bannerHeight;

        // Update scroll state
        if (shouldBeScrolled !== isScrolled) {
          setIsScrolled(shouldBeScrolled);
        }
      } else {
        // Fallback to 50px if MainBanner not found
        const shouldBeScrolled = window.scrollY > 50;
        if (shouldBeScrolled !== isScrolled) {
          setIsScrolled(shouldBeScrolled);
        }
      }
    };

    // Check initial scroll position after a delay to ensure DOM is ready
    setTimeout(handleScroll, 100);

    // Add scroll event listener
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    // Cleanup
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [isScrolled, shouldAlwaysBeScrolled]);

  // Handle opening cost modal
  const handleCostClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsCostModalOpen(true);
  };

  // Handle closing cost modal
  const handleCloseCostModal = () => {
    setIsCostModalOpen(false);
  };

  return (
    <>
      <NavigationUI
        isScrolled={isScrolled}
        onCostClick={handleCostClick}
        currentPath={pathname}
        className={className}
      />
      <CostModal isOpen={isCostModalOpen} onClose={handleCloseCostModal} />
    </>
  );
}
