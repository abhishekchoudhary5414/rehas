import React from "react";
import styles from "./DomainExpiredOverlay.module.css";

export default function DomainExpiredOverlay() {
  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-labelledby="domain-expired-title"
    >
      <div className={styles.glowTopLeft} />
      <div className={styles.glowBottomRight} />

      <div className={styles.card}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          Service Unavailable
        </div>

        <div className={styles.iconWrapper}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={styles.icon}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.75}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v3.75m0 3.75h.008v.008H12v-.008zm9.303-3.376c.866 1.5-.217 3.374-1.948 3.374H4.645c-1.73 0-2.813-1.874-1.948-3.374l7.355-12.75c.866-1.5 3.032-1.5 3.898 0l7.353 12.75z"
            />
          </svg>
        </div>

        <h1 id="domain-expired-title" className={styles.title}>
          Domain Expired
        </h1>

        <p className={styles.description}>
          This domain registration has expired and the website is currently
          offline. If you are the domain owner, please renew your registration
          to restore access.
        </p>

        <div className={styles.footer}>
          Error Code: <span className={styles.errorCode}>DOMAIN_EXPIRED</span>
        </div>
      </div>
    </div>
  );
}
