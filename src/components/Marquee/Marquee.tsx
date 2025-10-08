"use client";

import MarqueeUI from "./MarqueeUI";
import { MarqueeContainerProps } from "./Marquee.d";

export default function Marquee({ className }: MarqueeContainerProps) {
  // Mock data for demonstration
  const mockData = {
    text: "Paddling's easier with friends.",
    speed: 5, // Animation duration in seconds
  };

  return <MarqueeUI {...mockData} className={className} />;
}
