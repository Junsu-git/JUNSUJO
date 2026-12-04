const t="sub-04-limbus-ui",e="림버스 컴퍼니 도감 UX/UI | 조준수 포트폴리오",i="Figma 컬러 변수·텍스트 스타일과 다크·라이트 테마를 활용한 팬 메이드 앱 프로토타입입니다.",l="SUB PROJECT 04 · FIGMA UX/UI",a="림버스 컴퍼니 도감 UX/UI",n="게임 캐릭터와 정보를 쉽게 찾아볼 수 있게 Figma로 만든 팬 메이드 도감 앱 디자인입니다.",s=[{id:"overview",label:"1. 프로젝트 쇼케이스"},{id:"core",label:"2. 내가 만든 핵심"},{id:"troubleshooting",label:"3. 문제 해결 이야기"},{id:"result",label:"4. 결과물 & 회고"}],o={badge:"01 · OVERVIEW",iconText:"S04",cardTitle:"림버스 컴퍼니 도감 UX/UI",cardSubtitle:"Figma · 다크/라이트 테마 프로토타입",gallery:[],meta:[{label:"프로젝트 목표",value:"Figma 변수 토큰·다크·라이트 도감 제작"},{label:"기간",value:"2025.09 ~ 2025.11 (2학년 2학기)"},{label:"장르",chips:["#게임 도감 앱","#UX/UI 디자인"]},{label:"역할",value:"1인 UX/UI 설계 · 프로토타이핑"},{label:"핵심 결론",value:"변수 기반 테마 전환·인터랙티브 프로토타입"}]},r=`<section class="detail-section-card editorial-body" id="core">
  <div class="detail-section-header"><h2>내가 만든 핵심 설계</h2><span class="detail-section-badge">02 · CORE DESIGN</span></div>
  <div class="quant-diagram-grid">
    <article class="quant-diagram-card">
      <div class="easy-box-head"><h3>1) 컬러 변수 토큰 · 테마 전환</h3><span class="mechanic-stat-pill">VARIABLES</span></div>
      <svg viewBox="0 0 360 120" role="img" aria-label="Figma 시맨틱 변수 및 라이트 다크 전환">
        <rect x="12" y="20" width="110" height="72" rx="8" fill="var(--blue-subtle)" stroke="var(--blue-text)"/>
        <text x="67" y="44" text-anchor="middle" font-size="10" font-weight="700" fill="var(--blue-text)">Semantic Token</text>
        <text x="67" y="62" text-anchor="middle" font-size="9" fill="var(--text-sub)">bg · surface · text</text>
        <text x="67" y="78" text-anchor="middle" font-size="9" fill="var(--muted)">텍스트 스타일 통합</text>
        <path d="M126 56h18" stroke="var(--line-strong)" stroke-width="1.8"/>
        <rect x="148" y="20" width="94" height="72" rx="8" fill="#ffffff" stroke="var(--line-strong)"/>
        <text x="195" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#202222">Light Mode</text>
        <text x="195" y="66" text-anchor="middle" font-size="9" fill="#4b5050">주간 시인성</text>
        <rect x="254" y="20" width="94" height="72" rx="8" fill="#1e2021" stroke="var(--line-strong)"/>
        <text x="301" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#f4f4ef">Dark Mode</text>
        <text x="301" y="66" text-anchor="middle" font-size="9" fill="#b0b6ae">야간 눈부심 완화</text>
      </svg>
      <ul class="mechanic-clean-list">
        <li>고정 색상 대신 역할별 시맨틱 컬러 변수 적용</li>
        <li>변수 모드 스위치로 다크·라이트 일괄 전환</li>
      </ul>
    </article>
    <article class="quant-diagram-card">
      <div class="easy-box-head"><h3>2) 인터랙티브 화면 플로우</h3><span class="mechanic-stat-pill is-gold">PROTOTYPE</span></div>
      <svg viewBox="0 0 360 120" role="img" aria-label="도감 목록과 상세 화면 인터랙티브 연결">
        <rect x="16" y="22" width="102" height="58" rx="8" fill="var(--panel)" stroke="var(--line-strong)"/>
        <text x="67" y="44" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">도감 목록 카드</text>
        <text x="67" y="62" text-anchor="middle" font-size="9" fill="var(--muted)">핵심 요약만 노출</text>
        <path d="M122 51h24" stroke="var(--blue-text)" stroke-width="1.8"/>
        <rect x="150" y="22" width="194" height="58" rx="8" fill="var(--blue-subtle)" stroke="var(--blue-text)"/>
        <text x="247" y="44" text-anchor="middle" font-size="10" font-weight="700" fill="var(--blue-text)">캐릭터·스킬 상세 뷰</text>
        <text x="247" y="62" text-anchor="middle" font-size="9" fill="var(--text-sub)">탭 전환 · 아코디언 접기 확장</text>
        <text x="180" y="102" text-anchor="middle" font-size="9.5" fill="var(--muted)">실제 클릭·전환 가능한 프로토타입 연결</text>
      </svg>
      <ul class="mechanic-clean-list">
        <li>정적 목업이 아닌 클릭·이동 인터랙션 연결</li>
        <li>도감 카드→상세 수치 탭 탐색 흐름 검증</li>
      </ul>
    </article>
  </div>
</section>
<section class="detail-section-card editorial-body" id="troubleshooting">
  <div class="detail-section-header"><h2>개선 및 고민 사례</h2><span class="detail-section-badge">03 · REVIEW</span></div>
  <div class="easy-box-grid">
    <div class="easy-box"><div class="easy-box-head"><span class="easy-box-title">고밀도 도감 정보 시선 정리</span><span class="mechanic-stat-pill">계층화</span></div><ul class="mechanic-clean-list"><li><strong>이슈</strong>: 스킬·키워드·수치 과밀로 텍스트 밀집</li><li><strong>해결</strong>: 카드 앞면 요약 노출 · 세부 수치 탭 분리</li></ul></div>
    <div class="easy-box"><div class="easy-box-head"><span class="easy-box-title">포트폴리오 CSS 시스템 확장</span><span class="mechanic-stat-pill">토큰 응용</span></div><ul class="mechanic-clean-list"><li><strong>적용</strong>: Figma 변수 경험으로 웹 CSS 변수 설계</li><li><strong>효과</strong>: 다크·라이트 테마 전환 유지보수성 확보</li></ul></div>
  </div>
</section>
<section class="detail-section-card editorial-body" id="result">
  <div class="detail-section-header"><h2>결과물 링크 &amp; 회고</h2><span class="detail-section-badge">04 · RESULT &amp; TAKEAWAY</span></div>
  <ul class="mechanic-clean-list">
    <li><strong>디자인 가이드</strong>: <a href="https://www.figma.com/design/JgMkFI5NHLHANS3aYwS0mt/2025_UX-UI_ESE?node-id=32-358&t=VtuRvZKp4iAvOc7s-1" target="_blank" rel="noopener noreferrer">Figma 원본 보기</a></li>
    <li><strong>인터랙티브 프로토타입</strong>: <a href="https://www.figma.com/proto/JgMkFI5NHLHANS3aYwS0mt/2025_UX-UI_ESE?node-id=32-361&t=EeKy2zJknoWSslBb-0&scaling=min-zoom&content-scaling=fixed&page-id=32%3A358&starting-point-node-id=32%3A361" target="_blank" rel="noopener noreferrer">직접 실행하기</a></li>
    <li><strong>회고</strong>: 디자인 토큰 구조화가 실무 CSS 구현에 직결</li>
  </ul>
</section>`,c={slug:t,title:e,description:i,eyebrow:l,heading:a,subtitle:n,toc:s,overview:o,bodyHtml:r};export{r as bodyHtml,c as default,i as description,l as eyebrow,a as heading,o as overview,t as slug,n as subtitle,e as title,s as toc};
