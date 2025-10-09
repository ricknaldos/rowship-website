import clsx from "clsx";
import { forwardRef } from "react";
import Link from "next/link";
import styles from "./MainBanner.module.scss";
import { MainBannerUIProps } from "./MainBanner.d";
import KPIs from "@/components/KPIs/KPIs";
import Partners from "@/components/Partners/Partners";

const MainBannerUI = forwardRef<HTMLElement, MainBannerUIProps>(
  (
    {
      headerRef,
      cursorPosition,
      showCustomCursor,
      isOverHeader,
      overlayOpacity,
      onMouseMove,
      onMouseEnter,
      onMouseLeave,
      onBookCallClick,
      onCostClick,
      className,
    },
    ref
  ) => {
    return (
      <section
        ref={ref}
        className={clsx(styles["main-banner"], className)}
        style={{ cursor: showCustomCursor ? 'none' : 'auto' }}
        onMouseMove={onMouseMove}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        aria-label="Main banner"
      >
      {/* Header - First section at top with centered logo */}
      <div ref={headerRef} className={styles["main-banner__header"]}>
        <p className={styles["main-banner__copyright"]}>© 2025 Rowship inc.</p>

        {/* Centered Logo */}
        <div className={styles["main-banner__logo"]}>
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
        </div>

        {/* Mobile Telegram Link */}
        <Link href="https://t.me/DanielTKilleen" target="_blank" rel="noopener noreferrer" className={styles["main-banner__mobile-link"]}>
          Telegram
        </Link>

        <div className={styles["main-banner__nav"]}>
          <div className={styles["main-banner__nav-group"]}>
            <Link href="/solutions">
              <p>Solutions</p>
            </Link>
            <Link href="/projects">
              <p>Projects</p>
            </Link>
          </div>
          <div className={styles["main-banner__nav-group"]}>
            <Link href="/careers">
              <p>Career</p>
            </Link>
            <p onClick={onCostClick}>Cost</p>
          </div>
          <div className={styles["main-banner__nav-group"]}>
            <Link href="https://t.me/DanielTKilleen" target="_blank" rel="noopener noreferrer">
              <p>Telegram</p>
            </Link>
          </div>
        </div>

      </div>

      {/* Mobile Tab Bar - Fixed at bottom on mobile only */}
      <div className={styles["main-banner__tab-bar-wrapper"]}>
        <nav className={styles["main-banner__tab-bar"]}>
          <Link
            href="/"
            className={clsx(styles["main-banner__tab-bar-item"], styles["main-banner__tab-bar-item--active"])}
          >
            <div className={styles["main-banner__tab-bar-icon"]}>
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
            className={styles["main-banner__tab-bar-item"]}
          >
            <div className={styles["main-banner__tab-bar-icon"]}>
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
            className={styles["main-banner__tab-bar-item"]}
          >
            <div className={styles["main-banner__tab-bar-icon"]}>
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
            className={styles["main-banner__tab-bar-item"]}
          >
            <div className={styles["main-banner__tab-bar-icon"]}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M5 20 C5 16 8 14 12 14 C16 14 19 16 19 20" stroke="currentColor" strokeWidth="1.5"/>
                <line x1="12" y1="2" x2="12" y2="4" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
            </div>
            <span>Career</span>
          </Link>
          <button
            className={styles["main-banner__tab-bar-item"]}
            onClick={onCostClick}
          >
            <div className={styles["main-banner__tab-bar-icon"]}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M12 7 L12 12 L16 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                <circle cx="12" cy="12" r="1.5" fill="currentColor"/>
              </svg>
            </div>
            <span>Cost</span>
          </button>
        </nav>
        <div className={styles["main-banner__tab-bar-footer"]}>
          <span>Based in Texas</span>
        </div>
      </div>

      {/* Blue Overlay */}
      <div
        className={styles["main-banner__overlay"]}
        style={{ opacity: overlayOpacity }}
      />

      {/* Custom Cursor */}
      {showCustomCursor && (
        <div
          className={clsx(styles["main-banner__custom-cursor"], {
            [styles["main-banner__custom-cursor--small"]]: isOverHeader,
          })}
          style={{
            left: `${cursorPosition.x}px`,
            top: `${cursorPosition.y}px`,
          }}
          onClick={!isOverHeader ? onBookCallClick : undefined}
          role={!isOverHeader ? "button" : undefined}
          tabIndex={!isOverHeader ? 0 : undefined}
          onKeyDown={!isOverHeader ? (e) => {
            if (e.key === "Enter" || e.key === " ") {
              onBookCallClick?.();
            }
          } : undefined}
          aria-label={!isOverHeader ? "Book a call" : undefined}
        >
          {isOverHeader ? (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={styles["main-banner__cursor-circle-small"]}
            >
              <circle cx="12" cy="12" r="12" fill="#0817C6" />
            </svg>
          ) : (
            <>
              <svg
                width="156"
                height="156"
                viewBox="0 0 156 156"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={styles["main-banner__cursor-circle"]}
              >
                <circle cx="78" cy="78" r="78" fill="#0817c6" />
              </svg>
              <span className={styles["main-banner__cursor-text"]}>
                Book a call
              </span>
            </>
          )}
        </div>
      )}

      {/* Main Content Wrapper - matches Figma structure with flex-col and shrink-0 */}
      <div className={styles["main-banner__content-wrapper"]}>
        {/* Hero Section */}
        <div className={styles["main-banner__hero"]}>
          <h1 className={styles["main-banner__heading"]}>
            We <strong>design</strong>, <strong>build</strong>, and support <strong>blockchain</strong> protocols.
          </h1>

          <div className={styles["main-banner__subtitle-wrapper"]}>
            <p className={styles["main-banner__subtitle"]}>
              Paddling Upstream is easier with friends{" "}
            </p>
          </div>
        </div>

        {/* KPIs Section */}
        <KPIs className={styles["main-banner__kpis"]} />

        {/* Partners Section */}
        <Partners className={styles["main-banner__partners"]} />
      </div>

      {/* Footer */}
      <div className={styles["main-banner__footer"]}>
        <div className={styles["main-banner__footer-content"]}>
          <p className={styles["main-banner__footer-text"]}>Based in Texas</p>
        </div>
      </div>
      </section>
    );
  }
);

MainBannerUI.displayName = "MainBannerUI";

export default MainBannerUI;
