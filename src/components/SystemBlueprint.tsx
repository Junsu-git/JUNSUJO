import { type KeyboardEvent, useState } from 'react';
import { Link } from 'react-router-dom';

interface ArchNode {
  id: string;
  label: string;
  sub: string;
  icon: string;
  invertDark?: boolean;
  contract: string;
}

interface BlueprintTab {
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

const BLUEPRINT_TABS: BlueprintTab[] = [
  {
    id: 'client',
    code: '01 · UNITY',
    label: '4계층 클라이언트',
    filePath: 'Pharmacy/Core/GameManager.cs',
    nodes: [
      {
        id: 'core',
        label: 'Core',
        sub: 'Init · CSV',
        icon: './assets/icons/ui-cpu.svg',
        invertDark: true,
        contract: 'GameManager · CSVDataManager — 정적 데이터 초기화 및 단일 게임 상태 소유'
      },
      {
        id: 'view',
        label: 'View',
        sub: 'Cam · HUD',
        icon: './assets/icons/ui-layers.svg',
        invertDark: true,
        contract: 'Camera / HUD — Action·event 구독 전용으로 규칙 레이어 직접 수정 차단'
      },
      {
        id: 'rule',
        label: 'Rule',
        sub: 'Loop · Async',
        icon: './assets/icons/ui-shield-check.svg',
        invertDark: true,
        contract: '24시간 영업 루프 · UniTask 기반 카메라 연출 및 입력 잠금 상태 제어'
      },
      {
        id: 'actor',
        label: 'Actor',
        sub: 'Addressables',
        icon: './assets/icons/unity.svg',
        invertDark: true,
        contract: 'NPCFactory + Addressables — CSV 18종 NPC 외모·대사 동적 조립 (89.4MB)'
      }
    ],
    specs: [
      { key: 'DEPENDENCY', value: 'Core → View → Rule → Actor 단방향 분리' },
      { key: 'DATA PIPELINE', value: 'CSV 18종 NPC → NPCFactory 동적 조립' },
      { key: 'ASYNC FLOW', value: 'UniTask 카메라 시퀀스 · 입력 잠금 제어' },
      { key: 'VERIFICATION', value: '89.4MB 빌드 · NUnit 규칙 단위 검증' }
    ],
    tags: ['Unity 3D', 'C#', 'UniTask', 'Addressables'],
    route: '/projects/project-01-pharmacy',
    linkText: '약국 프로젝트 상세'
  },
  {
    id: 'network',
    code: '02 · TCP · DB',
    label: '네트워크 · 캐시 연동',
    filePath: 'RootMarket.Server/CacheIntegritySync.cs',
    nodes: [
      {
        id: 'supabase',
        label: 'Supabase',
        sub: '원본 DB',
        icon: './assets/icons/supabase.svg',
        contract: 'Supabase Origin DB — 마스터 아이템·계정·매치 원본 저장소 관리'
      },
      {
        id: 'server',
        label: 'C# TCP Server',
        sub: '캐시 · 무결성',
        icon: './assets/icons/ui-server.svg',
        invertDark: true,
        contract: '원본 기반 메모리 캐시 생성 · 무결성 검증 · SemaphoreSlim 직렬 송신'
      },
      {
        id: 'client',
        label: 'Unity Client',
        sub: '16B 패킷 수신',
        icon: './assets/icons/unity.svg',
        invertDark: true,
        contract: '16B 길이 프리픽스 프레이밍 파싱 및 멀티플레이 로비·경매 상태 반영'
      }
    ],
    specs: [
      { key: 'DATA SOURCE', value: 'Supabase 원본 → C# 서버 메모리 캐시 생성' },
      { key: 'INTEGRITY', value: '원본–캐시 무결성 검사 · 16B TCP 프레이밍' },
      { key: 'WORKFLOW', value: 'AI 협업 공용 프로토콜(DTO) · 분할/병합 테스트' },
      { key: 'RECOGNITION', value: '2026-2학기 캡스톤 디자인 우수작품 선정' }
    ],
    tags: ['C#', '.NET TCP', 'Supabase', 'Cache Sync'],
    route: '/projects/project-04-capstone',
    linkText: '캡스톤 아키텍처 보기'
  },
  {
    id: 'telemetry',
    code: '03 · SQLD',
    label: '4계층 로그 · SQL',
    filePath: 'GamePlayLogger/Schema_4Tier.sql',
    nodes: [
      {
        id: 'session',
        label: 'Play Session',
        sub: '14일 · 39종',
        icon: './assets/icons/ui-terminal.svg',
        invertDark: true,
        contract: '14일간 누적 세션 및 39종 타이틀 정량 플레이 기준 수집'
      },
      {
        id: 'logger',
        label: '4-Tier Logger',
        sub: 'Session · BM',
        icon: './assets/icons/ui-database.svg',
        invertDark: true,
        contract: 'Session / Combat / Tech / BM 4계층 구조화 로그 스키마 설계'
      },
      {
        id: 'sql',
        label: 'SQL & Metrics',
        sub: '인덱스 · 검증',
        icon: './assets/icons/postgres.svg',
        contract: '표시 전투력 vs 실데미지 괴리 검증 · MySQL 실행 계획(Cost) 인덱스 튜닝'
      }
    ],
    specs: [
      { key: 'LOG WINDOW', value: '14일 4계층 실측 플레이 로그 스키마' },
      { key: 'VALIDATION', value: '표시 전투력 vs 실데미지 괴리 분석' },
      { key: 'BENCHMARK', value: 'TOP50 · 8종 키워드 덱 실측 데이터' },
      { key: 'CREDENTIAL', value: 'SQLD 자격 · Comento 데이터 직무부트캠프 수료' }
    ],
    tags: ['SQLD', 'MySQL', 'GamePlayLogger', 'QA'],
    route: '/projects/sub-07-maple',
    linkText: '데이터 분석 상세 보기'
  }
];

export default function SystemBlueprint() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [activeNodeIdx, setActiveNodeIdx] = useState(0);

  const current = BLUEPRINT_TABS[activeIdx];
  const activeNode = current.nodes[activeNodeIdx] ?? current.nodes[0];

  const handleSelectTab = (idx: number) => {
    setActiveIdx(idx);
    setActiveNodeIdx(0);
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = -1;
    if (event.key === 'ArrowRight') next = (index + 1) % BLUEPRINT_TABS.length;
    else if (event.key === 'ArrowLeft')
      next = (index - 1 + BLUEPRINT_TABS.length) % BLUEPRINT_TABS.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = BLUEPRINT_TABS.length - 1;
    if (next >= 0) {
      event.preventDefault();
      handleSelectTab(next);
      document.getElementById(`bp-tab-${BLUEPRINT_TABS[next].id}`)?.focus();
    }
  };

  return (
    <div className="blueprint-shell hud-frame">
      <div className="blueprint-top">
        <div className="blueprint-tabs" role="tablist" aria-label="시스템 아키텍처 모듈 선택">
          {BLUEPRINT_TABS.map((tab, idx) => (
            <button
              key={tab.id}
              id={`bp-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={idx === activeIdx}
              aria-controls={`bp-panel-${tab.id}`}
              className="blueprint-tab"
              onClick={() => handleSelectTab(idx)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
            >
              <span className="mono" style={{ marginRight: 6, opacity: 0.72 }}>
                {tab.code}
              </span>
              {tab.label}
            </button>
          ))}
        </div>
        <span className="blueprint-path" translate="no">
          {current.filePath}
        </span>
      </div>

      <div
        id={`bp-panel-${current.id}`}
        role="tabpanel"
        aria-labelledby={`bp-tab-${current.id}`}
        className="blueprint-body"
      >
        <div className="blueprint-canvas">
          <div className="blueprint-flow" aria-label="아키텍처 데이터 흐름 노드">
            {current.nodes.map((node, idx) => (
              <div className="blueprint-node-wrap" key={node.id}>
                <button
                  type="button"
                  className={`blueprint-node${idx === activeNodeIdx ? ' is-active' : ''}`}
                  aria-pressed={idx === activeNodeIdx}
                  onClick={() => setActiveNodeIdx(idx)}
                >
                  <span className="blueprint-node-icon" aria-hidden="true">
                    <img
                      src={node.icon}
                      alt=""
                      width={18}
                      height={18}
                      className={node.invertDark ? 'icon-invert-dark' : undefined}
                    />
                  </span>
                  <strong>{node.label}</strong>
                  <small>{node.sub}</small>
                </button>
                {idx < current.nodes.length - 1 ? (
                  <span className="blueprint-arrow" aria-hidden="true">
                    →
                  </span>
                ) : null}
              </div>
            ))}
          </div>

          <div
            key={`${current.id}-${activeNode.id}`}
            className="blueprint-contract stage-swap"
            role="status"
            aria-live="polite"
          >
            <span className="blueprint-contract-label" translate="no">
              SELECTED NODE · {activeNode.label.toUpperCase()}
            </span>
            <p>{activeNode.contract}</p>
          </div>
        </div>

        <div className="blueprint-inspector">
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
              {current.tags.map((tag) => (
                <span key={tag} className="chip chip-accent">
                  {tag}
                </span>
              ))}
            </div>
            <dl className="blueprint-specs">
              {current.specs.map((spec) => (
                <div className="blueprint-spec-row" key={spec.key}>
                  <dt translate="no">{spec.key}</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="blueprint-foot">
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              노드를 클릭하면 계층별 책임을 확인할 수 있습니다.
            </span>
            <Link className="btn-primary" to={current.route}>
              {current.linkText}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
