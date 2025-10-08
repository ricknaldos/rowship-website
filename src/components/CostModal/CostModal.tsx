'use client';

import { useState, useEffect, useRef } from 'react';
import CostModalUI from './CostModalUI';
import { CostModalContainerProps } from './CostModal.d';

export default function CostModal({
  isOpen,
  onClose,
  className,
}: CostModalContainerProps) {
  const previouslyFocusedElement = useRef<HTMLElement | null>(null);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [showCustomCursor, setShowCustomCursor] = useState(false);

  // Handle overlay click (close modal when clicking outside content)
  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  // Handle keyboard events (ESC to close)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      onClose();
    }
  };

  // Global mouse move listener for custom cursor
  useEffect(() => {
    if (isOpen) {
      setShowCustomCursor(true);

      const handleMouseMove = (e: MouseEvent) => {
        setCursorPosition({ x: e.clientX, y: e.clientY });
      };

      document.addEventListener('mousemove', handleMouseMove);

      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
      };
    } else {
      setShowCustomCursor(false);
    }
  }, [isOpen]);

  // Focus trap and body scroll lock
  useEffect(() => {
    if (isOpen) {
      // Store currently focused element
      previouslyFocusedElement.current = document.activeElement as HTMLElement;

      // Prevent body scroll
      document.body.style.overflow = 'hidden';

      // Focus the modal container
      const modalElement = document.querySelector(
        '[role="dialog"]'
      ) as HTMLElement;
      if (modalElement) {
        modalElement.focus();
      }
    } else {
      // Restore body scroll
      document.body.style.overflow = '';

      // Restore focus to previously focused element
      if (previouslyFocusedElement.current) {
        previouslyFocusedElement.current.focus();
      }
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <CostModalUI
      isOpen={isOpen}
      onClose={onClose}
      onOverlayClick={handleOverlayClick}
      onKeyDown={handleKeyDown}
      cursorPosition={cursorPosition}
      showCustomCursor={showCustomCursor}
      className={className}
    />
  );
}
