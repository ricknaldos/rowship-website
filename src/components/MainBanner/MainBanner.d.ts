// Container props interface
export interface MainBannerContainerProps {
  className?: string;
}

// Presentational props interface
export interface MainBannerUIProps {
  headerRef: React.RefObject<HTMLDivElement | null>;
  cursorPosition: { x: number; y: number };
  showCustomCursor: boolean;
  isOverHeader: boolean;
  overlayOpacity: number;
  onMouseMove: (e: React.MouseEvent<HTMLElement>) => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onBookCallClick?: () => void;
  onCostClick: () => void;
  className?: string;
}
