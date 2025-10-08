'use client';

import { useState, useEffect } from 'react';
import ContactUI from "./ContactUI";
import { ContactContainerProps } from "./Contact.d";

export default function Contact({ className }: ContactContainerProps) {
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

  return (
    <ContactUI
      className={className}
      cursorPosition={cursorPosition}
      showCustomCursor={showCustomCursor}
    />
  );
}
