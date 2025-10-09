import PartnersUI from './PartnersUI';
import { PartnersContainerProps } from './Partners.d';

export default function Partners({ className }: PartnersContainerProps) {
  // Match Figma node 55:343 exact dimensions
  const partnersData = [
    {
      name: 'Ava Labs',
      logo: '/images/avalabs-logo.jpg',
      width: 140,
      height: 124,
    },
    {
      name: 'Capital One',
      logo: '/images/capitalone-logo.png',
      width: 144,
      height: 72,
    },
    {
      name: 'Wayfair',
      logo: '/images/wayfair-logo.png',
      width: 145,
      height: 72,
    },
  ];

  return <PartnersUI partners={partnersData} className={className} />;
}
