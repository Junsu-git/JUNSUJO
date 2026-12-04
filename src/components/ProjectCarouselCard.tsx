import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { FeaturedProject } from '../data/portfolioData';
import { ChevronLeftIcon, ChevronRightIcon } from './Icons';

interface ProjectCarouselCardProps {
  project: FeaturedProject;
}

const SCHEMATIC_NODES: Record<string, { badge: string; nodes: { key: string; desc: string }[] }> = {
  p01: {
    badge: '4-LAYER CLIENT ARCHITECTURE',
    nodes: [
      { key: '01 · Core', desc: 'GameManager · CSV 18 NPC' },
      { key: '02 · View', desc: 'Action·event UI 경계 차단' },
      { key: '03 · Rule', desc: '24h 영업 루프 · UniTask 제어' },
      { key: '04 · Actor', desc: 'NPCFactory · Addressables' }
    ]
  },
  p02: {
    badge: '7-STAGE QUEUE PRODUCTION LOOP',
    nodes: [
      { key: 'STAGE 1-3', desc: '곡물 수확 → 정미 → 제분 체인' },
      { key: 'QUEUE BUS', desc: 'BuildingQueue 슬롯 동기화' },
      { key: 'OFFLINE', desc: '경과 시간 기반 생산량 복구' },
      { key: 'AWARD', desc: 'GameAify AI 기술상 · Unity 6' }
    ]
  }
};

export default function ProjectCarouselCard({ project }: ProjectCarouselCardProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const slides = project.slides;
  const hasSlides = slides.length > 0;
  const currentSlide = hasSlides ? slides[slideIdx] : null;
  const schematic = SCHEMATIC_NODES[project.id];

  const prevSlide = () => {
    if (!hasSlides) return;
    setSlideIdx((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    if (!hasSlides) return;
    setSlideIdx((prev) => (prev + 1) % slides.length);
  };

  return (
    <article className="project-card">
      <div className="project-media-stage">
        {currentSlide ? (
          <>
            <img src={currentSlide.src} alt={currentSlide.alt} loading="lazy" />
            {slides.length > 1 ? (
              <>
                <button
                  type="button"
                  className="carousel-nav-btn carousel-nav-prev"
                  aria-label={`${project.title} 이전 이미지`}
                  onClick={prevSlide}
                >
                  <ChevronLeftIcon size={16} />
                </button>
                <button
                  type="button"
                  className="carousel-nav-btn carousel-nav-next"
                  aria-label={`${project.title} 다음 이미지`}
                  onClick={nextSlide}
                >
                  <ChevronRightIcon size={16} />
                </button>
              </>
            ) : null}
            <div className="carousel-caption-bar">
              <span>{currentSlide.caption}</span>
              {slides.length > 1 ? (
                <div className="carousel-dots" role="tablist" aria-label="슬라이드 선택">
                  {slides.map((s, idx) => (
                    <button
                      key={s.src}
                      type="button"
                      className="carousel-dot"
                      aria-label={`${idx + 1}번 이미지`}
                      aria-current={idx === slideIdx ? 'true' : undefined}
                      onClick={() => setSlideIdx(idx)}
                    />
                  ))}
                </div>
              ) : null}
            </div>
          </>
        ) : (
          <div className="project-schematic">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="chip chip-accent" translate="no">
                {schematic?.badge ?? 'SYSTEM ARCHITECTURE'}
              </span>
              <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                {project.index}
              </span>
            </div>
            {schematic ? (
              <div className="project-schematic-nodes">
                {schematic.nodes.map((n) => (
                  <div className="project-schematic-box" key={n.key}>
                    <strong>{n.key}</strong>
                    <span>{n.desc}</span>
                  </div>
                ))}
              </div>
            ) : null}
            {project.placeholderSummary ? (
              <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                {project.placeholderSummary.stack}
              </span>
            ) : null}
          </div>
        )}
      </div>

      <div className="project-card-body">
        <div className="project-card-top">
          <span className="chip" translate="no">
            {project.index}
          </span>
          <span className="chip chip-amber">{project.metricBadge}</span>
        </div>

        <h3>{project.title}</h3>
        <p>{project.subtitle}</p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
          {project.tags.map((tag) => (
            <span key={tag} className="chip">
              {tag}
            </span>
          ))}
        </div>

        <div className="project-card-foot">
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            {project.role}
          </span>
          <Link className="btn-secondary" style={{ minHeight: 36, padding: '0 14px', fontSize: '0.84rem' }} to={`/projects/${project.slug}`}>
            케이스 스터디 보기
          </Link>
        </div>
      </div>
    </article>
  );
}
