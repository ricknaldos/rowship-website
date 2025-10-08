// Container props interface
export interface SolutionsContainerProps {
  className?: string;
}

// Individual service data structure
export interface Service {
  name: string;
  description: string;
}

// Solutions data structure
export interface SolutionsData {
  title: string;
  description: string;
  services: Service[];
}

// Presentational props interface
export interface SolutionsUIProps {
  solutions: SolutionsData;
  className?: string;
  cursorPosition: { x: number; y: number };
  showCustomCursor: boolean;
}
