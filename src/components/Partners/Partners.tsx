import PartnersUI from './PartnersUI';
import { PartnersContainerProps } from './Partners.d';

export default function Partners({ className }: PartnersContainerProps) {
  // Match Figma node 55:343 exact dimensions
  const partnersData = [
    {
      name: 'Ava Labs',
      logo: '/images/avalabs-logo.jpg',
      width: 68,
      height: 62,
    },
    {
      name: 'Capital One',
      logo: '/images/capitalone-logo.png',
      width: 105,
      height: 56,
    },
    {
      name: 'Wayfair',
      logo: '/images/wayfair-logo.png',
      width: 157,
      height: 76,
    },
  ];

  return <PartnersUI partners={partnersData} className={className} />;
}
