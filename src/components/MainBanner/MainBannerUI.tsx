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
              <svg width="24" height="24" viewBox="0 0 42.44 50.72" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g>
                  <path d="M24.12,36.64c-10.1,0-18.32-8.21-18.32-18.31S14.02,0,24.12,0s18.31,8.22,18.31,18.32-8.22,18.31-18.31,18.31ZM24.12,2.32c-8.82,0-16,7.18-16,16.01s7.18,15.99,16,15.99,15.99-7.17,15.99-15.99S32.94,2.32,24.12,2.32Z" fill="currentColor"/>
                  <g>
                    <path d="M26.09,45.64h-14.23c-.64,0-1.16-.52-1.16-1.16s.52-1.16,1.16-1.16h14.23c1.45,0,4.19-2.05,6.95-5.23,3.03-3.48,4.53-6.41,4.69-7.4-1.06-.31-2.38.68-4.4,3.3-.6.77-1.28,1.66-2.08,2.5v.02l-.27.32c-.07.08-1.56,1.86-4.09,2.55-.55.16-1.14.26-1.76.28-2.25.16-6.03,0-6.21-.01l.05-2.32,5.92.02s.1,0,.15,0c.24-.02.45-.04.62-.07.14-.02.28-.05.41-.08,1.06-.27,1.98-.88,2.81-1.62-.07-.29-.2-.44-.3-.53-.78-.68-2.84-.41-3.95-.26-.5.06-.88.07-1.17.11-2.46-.03-4.05-.53-5.45-.97-1.45-.46-2.49-.79-4.19-.5-1.16.2-3.9,2.38-5.48,3.86-.46.43-1.21.42-1.64-.05-.44-.47-.41-1.2.05-1.64.72-.67,4.43-4.05,6.67-4.45,2.24-.39,3.72.08,5.29.57,1.31.41,2.66.84,4.78.86.26.06.48-.04.84-.09,1.57-.21,4.21-.55,5.78.82.14.13.3.29.44.48.3-.37.58-.73.85-1.07,1.49-1.94,4.4-5.7,7.71-3.94.49.26,1.25.95.83,2.66-1,4.02-9.16,14.22-13.85,14.22Z" fill="currentColor"/>
                  </g>
                  <g>
                    <path d="M8.75,50.72c-.73,0-1.41-.4-1.79-1.03L.27,37.92c-.56-.99-.21-2.24.77-2.8l3.56-2.03c.94-.54,2.26-.2,2.81.76l6.69,11.77c.27.47.34,1.03.2,1.56-.15.53-.5.97-.97,1.24l-3.56,2.02c-.31.18-.66.27-1.02.27ZM2.42,37.01l6.43,11.3,3.11-1.77-6.42-11.3-3.11,1.77Z" fill="currentColor"/>
                  </g>
                  <path d="M17.54,22.04h2.54c.02.63.29,1.13.82,1.51.53.37,1.27.58,2.23.62v-5.63l-2.04-.75c-1.1-.41-1.95-.96-2.53-1.65-.59-.69-.88-1.49-.88-2.39,0-1.27.48-2.29,1.44-3.07.96-.78,2.3-1.23,4.01-1.35v-1.35h2.03v1.35c1.67.18,2.89.6,3.69,1.24.79.64,1.25,1.59,1.36,2.83h-2.51c-.06-.58-.29-1.03-.7-1.35-.4-.32-1.02-.53-1.85-.63v5.08l1.76.66c1.36.5,2.31,1.09,2.88,1.76.56.68.84,1.55.84,2.62,0,1.35-.49,2.45-1.45,3.31-.97.86-2.31,1.38-4.03,1.55v1.35h-2.03l-.02-1.32c-1.86-.05-3.25-.44-4.18-1.15-.93-.72-1.39-1.78-1.39-3.17v-.06ZM23.13,11.39c-.85.07-1.54.29-2.06.67-.53.38-.79.82-.79,1.33,0,.6.22,1.09.65,1.46.44.37,1.17.7,2.2.98v-4.45ZM25.16,19.29v4.85c.92-.15,1.63-.43,2.13-.83.5-.4.75-.89.75-1.48,0-.62-.24-1.14-.71-1.56-.48-.42-1.2-.74-2.17-.98Z" fill="currentColor"/>
                </g>
              </svg>
            </div>
            <span>Cost</span>
          </button>
        </nav>
        <div className={styles["main-banner__tab-bar-footer"]}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginRight: '4px' }}>
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
            <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
          </svg>
          <span>Based in Texas and NYC</span>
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
          <p className={styles["main-banner__footer-text"]}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginRight: '4px', display: 'inline-block', verticalAlign: 'middle' }}>
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
              <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
            </svg>
            Based in Texas and NYC
          </p>
        </div>
      </div>
      </section>
    );
  }
);

MainBannerUI.displayName = "MainBannerUI";

export default MainBannerUI;
