import React from 'react';
import './Projects.css';

const projects = [
  {
    name: 'Telegram Bot with Asyncio',
    description: 'A Telegram bot built using the Asyncio library with command-based triggers, integrated with the OpenAI API for real-time intelligent responses.',
    tags: ['Python', 'Asyncio', 'OpenAI API', 'Telegram'],
    github: 'https://github.com/mudesaiabhinavchauhan',
  },
  {
    name: 'Autosearch Bot (OpenAI)',
    description: 'A bot that autonomously scrapes information from the web based on user queries, summarizes the content, and delivers a clean output.',
    tags: ['Python', 'OpenAI', 'Web Scraping'],
    github: 'https://github.com/mudesaiabhinavchauhan',
  },
  {
    name: 'Automated Interview Simulator (CrewAI)',
    description: 'An AI-driven interview simulation system with multi-agent orchestration — HR Agent, Technical Interviewer, and Feedback Generator — built using CrewAI with prompt chaining.',
    tags: ['Python', 'CrewAI', 'LLMs', 'Multi-Agent'],
    github: 'https://github.com/mudesaiabhinavchauhan',
  },
  {
    name: 'Internship Alert System (n8n)',
    description: 'An automation workflow that searches internship listings from specific websites, filters them based on interests, and delivers real-time alerts via Telegram with minimal manual intervention.',
    tags: ['n8n', 'Automation', 'Telegram', 'Workflow'],
    github: 'https://github.com/mudesaiabhinavchauhan',
  },
  {
    name: 'Credit Score Prediction Model',
    description: 'Developed during HPCL Internship — a credit score prediction model using Logistic Regression, SMOTE, and WOE encoding on a real-world loan dataset, achieving over 90% accuracy with scores scaled to the 300–850 range.',
    tags: ['Python', 'Logistic Regression', 'SMOTE', 'WOE Encoding', 'ML'],
    github: 'https://github.com/mudesaiabhinavchauhan',
  },
  {
    name: 'KNN Algorithm Performance Comparison',
    description: 'Implemented K-Nearest Neighbors classification from scratch using both Brute Force and KD-Tree approaches. Evaluated performance on the Iris dataset across multiple K values and distance metrics (Euclidean, Manhattan, Minkowski).',
    tags: ['Python', 'KNN', 'ML', 'Iris Dataset'],
    github: 'https://github.com/mudesaiabhinavchauhan',
  },
  {
    name: 'K-Means Clustering',
    description: 'Implemented K-Means algorithm in Python for unsupervised clustering of datasets. Visualized clusters and centroids using Matplotlib, and built a preprocessing pipeline to handle missing values and standardize input data.',
    tags: ['Python', 'K-Means', 'Matplotlib', 'ML', 'Unsupervised Learning'],
    github: 'https://github.com/mudesaiabhinavchauhan',
  },
];

const certifications = [
  { text: 'AI for Youth Virtual Symposium – Intel', meta: 'Oct 2020' },
  { text: 'IIT Kanpur (NPTEL) – Foundations of Cloud, IoT, and Edge Machine Learning', meta: 'Feb – Apr 2025' },
  { text: 'Fundamentals of Agents – Hugging Face', meta: 'Aug 2025' },
  { text: 'Fundamentals of LLMs – Hugging Face', meta: 'Aug 2025' },
  { text: 'How Transformer LLMs Work! – DeepLearning.AI', meta: 'Aug 2025' },
  { text: 'Vibe Coding 101 with Replit! – Replit', meta: 'Aug 2025' },
  { text: 'n8n Level 1 Certification – n8n', meta: 'Aug 2025' },
  { text: 'n8n Level 2 Certification – n8n', meta: 'Aug 2025' },
];

function Projects() {
  return (
    <main className="projects-page">
      <div className="projects-container">
        <h2 className="section-title">PROJECTS</h2>
        <div className="divider" />

        <div className="projects-list">
          {projects.map((project) => (
            <div className="project-card" key={project.name}>
              <div className="project-header">
                <h3 className="project-name">{project.name}</h3>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="github-btn"
                  aria-label={`View ${project.name} on GitHub`}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  View on GitHub
                </a>
              </div>

              <p className="project-desc">{project.description}</p>

              <div className="tag-group">
                {project.tags.map((tag) => (
                  <span className="tag" key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <h2 className="section-title" style={{ marginTop: '72px' }}>CERTIFICATIONS</h2>
        <div className="divider" />

        <div className="cert-grid">
          {certifications.map((cert, i) => (
            <div className="cert-item" key={i}>
              <div className="cert-dot" />
              <div>
                <div className="cert-text">{cert.text}</div>
                <div className="cert-meta">{cert.meta}</div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}

export default Projects;
