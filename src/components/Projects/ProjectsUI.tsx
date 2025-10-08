import clsx from "clsx";
import Link from "next/link";
import Image from "next/image";
import styles from "./Projects.module.scss";
import { ProjectsUIProps } from "./Projects.d";

export default function ProjectsUI({
  projects,
  className,
  cursorPosition,
  showCustomCursor,
  isHoveringRow,
}: ProjectsUIProps) {
  return (
    <div className={clsx(styles.projects, className)}>
      {/* Custom Cursor for Project Rows */}
      {showCustomCursor && (
        <div
          className={styles.projects__customCursor}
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
            className={styles.projects__cursorCircle}
          >
            <circle cx="12" cy="12" r="12" fill={isHoveringRow ? "white" : "#0817C6"} />
          </svg>
        </div>
      )}

      {/* Hero Section */}
      <div className={styles.projects__hero}>
        <h1 className={styles.projects__title}>Projects</h1>
        <p className={styles.projects__subtitle}>
          Building the future of decentralized applications
        </p>
      </div>

      {/* Projects Table */}
      <div className={styles.projects__table}>
        {/* Table Header */}
        <div className={styles.projects__tableHeader}>
          <div className={styles.projects__tableHeaderCell}>Name</div>
          <div className={styles.projects__tableHeaderCell}>Category</div>
          <div className={styles.projects__tableHeaderCell}>Visit</div>
        </div>

        {/* Table Body */}
        <div className={styles.projects__tableBody}>
          {projects.map((project) => (
            <Link
              key={project.id}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.projects__tableRow}
              data-project-row="true"
            >
              <div className={styles.projects__tableCell}>
                <div className={styles.projects__projectNameWrapper}>
                  {project.logo && (
                    <div className={styles.projects__projectLogo}>
                      <Image
                        src={project.logo}
                        alt={`${project.name} logo`}
                        width={64}
                        height={64}
                        className={styles.projects__projectLogoImage}
                      />
                    </div>
                  )}
                </div>
              </div>
              <div className={styles.projects__tableCell}>
                <span className={styles.projects__projectCategory}>
                  {project.category}
                </span>
              </div>
              <div className={styles.projects__tableCell}>
                <span className={styles.projects__projectLink}>
                  Link
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer Text */}
      <div className={styles.projects__footer}>
        <p className={styles.projects__footerText}>...and many more</p>
      </div>
    </div>
  );
}
