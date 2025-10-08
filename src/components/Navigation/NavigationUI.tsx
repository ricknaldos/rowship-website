import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import styles from "./Navigation.module.scss";
import { NavigationUIProps } from "./Navigation.d";

export default function NavigationUI({
  isScrolled,
  onCostClick,
  currentPath,
  className,
}: NavigationUIProps) {
  return (
    <nav
      className={clsx(
        styles.navigation,
        {
          [styles["navigation--scrolled"]]: isScrolled,
        },
        className
      )}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className={styles.navigation__container}>
        {/* Left section - Copyright (initial) / Book a call button (scrolled) */}
        <div className={styles.navigation__left}>
          {!isScrolled ? (
            <p className={styles.navigation__copyright}>© 2025 Rowship inc.</p>
          ) : (
            <a
              href="https://calendly.com/daniel-rowship/30min"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.navigation__bookCall}
              aria-label="Book a call"
            >
              Book a call
            </a>
          )}
        </div>

        {/* Center section - Logo (only visible when scrolled) */}
        {isScrolled && (
          <Link
            href="/"
            className={styles.navigation__logo}
            aria-label="Rowship logo"
          >
            <Image
              src="/images/nav-logo.svg"
              alt="Rowship"
              width={60}
              height={60}
              className={styles["navigation__logo-svg"]}
            />
          </Link>
        )}

        {/* Right section - Navigation links */}
        <div className={styles.navigation__right}>
          <div className={styles.navigation__links}>
            <div className={styles["navigation__link-group"]}>
              <Link
                href="/solutions"
                className={clsx(
                  styles.navigation__link,
                  { [styles['navigation__link--active']]: currentPath === '/solutions' }
                )}
              >
                Solutions
              </Link>
              <Link
                href="/projects"
                className={clsx(
                  styles.navigation__link,
                  { [styles['navigation__link--active']]: currentPath === '/projects' }
                )}
              >
                Projects
              </Link>
            </div>
            <div className={styles["navigation__link-group"]}>
              <Link
                href="/#cost"
                className={styles.navigation__link}
                onClick={onCostClick}
              >
                Cost
              </Link>
              <Link
                href="/contact"
                className={clsx(
                  styles.navigation__link,
                  { [styles['navigation__link--active']]: currentPath === '/contact' }
                )}
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
