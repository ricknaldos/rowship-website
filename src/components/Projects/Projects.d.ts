// Individual project data structure (simplified)
export interface Project {
  id: string;
  name: string;
  category: string;
  url: string;
  logo?: string; // Optional: path to project logo image
}

// Container props interface
export interface ProjectsContainerProps {
  className?: string;
}

// Presentational props interface
export interface ProjectsUIProps {
  projects: Project[];
  className?: string;
  cursorPosition: { x: number; y: number };
  showCustomCursor: boolean;
  isHoveringRow: boolean;
}
