import React, { useEffect, useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import { usePortfolioItems } from '../utils/portfolioStorage';

function Portfolio() {
  const [projects] = usePortfolioItems();
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const closeDetail = () => setSelectedProject(null);

  return (
    <section className="portfolio-page">
      <SectionHeading
        eyebrow="Portfolio"
        title="A dedicated project showcase"
        text="Visitors can browse completed projects from a hardcoded portfolio collection while the admin dashboard stays separate."
      />

      <div className="portfolio-intro">
        <div className="portfolio-intro-copy">
          <span className="eyebrow">Selected work</span>
          <h3>Installed projects that balance performance, aesthetics, and trust.</h3>
          <p>
            This gallery presents a concise view of the brand’s capabilities across different project types, with a
            clean layout that keeps the focus on project details and visual proof.
          </p>
        </div>
        <div className="portfolio-summary">
          <div>
            <strong>{projects.length}</strong>
            <span>Projects listed</span>
          </div>
          <div>
            <strong>Residential + C&I</strong>
            <span>Project mix</span>
          </div>
          <div>
            <strong>Hardcoded JSON</strong>
            <span>Source data</span>
          </div>
        </div>
      </div>

      <div className="portfolio-grid">
        {projects.map((item) => (
          <button
            key={item.id}
            type="button"
            className="portfolio-card portfolio-card-large portfolio-card-button"
            onClick={() => setSelectedProject(item)}
          >
            <div className="portfolio-image-wrap">
              <img src={item.image} alt={item.title} />
            </div>
            <div className="portfolio-card-body">
              <span>{item.category}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="portfolio-meta">
                <span>{item.location}</span>
                <span>{item.capacity}</span>
                <span>{item.year}</span>
              </div>
              {item.highlight ? <p className="highlight-line">{item.highlight}</p> : null}
            </div>
          </button>
        ))}
      </div>

      {selectedProject ? (
        <div className="portfolio-modal-backdrop" onClick={closeDetail} role="presentation">
          <section
            className="portfolio-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.title} project details`}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="portfolio-modal-header">
              <div>
                <span className="eyebrow">{selectedProject.category}</span>
                <h3>{selectedProject.title}</h3>
                <p>{selectedProject.description}</p>
              </div>
              <button className="modal-close" type="button" onClick={closeDetail} aria-label="Close project details">
                ×
              </button>
            </div>

            <div className="portfolio-modal-meta">
              <span>{selectedProject.location}</span>
              <span>{selectedProject.capacity}</span>
              <span>{selectedProject.year}</span>
              {selectedProject.highlight ? <span>{selectedProject.highlight}</span> : null}
            </div>

            <div className="portfolio-detail-grid">
              <div className="portfolio-detail-copy">
                <h4>Project overview</h4>
                <p>{selectedProject.overview || selectedProject.description}</p>

                <h4>Scope</h4>
                <ul className="check-list">
                  {(selectedProject.scope || []).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <h4>Key specs</h4>
                <div className="portfolio-spec-list">
                  {(selectedProject.specs || []).map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>

              <div className="portfolio-detail-gallery">
                <div className="portfolio-gallery-strip">
                  {(selectedProject.gallery?.length ? selectedProject.gallery : [selectedProject.image]).map((src, index) => (
                    <img key={`${selectedProject.id}-${index}`} src={src} alt={`${selectedProject.title} view ${index + 1}`} />
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      ) : null}
    </section>
  );
}

export default Portfolio;
