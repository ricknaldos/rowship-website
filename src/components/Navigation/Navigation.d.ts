// Container props interface
export interface NavigationContainerProps {
  className?: string;
}

// Presentational props interface
export interface NavigationUIProps {
  isScrolled: boolean;
  onCostClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  currentPath: string;
  className?: string;
}
