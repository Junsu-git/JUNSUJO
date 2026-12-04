const t="sub-01-pawn",e="P(Pawn)의 거짓 | 조준수 포트폴리오",l="체스 기물의 소환과 폰→퀸 승격을 보스 패턴으로 구현한 Unity 3D 액션 프로젝트입니다.",i="SUB PROJECT 01 · UNITY 3D ACTION",a="P(Pawn)의 거짓",n="체스 말들을 소환하고 폰이 퀸으로 변신하는 보스전을 만든 Unity 3D 액션 게임입니다.",s=[{id:"overview",label:"1. 프로젝트 쇼케이스"},{id:"core",label:"2. 내가 만든 핵심"},{id:"troubleshooting",label:"3. 문제 해결 이야기"},{id:"result",label:"4. 결과물 & 회고"}],o={badge:"01 · OVERVIEW",iconText:"S01",cardTitle:"P(Pawn)의 거짓",cardSubtitle:"Unity 3D · 체스 보스 액션",gallery:[],meta:[{label:"프로젝트 목표",value:"체스 기물 패턴·폰 승격 보스전 구현"},{label:"기간",value:"2025.05 ~ 2025.06 (2학년 1학기)"},{label:"장르",chips:["#3D 액션","#보스 러시","#체스 컨셉"]},{label:"역할",value:"PM · 기획 · 보스 AI 프로그래밍"},{label:"핵심 결론",value:"체스 규칙 치환으로 애니메이션 한계 극복"}]},r=`<section class="detail-section-card editorial-body" id="core">
  <div class="detail-section-header"><h2>내가 만든 핵심 기능</h2><span class="detail-section-badge">02 · CORE IMPLEMENTATION</span></div>
  <div class="quant-diagram-grid">
    <article class="quant-diagram-card">
      <div class="easy-box-head"><h3>1) 체스 기물 기반 보스 공격</h3><span class="mechanic-stat-pill">CHESS AI</span></div>
      <svg viewBox="0 0 360 120" role="img" aria-label="체스 기물 이동 규칙 기반 보스 공격">
        <rect x="14" y="20" width="98" height="60" rx="8" fill="var(--blue-subtle)" stroke="var(--blue-text)"/>
        <text x="63" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--blue-text)">나이트</text>
        <text x="63" y="64" text-anchor="middle" font-size="9" fill="var(--text-sub)">L자 점프 강습</text>
        <rect x="131" y="20" width="98" height="60" rx="8" fill="var(--panel)" stroke="var(--line-strong)"/>
        <text x="180" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">비숍</text>
        <text x="180" y="64" text-anchor="middle" font-size="9" fill="var(--muted)">대각선 원거리 탄</text>
        <rect x="248" y="20" width="98" height="60" rx="8" fill="var(--panel)" stroke="var(--line-strong)"/>
        <text x="297" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">룩</text>
        <text x="297" y="64" text-anchor="middle" font-size="9" fill="var(--muted)">십자 직선 돌진</text>
        <text x="180" y="102" text-anchor="middle" font-size="9.5" fill="var(--muted)">정형 이동을 직관적 보스 패턴으로 치환</text>
      </svg>
      <ul class="mechanic-clean-list">
        <li>나이트(점프)·비숍(대각)·룩(직선) 규칙 재해석</li>
        <li>애니메이션 없이도 읽히는 궤적·전조 구현</li>
      </ul>
    </article>
    <article class="quant-diagram-card">
      <div class="easy-box-head"><h3>2) 폰 → 퀸 승격(프로모션)</h3><span class="mechanic-stat-pill is-gold">2 PHASE</span></div>
      <svg viewBox="0 0 360 120" role="img" aria-label="체력 임계치 기반 폰에서 퀸 승격">
        <rect x="14" y="22" width="94" height="54" rx="8" fill="var(--panel)" stroke="var(--line-strong)"/>
        <text x="61" y="45" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">1페이즈 폰</text>
        <text x="61" y="62" text-anchor="middle" font-size="9" fill="var(--muted)">단일 패턴 운용</text>
        <path d="M114 49h16" stroke="var(--line-strong)" stroke-width="1.8"/>
        <rect x="134" y="22" width="88" height="54" rx="8" fill="var(--gold-subtle)" stroke="var(--gold-text)"/>
        <text x="178" y="45" text-anchor="middle" font-size="10" font-weight="700" fill="var(--gold-text)">HP 임계치</text>
        <text x="178" y="62" text-anchor="middle" font-size="9" fill="var(--text-sub)">승격 전환 트리거</text>
        <path d="M226 49h16" stroke="var(--line-strong)" stroke-width="1.8"/>
        <rect x="246" y="22" width="100" height="54" rx="8" fill="var(--green-subtle)" stroke="var(--green-text)"/>
        <text x="296" y="45" text-anchor="middle" font-size="10" font-weight="700" fill="var(--green-text)">2페이즈 퀸</text>
        <text x="296" y="62" text-anchor="middle" font-size="9" fill="var(--text-sub)">전방향 광역 해금</text>
        <text x="180" y="102" text-anchor="middle" font-size="9.5" fill="var(--muted)">기물 패턴·페이즈 상태 분리로 확장 용이</text>
      </svg>
      <ul class="mechanic-clean-list">
        <li>체력 임계치 도달 시 2페이즈 퀸 승격 연출</li>
        <li>기물별 공격 패턴과 페이즈 상태 클래스 분리</li>
      </ul>
    </article>
  </div>
</section>
<section class="detail-section-card editorial-body" id="troubleshooting">
  <div class="detail-section-header"><h2>문제 해결 이야기</h2><span class="detail-section-badge">03 · TROUBLESHOOTING</span></div>
  <div class="easy-box-grid">
    <div class="easy-box"><div class="easy-box-head"><span class="easy-box-title">사례 1. 3D 캐릭터 애니메이션 부족</span><span class="mechanic-stat-pill">기획 전환</span></div><ul class="mechanic-clean-list"><li><strong>원인</strong>: 사람형 3D 모션 부족으로 단조로운 전투</li><li><strong>해결</strong>: 체스 기물·승격 규칙으로 리소스 한계 돌파</li></ul></div>
    <div class="easy-box"><div class="easy-box-head"><span class="easy-box-title">사례 2. 보스 패턴 조건문 비대화</span><span class="mechanic-stat-pill">구조 개선</span></div><ul class="mechanic-clean-list"><li><strong>원인</strong>: 기물·페이즈 증가로 if/else 분기 폭증</li><li><strong>해결</strong>: 패턴·상태 분리로 신규 패턴 추가 간소화</li></ul></div>
  </div>
</section>
<section class="detail-section-card editorial-body" id="result">
  <div class="detail-section-header"><h2>결과물 링크 &amp; 회고</h2><span class="detail-section-badge">04 · RESULT &amp; TAKEAWAY</span></div>
  <ul class="mechanic-clean-list">
    <li><strong>Google Drive 원본 폴더</strong>: <a href="https://drive.google.com/drive/folders/1LxvotH4PihZdf-3wZOud4AmL4CHyXiCf?usp=drive_link" target="_blank" rel="noopener noreferrer">원본 자료 보기</a></li>
    <li><strong>회고</strong>: 부족한 리소스는 콘셉트·규칙 재설계로 극복 가능</li>
  </ul>
</section>`,d={slug:t,title:e,description:l,eyebrow:i,heading:a,subtitle:n,toc:s,overview:o,bodyHtml:r};export{r as bodyHtml,d as default,l as description,i as eyebrow,a as heading,o as overview,t as slug,n as subtitle,e as title,s as toc};
