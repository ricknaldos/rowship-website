'use client';

import { useState, useEffect, useRef } from 'react';
import MainBannerUI from './MainBannerUI';
import CostModal from '@/components/CostModal/CostModal';
import { MainBannerContainerProps } from './MainBanner.d';

export default function MainBanner({ className }: MainBannerContainerProps) {
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [showCustomCursor, setShowCustomCursor] = useState(false);
  const [isOverHeader, setIsOverHeader] = useState(false);
  const [overlayOpacity, setOverlayOpacity] = useState(0);
  const [isCostModalOpen, setIsCostModalOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(true); // Default to true for SSR
  const bannerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  // Detect if device is mobile on mount
  useEffect(() => {
    const checkIsMobile = () => {
      // Check window width (< 1024px is considered mobile/tablet)
      const isMobileWidth = window.innerWidth < 1024;
      // Check if device has touch capability
      const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      setIsMobile(isMobileWidth || isTouchDevice);
    };

    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  // Track mouse position for custom cursor
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCursorPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });

    // Check if cursor is over header
    if (headerRef.current) {
      const headerRect = headerRef.current.getBoundingClientRect();
      const isOver =
        e.clientX >= headerRect.left &&
        e.clientX <= headerRect.right &&
        e.clientY >= headerRect.top &&
        e.clientY <= headerRect.bottom;
      setIsOverHeader(isOver);
    }
  };

  // Show custom cursor when entering the component
  const handleMouseEnter = () => {
    setShowCustomCursor(true);
  };

  // Hide custom cursor when leaving the component
  const handleMouseLeave = () => {
    setShowCustomCursor(false);
  };

  // Handle book a call click - redirect to Telegram
  const handleBookCallClick = () => {
    window.open('https://t.me/DanielTKilleen', '_blank', 'noopener,noreferrer');
  };

  // Open cost modal
  const openCostModal = () => {
    setIsCostModalOpen(true);
  };

  // Close cost modal
  const closeCostModal = () => {
    setIsCostModalOpen(false);
  };

  // Handle scroll to update overlay opacity
  useEffect(() => {
    const handleScroll = () => {
      if (!bannerRef.current) return;

      const bannerHeight = bannerRef.current.offsetHeight;
      const scrollY = window.scrollY;

      // Calculate opacity based on scroll position
      // opacity = scrollY / bannerHeight
      // When scrollY = 0, opacity = 0
      // When scrollY = bannerHeight, opacity = 1
      const opacity = Math.min(1, scrollY / bannerHeight);
      setOverlayOpacity(opacity);
    };

    handleScroll(); // Initial calculation
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <MainBannerUI
        ref={bannerRef}
        headerRef={headerRef}
        cursorPosition={cursorPosition}
        showCustomCursor={showCustomCursor && !isMobile}
        isOverHeader={isOverHeader}
        overlayOpacity={overlayOpacity}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onBookCallClick={handleBookCallClick}
        onCostClick={openCostModal}
        className={className}
      />
      <CostModal isOpen={isCostModalOpen} onClose={closeCostModal} />
    </>
  );
}
