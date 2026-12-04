import { type KeyboardEvent, useState } from 'react';
import { Link } from 'react-router-dom';

interface InspectorTab {
  id: 'client' | 'network' | 'telemetry';
  code: string;
  label: string;
  filePath: string;
  specs: { key: string; value: string }[];
  tags: string[];
  route: string;
  linkText: string;
}

const INSPECTOR_TABS: InspectorTab[] = [
  {
    id: 'client',
    code: '01 · UNITY',
    label: '4계층 클라이언트',
    filePath: 'Pharmacy/Core/GameManager.cs',
    specs: [
      { key: 'DEPENDENCY', value: 'Core → View → Rule → Actor' },
      { key: 'DATA PIPELINE', value: 'CSV 18명 → NPCFactory 조립' },
      { key: 'ASYNC FLOW', value: 'UniTask 카메라·입력 동기화' },
      { key: 'DELIVERABLE', value: '89.4MB 빌드 · NUnit 검증' }
    ],
    tags: ['Unity 3D', 'C#', 'UniTask', 'Addressables'],
    route: '/projects/project-01-pharmacy',
    linkText: '약국 프로젝트 상세'
  },
  {
    id: 'network',
    code: '02 · SERVER · TCP',
    label: '네트워크 · 캐시 연동',
    filePath: 'RootMarket.Server/CacheIntegritySync.cs',
    specs: [
      { key: 'DATA SOURCE', value: 'Supabase 원본 → 서버 캐시 생성' },
      { key: 'INTEGRITY', value: '원본–캐시 무결성 검증 · 16B TCP' },
      { key: 'AUTHORITY', value: 'AI 협업 프로토콜·서버–클라 연동' },
      { key: 'GRADE · AWARD', value: '서버 S+ · 캡스톤 우수작품 선정' }
    ],
    tags: ['C#', '.NET TCP', 'Supabase', 'Server S+'],
    route: '/projects/project-04-capstone',
    linkText: '캡스톤 상세 보기'
  },
  {
    id: 'telemetry',
    code: '03 · TELEMETRY',
    label: '4계층 로그 분석',
    filePath: 'GamePlayLogger/Schema_4Tier.sql',
    specs: [
      { key: 'LOG WINDOW', value: '14일 4계층 실측 스키마' },
      { key: 'VALIDATION', value: '표시 전투력 vs 실데미지 검증' },
      { key: 'BENCHMARK', value: 'TOP50 · 8종 키워드 덱 실측' },
      { key: 'CREDENTIAL', value: 'SQLD · Comento DB 수료' }
    ],
    tags: ['GamePlayLogger', 'SQLD', 'Excel', 'QA'],
    route: '/projects/sub-07-maple',
    linkText: '데이터 분석 보기'
  }
];

export function HeroInspector() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = INSPECTOR_TABS[activeIdx];

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = -1;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % INSPECTOR_TABS.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + INSPECTOR_TABS.length) % INSPECTOR_TABS.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = INSPECTOR_TABS.length - 1;
    if (nextIndex >= 0) {
      event.preventDefault();
      setActiveIdx(nextIndex);
      const nextBtn = document.getElementById(`inspector-tab-${INSPECTOR_TABS[nextIndex].id}`);
      nextBtn?.focus();
    }
  };

  return (
    <div className="inspector-window" aria-label="핵심 아키텍처 인터랙티브 프리뷰">
      <div className="inspector-topbar">
        <div className="inspector-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="inspector-path" translate="no">
          {current.filePath}
        </span>
      </div>

      <div className="inspector-tabs" role="tablist" aria-label="아키텍처 모듈 선택">
        {INSPECTOR_TABS.map((tab, idx) => {
          const selected = idx === activeIdx;
          return (
            <button
              key={tab.id}
              id={`inspector-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`inspector-panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              className="inspector-tab-btn"
              onClick={() => setActiveIdx(idx)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
            >
              <span className="inspector-tab-code" translate="no">
                {tab.code}
              </span>
              <span className="inspector-tab-name">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div
        id={`inspector-panel-${current.id}`}
        role="tabpanel"
        aria-labelledby={`inspector-tab-${current.id}`}
        className="inspector-body"
      >
        <div className="inspector-diagram-box">
          {current.id === 'client' ? (
            <svg viewBox="0 0 440 120" role="img" aria-label="4계층 매니저 및 CSV 동적 조립 흐름">
              <rect x="8" y="18" width="88" height="48" rx="8" fill="var(--accent-primary-soft)" stroke="var(--accent-primary)" />
              <text x="52" y="39" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent-primary)">Core</text>
              <text x="52" y="55" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">Init · CSV</text>
              <path d="M100 42h16" stroke="var(--border-strong)" strokeWidth="1.8" />
              <rect x="120" y="18" width="88" height="48" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" />
              <text x="164" y="39" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)">View</text>
              <text x="164" y="55" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">Cam · UI</text>
              <path d="M212 42h16" stroke="var(--border-strong)" strokeWidth="1.8" />
              <rect x="232" y="18" width="88" height="48" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" />
              <text x="276" y="39" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)">Rule</text>
              <text x="276" y="55" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">Loop · Queue</text>
              <path d="M324 42h16" stroke="var(--border-strong)" strokeWidth="1.8" />
              <rect x="344" y="18" width="88" height="48" rx="8" fill="var(--accent-emerald-soft)" stroke="var(--accent-emerald)" />
              <text x="388" y="39" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent-emerald)">Actor</text>
              <text x="388" y="55" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">NPC · Player</text>
              <rect x="8" y="80" width="424" height="30" rx="6" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
              <text x="220" y="99" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text-secondary)">
                Action · event 경계 분리 + UniTask 비동기 잠금 해제
              </text>
            </svg>
          ) : current.id === 'network' ? (
            <svg viewBox="0 0 440 120" role="img" aria-label="Supabase 원본 데이터, 서버 캐시·무결성 검사, Unity 클라이언트 연결 흐름">
              <rect x="8" y="18" width="114" height="52" rx="8" fill="var(--accent-amber-soft)" stroke="var(--accent-amber)" />
              <text x="65" y="40" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent-amber)">Supabase</text>
              <text x="65" y="56" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">데이터 원본</text>
              <path d="M126 44h20m-6-5 6 5-6 5" fill="none" stroke="var(--border-strong)" strokeWidth="1.8" strokeLinecap="round" />
              <rect x="150" y="18" width="136" height="52" rx="8" fill="var(--accent-primary-soft)" stroke="var(--accent-primary)" />
              <text x="218" y="40" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent-primary)">C# TCP Server</text>
              <text x="218" y="56" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">캐시 생성 · 무결성 검사</text>
              <path d="M290 44h20m-6-5 6 5-6 5" fill="none" stroke="var(--accent-emerald)" strokeWidth="1.8" strokeLinecap="round" />
              <rect x="314" y="18" width="118" height="52" rx="8" fill="var(--accent-emerald-soft)" stroke="var(--accent-emerald)" />
              <text x="373" y="40" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent-emerald)">Unity Client</text>
              <text x="373" y="56" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">16B TCP 패킷 수신</text>
              <rect x="8" y="82" width="424" height="28" rx="6" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
              <text x="220" y="100" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text-secondary)">
                원본 DB → 서버 캐싱·무결성 검증 → 클라이언트 동기화 (서버 S+)
              </text>
            </svg>
          ) : (
            <svg viewBox="0 0 440 120" role="img" aria-label="4계층 플레이 로깅 및 실측 검증 파이프라인">
              <rect x="10" y="20" width="124" height="50" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" />
              <text x="72" y="41" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)">Play Session</text>
              <text x="72" y="57" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">14일 · 39종 타이틀</text>
              <path d="M138 45h22" stroke="var(--border-strong)" strokeWidth="1.8" />
              <rect x="164" y="20" width="126" height="50" rx="8" fill="var(--accent-primary-soft)" stroke="var(--accent-primary)" />
              <text x="227" y="41" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent-primary)">4-Tier Logger</text>
              <text x="227" y="57" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">Session · Tech · BM</text>
              <path d="M294 45h22" stroke="var(--border-strong)" strokeWidth="1.8" />
              <rect x="320" y="20" width="110" height="50" rx="8" fill="var(--accent-amber-soft)" stroke="var(--accent-amber)" />
              <text x="375" y="41" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent-amber)">SQL &amp; Metrics</text>
              <text x="375" y="57" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">인덱스 · 괴리 검증</text>
              <rect x="10" y="84" width="420" height="26" rx="6" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
              <text x="220" y="101" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text-secondary)">
                표시 전투력 대비 실데미지 오차 검증 · MySQL 실행 계획 개선
              </text>
            </svg>
          )}
        </div>

        <div className="inspector-spec-grid">
          {current.specs.map((spec) => (
            <div key={spec.key} className="inspector-spec-card">
              <span translate="no">{spec.key}</span>
              <strong>{spec.value}</strong>
            </div>
          ))}
        </div>

        <div className="inspector-footer">
          <div className="inspector-tags">
            {current.tags.map((tag) => (
              <span key={tag} className="chip" translate="no">
                {tag}
              </span>
            ))}
          </div>
          <Link to={current.route} className="btn-ghost">
            {current.linkText}
          </Link>
        </div>
      </div>
    </div>
  );
}
