"use client";

import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import styles from "./Footer.module.scss";
import { FooterUIProps } from "./Footer.d";

export default function FooterUI() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footer__container}>
        {/* CTA Section */}
        <div className={styles.footer__ctaSection}>
          <div className={styles.footer__cta}>
            <div className={styles.footer__ctaText}>
              <Link href="/">
                <Image
                  src="/images/footer-oar.svg"
                  alt="Oar icon"
                  width={94}
                  height={94}
                  className={styles.footer__ctaIcon}
                />
              </Link>
              <h2 className={styles.footer__ctaTitle}>
                Start your journey with Rowship
              </h2>
              <p className={styles.footer__ctaSubtitle}>
                We help startups design and build their products
              </p>
            </div>
            <Link href="/contact" className={styles.footer__ctaButton}>
              <span>Contact us</span>
              <Image
                src="/images/footer-arrow.svg"
                alt="Arrow"
                width={20}
                height={20}
              />
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className={styles.footer__nav}>
            <Link href="/#solutions" className={styles.footer__navLink}>
              Solutions
            </Link>
            <Link href="/#cost" className={styles.footer__navLink}>
              Cost
            </Link>
            <Link href="/projects" className={styles.footer__navLink}>
              Projects
            </Link>
            <Link href="/contact" className={styles.footer__navLink}>
              Contact
            </Link>
          </nav>
        </div>

        {/* Bottom Section */}
        <div className={styles.footer__bottom}>
          <div className={styles.footer__bottomLeft}>
            <Link href="/terms" className={styles.footer__bottomLink}>
              Terms & Conditions
            </Link>
            <span className={styles.footer__bottomDot}>•</span>
            <Link href="/privacy" className={styles.footer__bottomLink}>
              Privacy & Policy
            </Link>
          </div>
          <p className={styles.footer__bottomCenter}>Based in Texas and NYC</p>
          <Link
            href="https://t.me/DanielTKilleen"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.footer__bottomRight}
          >
            Telegram
          </Link>
        </div>
      </div>
    </footer>
  );
}
