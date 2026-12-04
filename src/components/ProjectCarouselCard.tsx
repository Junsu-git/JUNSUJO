import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { FeaturedProject } from '../data/portfolioData';
import { ChevronLeftIcon, ChevronRightIcon } from './Icons';

interface ProjectCarouselCardProps {
  project: FeaturedProject;
}

export function ProjectCarouselCard({ project }: ProjectCarouselCardProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const hasSlides = project.slides.length > 0;
  const activeSlide = hasSlides ? project.slides[slideIdx] : null;

  const prevSlide = () => {
    setSlideIdx((prev) => (prev - 1 + project.slides.length) % project.slides.length);
  };

  const nextSlide = () => {
    setSlideIdx((prev) => (prev + 1) % project.slides.length);
  };

  return (
    <article className="featured-card">
      <div className="carousel-stage">
        {activeSlide ? (
          <>
            <img
              src={activeSlide.src}
              alt={activeSlide.alt}
              width={640}
              height={360}
              loading="lazy"
            />
            <span className="carousel-index-badge" translate="no">
              {project.index}
            </span>
            <div className="carousel-controls">
              <span className="carousel-caption-pill">{activeSlide.caption}</span>
              {project.slides.length > 1 ? (
                <div className="carousel-nav-group">
                  <button
                    type="button"
                    className="carousel-btn"
                    aria-label={`${project.title} 이전 이미지`}
                    onClick={prevSlide}
                  >
                    <ChevronLeftIcon size={16} />
                  </button>
                  <button
                    type="button"
                    className="carousel-btn"
                    aria-label={`${project.title} 다음 이미지`}
                    onClick={nextSlide}
                  >
                    <ChevronRightIcon size={16} />
                  </button>
                </div>
              ) : null}
            </div>
          </>
        ) : (
          <div className="carousel-placeholder">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="chip chip-accent" translate="no">
                {project.index}
              </span>
              <span className="chip">{project.metricBadge}</span>
            </div>
            <div>
              <p className="mono" style={{ margin: '0 0 6px', fontSize: '0.78rem', color: 'var(--accent-primary)' }} translate="no">
                {project.placeholderSummary?.stack}
              </p>
              <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                {project.placeholderSummary?.highlight}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="featured-card-body">
        <div className="featured-card-top">
          <h3 className="featured-card-title">{project.title}</h3>
          <span className="chip chip-emerald">{project.metricBadge}</span>
        </div>

        <p className="featured-card-desc">{project.subtitle}</p>

        <dl className="featured-card-role">
          <dt>담당</dt>
          <dd>{project.role}</dd>
        </dl>

        <div className="inspector-tags">
          {project.tags.map((tag) => (
            <span key={tag} className="chip" translate="no">
              #{tag}
            </span>
          ))}
        </div>

        <div className="featured-card-footer">
          <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
            {hasSlides ? `${slideIdx + 1} / ${project.slides.length} 미디어` : '아키텍처 다이어그램 포함'}
          </span>
          <Link to={`/projects/${project.slug}`} className="btn-secondary" style={{ minHeight: 38, padding: '0 14px', fontSize: '0.84rem' }}>
            자세히 보기
          </Link>
        </div>
      </div>
    </article>
  );
}
