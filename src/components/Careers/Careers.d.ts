// Technical challenge interface
export interface TechnicalChallenge {
  context: string;
  objective: string;
  approach: string[];
  considerations: string[];
  deliverables: string[];
  resources: { title: string; url: string }[];
  submissionRequirements: string[];
  timeEstimate: string;
}

// Job position interface
export interface JobPosition {
  id: string;
  title: string;
  location: string;
  type: string;
  description: string;
  requirements: string[];
  niceToHave: string[];
  applyUrl: string;
  technicalChallenge?: TechnicalChallenge;
}

// Container props interface
export interface CareersContainerProps {
  className?: string;
}

// Presentational props interface
export interface CareersUIProps {
  jobs: JobPosition[];
  className?: string;
  cursorPosition: { x: number; y: number };
  showCustomCursor: boolean;
}

// Application form data
export interface ApplicationFormData {
  name: string;
  email: string;
  linkedIn?: string;
  github?: string;
  repositoryUrl: string;
  videoUrl: string;
  additionalNotes?: string;
}
