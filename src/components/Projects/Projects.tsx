'use client';

import { useState, useEffect } from 'react';
import ProjectsUI from "./ProjectsUI";
import { ProjectsContainerProps, Project } from "./Projects.d";

export default function Projects({ className }: ProjectsContainerProps) {
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [showCustomCursor, setShowCustomCursor] = useState(false);
  const [isHoveringRow, setIsHoveringRow] = useState(false);
  const [isMobile, setIsMobile] = useState(true); // Default to true for SSR

  // Show cursor and track mouse globally
  useEffect(() => {
    const checkIsMobile = () => {
      // Check window width (< 1024px is considered mobile/tablet)
      const isMobileWidth = window.innerWidth < 1024;
      // Check if device has touch capability
      const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      setIsMobile(isMobileWidth || isTouchDevice);
    };

    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);

    // Only show cursor if not mobile
    if (!isMobile) {
      setShowCustomCursor(true);
    }

    const handleMouseMove = (e: MouseEvent) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });

      // Check if hovering over a project row
      const target = e.target as HTMLElement;
      const isOverRow = target.closest('[data-project-row="true"]');
      setIsHoveringRow(!!isOverRow);
    };

    document.addEventListener('mousemove', handleMouseMove);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', checkIsMobile);
    };
  }, [isMobile]);

  // Mock project data for demonstration (simplified)
  // NOTE: Logo paths are placeholders - actual logo files need to be added to /public/images/projects/
  const projects: Project[] = [
    {
      id: "seafi",
      name: "SeaFi",
      category: "DeFi",
      url: "https://seafi.app",
      logo: "/images/projects/seafi-logo.svg",
    },
    {
      id: "mewe",
      name: "MeWe",
      category: "Social",
      url: "https://mewe.com",
      logo: "/images/projects/mewe-logo.svg",
    },
    {
      id: "coqnet",
      name: "COQNET",
      category: "Infrastructure",
      url: "https://coqnet.io",
      logo: "/images/projects/coqnet-logo.svg",
    },
    {
      id: "dremes",
      name: "DREMES",
      category: "DeFi",
      url: "https://dremes.fun",
      logo: "/images/projects/dremes-logo.svg",
    },
    {
      id: "arena",
      name: "arena",
      category: "Trading",
      url: "https://arena.trade",
      logo: "/images/projects/arena-logo.svg",
    },
    {
      id: "gogopool",
      name: "gogopool",
      category: "Liquid Staking",
      url: "https://gogopool.com",
      logo: "/images/projects/gogopool-logo.svg",
    },
    {
      id: "intentloss",
      name: "intentløss",
      category: "Memes",
      url: "https://intentless.xyz/",
      logo: "/images/projects/intentloss-logo.svg",
    },
    {
      id: "percept",
      name: "percept",
      category: "AI",
      url: "https://percept.xyz/",
      logo: "/images/projects/percept-logo.svg",
    },
  ];

  return (
    <ProjectsUI
      projects={projects}
      className={className}
      cursorPosition={cursorPosition}
      showCustomCursor={showCustomCursor}
      isHoveringRow={isHoveringRow}
    />
  );
}
