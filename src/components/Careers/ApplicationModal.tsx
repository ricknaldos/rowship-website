'use client';

import React, { useState } from 'react';
import { JobPosition, ApplicationFormData } from './Careers.d';
import styles from './ApplicationModal.module.scss';

interface ApplicationModalProps {
  jobs: JobPosition[];
  selectedJobId: string | null;
  isOpen: boolean;
  onClose: () => void;
  onSelectJob: (jobId: string) => void;
}

export default function ApplicationModal({
  jobs,
  selectedJobId,
  isOpen,
  onClose,
  onSelectJob,
}: ApplicationModalProps) {
  const [formData, setFormData] = useState<ApplicationFormData>({
    name: '',
    email: '',
    linkedIn: '',
    github: '',
    repositoryUrl: '',
    videoUrl: '',
    additionalNotes: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [showForm, setShowForm] = useState(false);

  // Reset form state when job changes
  React.useEffect(() => {
    setShowForm(false);
    setSubmitSuccess(false);
  }, [selectedJobId]);

  if (!isOpen || !selectedJobId) return null;

  const job = jobs.find(j => j.id === selectedJobId);
  if (!job) return null;

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Send application data to API endpoint
      const response = await fetch('/api/careers/apply', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          jobId: selectedJobId,
          jobTitle: job.title,
          ...formData,
        }),
      });

      if (response.ok) {
        setSubmitSuccess(true);
        // Reset form after 2 seconds and close modal
        setTimeout(() => {
          setFormData({
            name: '',
            email: '',
            linkedIn: '',
            github: '',
            repositoryUrl: '',
            videoUrl: '',
            additionalNotes: '',
          });
          setSubmitSuccess(false);
          onClose();
        }, 2000);
      } else {
        alert('There was an error submitting your application. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting application:', error);
      alert('There was an error submitting your application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.modal__overlay} onClick={handleOverlayClick}>
      <div className={styles.modal__container}>
        {/* Sidebar Navigation */}
        <div className={styles.modal__sidebar}>
          <div className={styles.modal__sidebarHeader}>
            <h3 className={styles.modal__sidebarTitle}>Challenges Available</h3>
          </div>
          <nav className={styles.modal__nav}>
            {jobs.map((j, index) => (
              <button
                key={j.id}
                onClick={() => onSelectJob(j.id)}
                className={`${styles.modal__navItem} ${
                  j.id === selectedJobId ? styles['modal__navItem--active'] : ''
                }`}
              >
                <span className={styles.modal__navNumber}>#{index + 1}</span>
                <span className={styles.modal__navText}>{j.title}</span>
              </button>
            ))}
          </nav>
        </div>
        {/* Close Button */}
        <button
          className={styles.modal__closeButton}
          onClick={onClose}
          aria-label="Close modal"
        >
          <span />
        </button>

        {/* Modal Content */}
        <div className={styles.modal__content}>
          {/* Header */}
          <div className={styles.modal__header}>
            <h2 className={styles.modal__title}>{job.title}</h2>
            <div className={styles.modal__meta}>
              <span>{job.type}</span>
              <span>•</span>
              <span>{job.location}</span>
            </div>
          </div>

          {/* Technical Challenge Section */}
          {job.technicalChallenge && (
            <div className={styles.modal__challenge}>
              <h3 className={styles.modal__sectionTitle}>Technical Challenge</h3>

              {/* Context */}
              <div>
                <h4 className={styles.modal__subsectionTitle}>Context</h4>
                <p className={styles.modal__text}>{job.technicalChallenge.context}</p>
              </div>

              {/* Objective */}
              <div>
                <h4 className={styles.modal__subsectionTitle}>Objective</h4>
                <p className={styles.modal__text}>{job.technicalChallenge.objective}</p>
              </div>

              {/* Recommended Approach */}
              {job.technicalChallenge.approach.length > 0 && (
                <div className={styles.modal__section}>
                  <h4 className={styles.modal__subsectionTitle}>Recommended Approach</h4>
                  <ul className={styles.modal__list}>
                    {job.technicalChallenge.approach.map((item, index) => (
                      <li key={index} className={styles.modal__listItem}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Core Considerations */}
              {job.technicalChallenge.considerations.length > 0 && (
                <div className={styles.modal__section}>
                  <h4 className={styles.modal__subsectionTitle}>Core Considerations</h4>
                  <ul className={styles.modal__list}>
                    {job.technicalChallenge.considerations.map((item, index) => (
                      <li key={index} className={styles.modal__listItem}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Deliverables */}
              {job.technicalChallenge.deliverables.length > 0 && (
                <div className={styles.modal__section}>
                  <h4 className={styles.modal__subsectionTitle}>Deliverables</h4>
                  <ul className={styles.modal__list}>
                    {job.technicalChallenge.deliverables.map((item, index) => (
                      <li key={index} className={styles.modal__listItem}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Resources */}
              {job.technicalChallenge.resources.length > 0 && (
                <div className={styles.modal__section}>
                  <h4 className={styles.modal__subsectionTitle}>Resources</h4>
                  <ul className={styles.modal__list}>
                    {job.technicalChallenge.resources.map((resource, index) => (
                      <li key={index} className={styles.modal__listItem}>
                        <a
                          href={resource.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.modal__link}
                        >
                          {resource.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Submission Requirements */}
              {job.technicalChallenge.submissionRequirements.length > 0 && (
                <div className={styles.modal__section}>
                  <h4 className={styles.modal__subsectionTitle}>Submission Requirements</h4>
                  <ul className={styles.modal__list}>
                    {job.technicalChallenge.submissionRequirements.map((item, index) => (
                      <li key={index} className={styles.modal__listItem}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Time Estimate */}
              {job.technicalChallenge.timeEstimate && (
                <div>
                  <h4 className={styles.modal__subsectionTitle}>Time Estimate</h4>
                  <p className={styles.modal__text}>{job.technicalChallenge.timeEstimate}</p>
                </div>
              )}
            </div>
          )}

          {/* Apply Button or Application Form */}
          {!showForm ? (
            <div className={styles.modal__applySection}>
              <button
                onClick={() => setShowForm(true)}
                className={styles.modal__applyButton}
              >
                I'm Ready to Apply
              </button>
            </div>
          ) : (
            <div className={styles.modal__formSection}>
              <h3 className={styles.modal__formTitle}>Submit Your Application</h3>

              {submitSuccess ? (
                <div className={styles.modal__successMessage}>
                  <p>✓ Application submitted successfully!</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className={styles.modal__form}>
                {/* Name */}
                <div className={styles.modal__formGroup}>
                  <label htmlFor="name" className={styles.modal__label}>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className={styles.modal__input}
                    placeholder="John Doe"
                  />
                </div>

                {/* Email */}
                <div className={styles.modal__formGroup}>
                  <label htmlFor="email" className={styles.modal__label}>
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className={styles.modal__input}
                    placeholder="john@example.com"
                  />
                </div>

                {/* LinkedIn */}
                <div className={styles.modal__formGroup}>
                  <label htmlFor="linkedIn" className={styles.modal__label}>
                    LinkedIn Profile
                  </label>
                  <input
                    type="url"
                    id="linkedIn"
                    name="linkedIn"
                    value={formData.linkedIn}
                    onChange={handleInputChange}
                    className={styles.modal__input}
                    placeholder="https://linkedin.com/in/yourprofile"
                  />
                </div>

                {/* GitHub */}
                <div className={styles.modal__formGroup}>
                  <label htmlFor="github" className={styles.modal__label}>
                    GitHub Profile
                  </label>
                  <input
                    type="url"
                    id="github"
                    name="github"
                    value={formData.github}
                    onChange={handleInputChange}
                    className={styles.modal__input}
                    placeholder="https://github.com/yourusername"
                  />
                </div>

                {/* Repository URL */}
                <div className={styles.modal__formGroup}>
                  <label htmlFor="repositoryUrl" className={styles.modal__label}>
                    Challenge Repository URL *
                  </label>
                  <input
                    type="url"
                    id="repositoryUrl"
                    name="repositoryUrl"
                    value={formData.repositoryUrl}
                    onChange={handleInputChange}
                    required
                    className={styles.modal__input}
                    placeholder="https://github.com/yourusername/challenge-repo"
                  />
                </div>

                {/* Video URL */}
                <div className={styles.modal__formGroup}>
                  <label htmlFor="videoUrl" className={styles.modal__label}>
                    Video Walkthrough URL *
                  </label>
                  <input
                    type="url"
                    id="videoUrl"
                    name="videoUrl"
                    value={formData.videoUrl}
                    onChange={handleInputChange}
                    required
                    className={styles.modal__input}
                    placeholder="https://youtube.com/watch?v=... or https://loom.com/..."
                  />
                </div>

                {/* Additional Notes */}
                <div className={styles.modal__formGroup}>
                  <label htmlFor="additionalNotes" className={styles.modal__label}>
                    Additional Notes
                  </label>
                  <textarea
                    id="additionalNotes"
                    name="additionalNotes"
                    value={formData.additionalNotes}
                    onChange={handleInputChange}
                    className={styles.modal__textarea}
                    placeholder="Any additional information you'd like to share..."
                    rows={4}
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={styles.modal__submitButton}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Application'}
                </button>
              </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
