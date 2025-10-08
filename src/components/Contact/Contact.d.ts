// Container props interface
export interface ContactContainerProps {
  className?: string;
}

// Presentational props interface
export interface ContactUIProps {
  className?: string;
  cursorPosition: { x: number; y: number };
  showCustomCursor: boolean;
}
