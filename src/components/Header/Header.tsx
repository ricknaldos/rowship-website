'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import clsx from 'clsx';
import styles from './Header.module.scss';
import { HeaderProps } from './Header.d';
import CostModal from '@/components/CostModal/CostModal';

export default function Header({ currentPage = 'home', className }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCostModalOpen, setIsCostModalOpen] = useState(false);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const openCostModal = () => {
    setIsCostModalOpen(true);
    closeMobileMenu();
  };

  const closeCostModal = () => {
    setIsCostModalOpen(false);
  };

  return (
    <>
      <header className={clsx(styles.header, className)}>
        <p className={styles.header__copyright}>© 2025 Rowship inc.</p>

        {/* Logo */}
        <Link href="/" className={styles.header__logo}>
          <svg width="68" height="62" viewBox="0 0 68 62" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="18.7471" height="5.33366" transform="matrix(-0.999307 -0.0372209 0.0372628 -0.999305 33.9663 30.5679)" fill="#0817c6"/>
            <rect width="18.7471" height="5.33366" transform="matrix(0.0372209 0.999307 0.999305 -0.0372628 31.0303 27.6318)" fill="url(#paint0_linear_55_316)"/>
            <path d="M15.4307 24.5405L19.2021 28.3119L3.77301 43.741L0.00161925 39.9696L15.4307 24.5405Z" fill="#0817c6"/>
            <path d="M33.2871 42.3965L37.0585 46.1679L21.6295 61.5969L17.8581 57.8255L33.2871 42.3965Z" fill="#0817c6"/>
            <path d="M1.8838 41.8589L5.65535 38.0873L24.0837 56.5157L20.3122 60.2873L1.8838 41.8589Z" fill="#0817c6"/>
            <path d="M59.0576 6.28564L20.9656 44.3776L17.1942 40.6062L55.2862 2.51426L59.0576 6.28564Z" fill="url(#paint1_linear_55_316)"/>
            <rect x="54.0854" y="1.31445" width="8.72762" height="5.33377" transform="rotate(45 54.0854 1.31445)" fill="#0817c6"/>
            <defs>
              <linearGradient id="paint0_linear_55_316" x1="18.7471" y1="2.66683" x2="-5.84401" y2="-8.01584" gradientUnits="userSpaceOnUse">
                <stop offset="0.378496" stopColor="#0817c6"/>
                <stop offset="0.722487" stopColor="#07214c"/>
              </linearGradient>
              <linearGradient id="paint1_linear_55_316" x1="59.6918" y1="1.01011" x2="19.08" y2="42.492" gradientUnits="userSpaceOnUse">
                <stop stopColor="#07214c"/>
                <stop offset="0.25" stopColor="#0817c6"/>
              </linearGradient>
            </defs>
          </svg>
        </Link>

        {/* Mobile Telegram Link */}
        <Link href="https://t.me/DanielTKilleen" target="_blank" rel="noopener noreferrer" className={styles.header__mobileLink}>
          Telegram
        </Link>

        {/* Desktop Navigation */}
        <nav className={styles.header__nav}>
          <div className={styles.header__navGroup}>
            <Link href="/solutions">
              <p className={clsx({ [styles['header__navItem--active']]: currentPage === 'solutions' })}>
                Solutions
              </p>
            </Link>
            <Link href="/projects">
              <p className={clsx({ [styles['header__navItem--active']]: currentPage === 'projects' })}>
                Projects
              </p>
            </Link>
          </div>
          <div className={styles.header__navGroup}>
            <Link href="/careers">
              <p className={clsx({ [styles['header__navItem--active']]: currentPage === 'careers' })}>
                Career
              </p>
            </Link>
            <p onClick={openCostModal}>Cost</p>
          </div>
          <div className={styles.header__navGroup}>
            <Link href="https://t.me/DanielTKilleen" target="_blank" rel="noopener noreferrer">
              <p>
                Telegram
              </p>
            </Link>
          </div>
        </nav>

      </header>

      {/* Mobile Tab Bar - Fixed at bottom on mobile only */}
      <div className={styles.header__tabBarWrapper}>
        <nav className={styles.header__tabBar}>
          <Link
            href="/"
            className={clsx(styles.header__tabBarItem, {
              [styles['header__tabBarItem--active']]: currentPage === 'home',
            })}
          >
            <div className={styles.header__tabBarIcon}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/>
                <circle cx="12" cy="12" r="3" fill="currentColor"/>
                <line x1="12" y1="2" x2="12" y2="6" stroke="currentColor" strokeWidth="1.5"/>
                <line x1="12" y1="18" x2="12" y2="22" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
            </div>
            <span>Home</span>
          </Link>
          <Link
            href="/solutions"
            className={clsx(styles.header__tabBarItem, {
              [styles['header__tabBarItem--active']]: currentPage === 'solutions',
            })}
          >
            <div className={styles.header__tabBarIcon}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <polygon points="12,3 3,8 12,13 21,8" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                <path d="M3 16 L12 21 L21 16" stroke="currentColor" strokeWidth="1.5"/>
                <circle cx="12" cy="12" r="1.5" fill="currentColor"/>
              </svg>
            </div>
            <span>Solutions</span>
          </Link>
          <Link
            href="/projects"
            className={clsx(styles.header__tabBarItem, {
              [styles['header__tabBarItem--active']]: currentPage === 'projects',
            })}
          >
            <div className={styles.header__tabBarIcon}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.5"/>
                <line x1="4" y1="10" x2="20" y2="10" stroke="currentColor" strokeWidth="1.5"/>
                <line x1="10" y1="10" x2="10" y2="20" stroke="currentColor" strokeWidth="1.5"/>
                <circle cx="14" cy="14" r="1.5" fill="currentColor"/>
              </svg>
            </div>
            <span>Projects</span>
          </Link>
          <Link
            href="/careers"
            className={clsx(styles.header__tabBarItem, {
              [styles['header__tabBarItem--active']]: currentPage === 'careers',
            })}
          >
            <div className={styles.header__tabBarIcon}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M5 20 C5 16 8 14 12 14 C16 14 19 16 19 20" stroke="currentColor" strokeWidth="1.5"/>
                <line x1="12" y1="2" x2="12" y2="4" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
            </div>
            <span>Career</span>
          </Link>
          <button
            className={styles.header__tabBarItem}
            onClick={openCostModal}
          >
            <div className={styles.header__tabBarIcon}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M12 7 L12 12 L16 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                <circle cx="12" cy="12" r="1.5" fill="currentColor"/>
              </svg>
            </div>
            <span>Cost</span>
          </button>
        </nav>
        <div className={styles.header__tabBarFooter}>
          <span>Based in Texas and NYC</span>
        </div>
      </div>

      {/* Cost Modal */}
      <CostModal isOpen={isCostModalOpen} onClose={closeCostModal} />
    </>
  );
}
