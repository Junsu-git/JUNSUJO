import { type KeyboardEvent, useState } from 'react';
import { Link } from 'react-router-dom';

interface ArchNode {
  id: string;
  label: string;
  sub: string;
  contract: string;
}

interface InspectorTab {
  id: 'client' | 'network' | 'telemetry';
  code: string;
  label: string;
  filePath: string;
  nodes: ArchNode[];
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
    nodes: [
      { id: 'core', label: 'Core', sub: 'Init · CSV', contract: 'GameManager · CSVDataManager — 정적 데이터 초기화 및 게임 상태 소유' },
      { id: 'view', label: 'View', sub: 'Cam · UI', contract: 'Camera / HUD — Action·event 구독 전용 (규칙 직접 호출 차단)' },
      { id: 'rule', label: 'Rule', sub: 'Loop · Queue', contract: '24h 영업 루프 · 처방/래그돌/배치 모드 상태 전이 제어' },
      { id: 'actor', label: 'Actor', sub: 'NPC · Player', contract: 'NPCFactory + Addressables — CSV 18명 외모·대사 동적 조립' }
    ],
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
    nodes: [
      { id: 'supabase', label: 'Supabase', sub: '데이터 원본', contract: 'Supabase Origin DB — 마스터 아이템·계정·매치 원본 저장소' },
      { id: 'server', label: 'C# TCP Server', sub: '캐시 · 무결성', contract: '원본 기반 메모리 캐시 생성 · 무결성 검증 · SemaphoreSlim 직렬 송신' },
      { id: 'client', label: 'Unity Client', sub: '16B 패킷 수신', contract: '16B 길이 프리픽스 프레이밍 파싱 및 MVVM 로비 상태 반영' }
    ],
    specs: [
      { key: 'DATA SOURCE', value: 'Supabase 원본 → 서버 캐시 생성' },
      { key: 'INTEGRITY', value: '원본–캐시 무결성 검증 · 16B TCP' },
      { key: 'AUTHORITY', value: 'AI 협업 프로토콜·서버–클라 연동' },
      { key: 'RECOGNITION', value: '캡스톤 디자인 우수작품 선정' }
    ],
    tags: ['C#', '.NET TCP', 'Supabase', 'Cache Sync'],
    route: '/projects/project-04-capstone',
    linkText: '캡스톤 상세 보기'
  },
  {
    id: 'telemetry',
    code: '03 · TELEMETRY',
    label: '4계층 로그 분석',
    filePath: 'GamePlayLogger/Schema_4Tier.sql',
    nodes: [
      { id: 'session', label: 'Play Session', sub: '14일 · 39종', contract: '14일간 누적 세션 및 39종 타이틀 정량 플레이 기준 수집' },
      { id: 'logger', label: '4-Tier Logger', sub: 'Session · Tech', contract: 'Session / Combat / Tech / BM 4계층 구조화 로그 적재' },
      { id: 'sql', label: 'SQL & Metrics', sub: '인덱스 · 괴리 검증', contract: '표시 전투력 vs 실데미지 검증 · MySQL 실행 계획 개선' }
    ],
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
  const [activeNodeIdx, setActiveNodeIdx] = useState(0);
  const current = INSPECTOR_TABS[activeIdx];
  const activeNode = current.nodes[activeNodeIdx] ?? current.nodes[0];

  const handleSelectTab = (idx: number) => {
    setActiveIdx(idx);
    setActiveNodeIdx(0);
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = -1;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % INSPECTOR_TABS.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + INSPECTOR_TABS.length) % INSPECTOR_TABS.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = INSPECTOR_TABS.length - 1;
    if (nextIndex >= 0) {
      event.preventDefault();
      handleSelectTab(nextIndex);
      document.getElementById(`inspector-tab-${INSPECTOR_TABS[nextIndex].id}`)?.focus();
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
              onClick={() => handleSelectTab(idx)}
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
            <svg viewBox="0 0 440 94" role="img" aria-label="4계층 매니저 및 CSV 동적 조립 흐름 (노드 클릭 가능)">
              <line x1="96" y1="45" x2="120" y2="45" stroke="var(--accent-primary)" strokeWidth="2" className="arch-pulse-line" />
              <line x1="208" y1="45" x2="232" y2="45" stroke="var(--accent-primary)" strokeWidth="2" className="arch-pulse-line" />
              <line x1="320" y1="45" x2="344" y2="45" stroke="var(--accent-emerald)" strokeWidth="2" className="arch-pulse-line" />
              {current.nodes.map((node, i) => {
                const x = 8 + i * 112;
                const selected = i === activeNodeIdx;
                return (
                  <g
                    key={node.id}
                    className="arch-node-group"
                    role="button"
                    tabIndex={0}
                    aria-label={`${node.label}: ${node.sub}`}
                    onClick={() => setActiveNodeIdx(i)}
                    onMouseEnter={() => setActiveNodeIdx(i)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveNodeIdx(i);
                      }
                    }}
                  >
                    <rect
                      x={x}
                      y="18"
                      width="88"
                      height="54"
                      rx="8"
                      fill={selected ? 'var(--accent-primary-soft)' : 'var(--bg-surface)'}
                      stroke={selected ? 'var(--accent-primary)' : 'var(--border-strong)'}
                      strokeWidth={selected ? '2' : '1.2'}
                    />
                    <text
                      x={x + 44}
                      y="41"
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill={selected ? 'var(--accent-primary)' : 'var(--text-primary)'}
                    >
                      {node.label}
                    </text>
                    <text x={x + 44} y="57" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
                      {node.sub}
                    </text>
                  </g>
                );
              })}
            </svg>
          ) : (
            <svg viewBox="0 0 440 94" role="img" aria-label="3단 데이터 및 서버 연결 흐름 (노드 클릭 가능)">
              <line x1="126" y1="45" x2="152" y2="45" stroke="var(--accent-primary)" strokeWidth="2" className="arch-pulse-line" />
              <line x1="288" y1="45" x2="314" y2="45" stroke="var(--accent-emerald)" strokeWidth="2" className="arch-pulse-line" />
              {current.nodes.map((node, i) => {
                const coords = [
                  { x: 8, w: 118 },
                  { x: 152, w: 136 },
                  { x: 314, w: 118 }
                ][i];
                const selected = i === activeNodeIdx;
                return (
                  <g
                    key={node.id}
                    className="arch-node-group"
                    role="button"
                    tabIndex={0}
                    aria-label={`${node.label}: ${node.sub}`}
                    onClick={() => setActiveNodeIdx(i)}
                    onMouseEnter={() => setActiveNodeIdx(i)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveNodeIdx(i);
                      }
                    }}
                  >
                    <rect
                      x={coords.x}
                      y="18"
                      width={coords.w}
                      height="54"
                      rx="8"
                      fill={selected ? 'var(--accent-primary-soft)' : 'var(--bg-surface)'}
                      stroke={selected ? 'var(--accent-primary)' : 'var(--border-strong)'}
                      strokeWidth={selected ? '2' : '1.2'}
                    />
                    <text
                      x={coords.x + coords.w / 2}
                      y="41"
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill={selected ? 'var(--accent-primary)' : 'var(--text-primary)'}
                    >
                      {node.label}
                    </text>
                    <text
                      x={coords.x + coords.w / 2}
                      y="57"
                      textAnchor="middle"
                      fontSize="9.5"
                      fill="var(--text-secondary)"
                    >
                      {node.sub}
                    </text>
                  </g>
                );
              })}
            </svg>
          )}
        </div>

        <div className="arch-contract-bar" role="status" aria-live="polite">
          <strong translate="no">{activeNode.label}</strong>
          <span style={{ flex: 1, minWidth: 0 }}>{activeNode.contract}</span>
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
