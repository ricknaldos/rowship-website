'use client';

import { useState } from "react";
import clsx from "clsx";
import styles from "./Careers.module.scss";
import { CareersUIProps } from "./Careers.d";
import ApplicationModal from "./ApplicationModal";

export default function CareersUI({
  jobs,
  className,
  cursorPosition,
  showCustomCursor,
}: CareersUIProps) {
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleApplyClick = (jobId: string) => {
    setSelectedJobId(jobId);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedJobId(null), 300); // Delay to allow animation
  };

  const handleSelectJob = (jobId: string) => {
    setSelectedJobId(jobId);
  };

  return (
    <>
    <div className={clsx(styles.careers, className)}>
      {/* Custom Cursor */}
      {showCustomCursor && (
        <div
          className={styles.careers__customCursor}
          style={{
            left: `${cursorPosition.x}px`,
            top: `${cursorPosition.y}px`,
            position: 'fixed',
            pointerEvents: 'none',
          }}
          aria-hidden="true"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={styles.careers__cursorCircle}
          >
            <circle cx="12" cy="12" r="12" fill="#0817C6" />
          </svg>
        </div>
      )}
      {/* Hero Section */}
      <div className={styles.careers__hero}>
        <h1 className={styles.careers__title}>Careers</h1>
        <p className={styles.careers__subtitle}>
          Join our team building the future of blockchain infrastructure.
          We&apos;re a small, talented team working on challenging problems in
          DeFi.
        </p>
      </div>

      {/* Job Listings */}
      <div className={styles.careers__listings}>
        {jobs.map((job) => (
          <article key={job.id} className={styles.careers__job}>
            {/* Job Header */}
            <div className={styles.careers__jobHeader}>
              <h2 className={styles.careers__jobTitle}>{job.title}</h2>
              <div className={styles.careers__jobMeta}>
                <span className={styles.careers__jobMetaItem}>{job.type}</span>
                <span className={styles.careers__jobMetaSeparator}>•</span>
                <span className={styles.careers__jobMetaItem}>
                  {job.location}
                </span>
              </div>
            </div>

            {/* Job Description */}
            <p className={styles.careers__jobDescription}>{job.description}</p>

            {/* Requirements Section */}
            <div className={styles.careers__jobSection}>
              <h3 className={styles.careers__jobSectionTitle}>Requirements</h3>
              <ul className={styles.careers__jobList}>
                {job.requirements.map((req, index) => (
                  <li key={index} className={styles.careers__jobListItem}>
                    {req}
                  </li>
                ))}
              </ul>
            </div>

            {/* Nice to Have Section */}
            <div className={styles.careers__jobSection}>
              <h3 className={styles.careers__jobSectionTitle}>Nice to have</h3>
              <ul className={styles.careers__jobList}>
                {job.niceToHave.map((item, index) => (
                  <li key={index} className={styles.careers__jobListItem}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Apply Button */}
            <button
              onClick={() => handleApplyClick(job.id)}
              className={styles.careers__jobButton}
              aria-label={`Apply for ${job.title} position`}
            >
              Apply now
            </button>
          </article>
        ))}
      </div>
    </div>

      {/* Application Modal */}
      <ApplicationModal
        jobs={jobs}
        selectedJobId={selectedJobId}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSelectJob={handleSelectJob}
      />
    </>
  );
}
