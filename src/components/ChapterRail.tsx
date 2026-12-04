import type { ChapterDef } from '../hooks/useChapterSnap';

interface ChapterRailProps {
  chapters: readonly ChapterDef[];
  activeIndex: number;
  scrollProgress: number;
  onSelect: (index: number) => void;
}

export default function ChapterRail({
  chapters,
  activeIndex,
  scrollProgress,
  onSelect
}: ChapterRailProps) {
  return (
    <>
      {/* Top 2px Chapter Progress Hairline directly under sticky header */}
      <div className="chapter-progress-bar" aria-hidden="true">
        <span
          className="chapter-progress-fill"
          style={{ transform: `scaleX(${Math.max(0.04, scrollProgress)})` }}
        />
      </div>

      {/* Right-side Modern Game HUD Chapter Navigation Rail */}
      <nav className="chapter-rail" aria-label="페이지 섹션 바로가기">
        <div className="chapter-rail-counter" aria-live="polite" translate="no">
          <strong>{chapters[activeIndex]?.num ?? '01'}</strong>
          <span>/ {String(chapters.length).padStart(2, '0')}</span>
        </div>

        <ul className="chapter-rail-list">
          {chapters.map((ch, idx) => {
            const isActive = idx === activeIndex;
            return (
              <li key={ch.id}>
                <button
                  type="button"
                  className={`chapter-rail-btn${isActive ? ' is-active' : ''}`}
                  aria-current={isActive ? 'step' : undefined}
                  aria-label={`${ch.num} ${ch.label} 섹션으로 이동`}
                  onClick={() => onSelect(idx)}
                >
                  <span className="chapter-rail-label">{ch.label}</span>
                  <span className="chapter-rail-pip" aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
