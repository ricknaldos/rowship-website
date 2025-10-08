// Container props interface
export interface CostModalContainerProps {
  isOpen: boolean;
  onClose: () => void;
  className?: string;
}

// Presentational props interface
export interface CostModalUIProps {
  isOpen: boolean;
  onClose: () => void;
  onOverlayClick: (e: React.MouseEvent<HTMLDivElement>) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => void;
  cursorPosition: { x: number; y: number };
  showCustomCursor: boolean;
  className?: string;
}
