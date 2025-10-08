// Container props interface
export interface PartnersContainerProps {
  className?: string;
}

// Individual partner data structure
export interface PartnerData {
  name: string;
  logo: string;
  width: number;
  height: number;
}

// Presentational props interface
export interface PartnersUIProps {
  partners: PartnerData[];
  className?: string;
}
