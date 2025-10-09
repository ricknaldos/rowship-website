'use client';

import { useState, useEffect } from 'react';
import CareersUI from "./CareersUI";
import { CareersContainerProps, JobPosition } from "./Careers.d";

export default function Careers({ className }: CareersContainerProps) {
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [showCustomCursor, setShowCustomCursor] = useState(false);
  const [isMobile, setIsMobile] = useState(true); // Default to true for SSR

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
    };

    document.addEventListener('mousemove', handleMouseMove);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', checkIsMobile);
    };
  }, [isMobile]);
  // Mock job data for demonstration
  const jobs: JobPosition[] = [
    {
      id: "senior-full-stack-engineer",
      title: "Senior Full Stack Engineer",
      location: "Remote",
      type: "Full-time",
      description:
        "We're looking for an experienced full stack engineer to help build and scale our blockchain infrastructure. You'll work on everything from smart contracts to user interfaces, contributing to projects that enable millions in TVL across multiple chains.",
      requirements: [
        "5+ years of professional software engineering experience",
        "Strong proficiency in TypeScript/JavaScript and modern web frameworks (React, Next.js)",
        "Experience with backend technologies (Node.js, databases, APIs)",
        "Familiarity with blockchain technology and Web3 development",
        "Strong problem-solving skills and attention to detail",
        "Excellent communication and collaboration abilities",
      ],
      niceToHave: [
        "Experience with Solidity and smart contract development",
        "Knowledge of DeFi protocols and blockchain infrastructure",
        "Contributions to open-source projects",
        "Experience with cloud infrastructure (AWS, GCP, etc.)",
      ],
      applyUrl: "mailto:careers@rowship.com?subject=Application: Senior Full Stack Engineer",
      technicalChallenge: {
        context: "You're tasked with building an Automated Liquidity Manager (ALM) for Sonic network DEX pools. The ALM should automatically rebalance liquidity positions to maximize fee capture while minimizing impermanent loss.",
        objective: "Create a smart contract and monitoring service that automatically manages concentrated liquidity positions on Sonic network.",
        approach: [
          "Deploy smart contracts on Sonic testnet/mainnet",
          "Build a TypeScript monitoring service that watches pool state",
          "Create a React UI to display ALM status and metrics",
          "Implement automated rebalancing logic based on price movements"
        ],
        considerations: [
          "Gas optimization for frequent rebalancing",
          "Security of automated transactions",
          "Handling edge cases (low liquidity, high volatility)",
          "Real-time data accuracy"
        ],
        deliverables: [
          "Smart contract implementation on Sonic network",
          "TypeScript monitoring/execution service",
          "React UI showing: ALM balance, pool emissions in USD, real-time on-chain data",
          "GitHub repository with complete implementation"
        ],
        resources: [
          { title: "Sonic Network Documentation", url: "https://docs.soniclabs.com/" },
          { title: "Uniswap V3 Concentrated Liquidity", url: "https://docs.uniswap.org/concepts/protocol/concentrated-liquidity" }
        ],
        submissionRequirements: [
          "GitHub repository with complete source code",
          "Video walkthrough (5-10 min) covering: live UI demo, rebalancing transaction, solution architecture, security measures, limitations, future improvements",
          "Do not mock!!! If you need to mock something, reach out to us first"
        ],
        timeEstimate: "3-6 hours for a senior developer"
      }
    },
    {
      id: "defi-quant",
      title: "DeFi Quant",
      location: "Remote",
      type: "Full-time",
      description:
        "Join our team as a DeFi Quant to design and implement quantitative strategies for blockchain protocols. You'll analyze on-chain data, build models, and contribute to the mathematical foundations of our DeFi projects.",
      requirements: [
        "3+ years of experience in quantitative finance, trading, or related field",
        "Strong mathematical and statistical modeling skills",
        "Proficiency in Python and data analysis libraries (pandas, numpy, scipy)",
        "Deep understanding of DeFi protocols (AMMs, lending, derivatives)",
        "Experience analyzing blockchain data and on-chain metrics",
        "Ability to translate complex concepts into actionable strategies",
      ],
      niceToHave: [
        "PhD or Master's in Mathematics, Statistics, Physics, or related field",
        "Experience with MEV, liquidity provision strategies, or risk modeling",
        "Knowledge of Solidity and smart contract interactions",
        "Background in traditional finance or trading firms",
      ],
      applyUrl: "mailto:careers@rowship.com?subject=Application: DeFi Quant",
      technicalChallenge: {
        context: "Develop a quantitative model to optimize liquidity provision strategies across multiple DEX pools on Avalanche and Sonic networks.",
        objective: "Build a data-driven model that identifies optimal liquidity ranges and rebalancing frequencies to maximize returns while managing risk.",
        approach: [
          "Analyze historical pool data to identify patterns",
          "Model impermanent loss vs fee income trade-offs",
          "Develop risk-adjusted return metrics",
          "Create backtesting framework for strategy validation"
        ],
        considerations: [
          "Gas costs impact on profitability",
          "Market regime changes and adaptability",
          "Slippage and MEV considerations",
          "Multi-pool correlation analysis"
        ],
        deliverables: [
          "Jupyter notebook with complete analysis",
          "Python backtesting framework",
          "Strategy performance report with key metrics",
          "Recommendations for production implementation"
        ],
        resources: [
          { title: "DeFi Data Sources", url: "https://thegraph.com/" },
          { title: "Liquidity Provider Returns", url: "https://uniswap.org/blog/fee-returns" }
        ],
        submissionRequirements: [
          "GitHub repository with notebooks and code",
          "Written report (3-5 pages) summarizing findings",
          "Video walkthrough explaining methodology and results"
        ],
        timeEstimate: "4-8 hours for an experienced quant"
      }
    },
  ];

  return (
    <CareersUI
      jobs={jobs}
      className={className}
      cursorPosition={cursorPosition}
      showCustomCursor={showCustomCursor}
    />
  );
}
