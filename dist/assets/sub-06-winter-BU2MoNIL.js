const t="sub-06-winter",e="마비노기 모바일 겨울 이벤트 기획 | 조준수 포트폴리오",l="가정 데이터와 3,000만 원 예산 조건 아래 보스 분기·보상 테이블·QA 항목을 설계한 제안입니다.",i="SUB PROJECT 06 · EVENT & QA DESIGN",a="마비노기 모바일 겨울 이벤트 기획",s="3,000만 원 예산 조건에 맞춰 보스전·보상 표·어뷰징(악용) 방지 규칙까지 함께 짠 이벤트 기획안입니다.",n=[{id:"overview",label:"1. 프로젝트 쇼케이스"},{id:"core",label:"2. 내가 만든 핵심"},{id:"troubleshooting",label:"3. 문제 해결 이야기"},{id:"result",label:"4. 결과물 & 회고"}],r={badge:"01 · OVERVIEW",iconText:"S06",cardTitle:"마비노기 모바일 겨울 이벤트 기획",cardSubtitle:"Live Event & QA · 3,000만 원 예산 설계",gallery:[],meta:[{label:"프로젝트 목표",value:"3,000만 원 예산 보스·DB·QA 설계"},{label:"기간",value:"2025.09 ~ 2025.11 (2학년 2학기)"},{label:"장르",chips:["#라이브 이벤트 기획","#QA 설계"]},{label:"역할",value:"팀장 · 기획 · 문서화 · QA 방어"},{label:"핵심 결론",value:"보스 분기·서버 DB·어뷰징 방어 QA 완성"}]},o=`<section class="detail-section-card editorial-body" id="core">
  <div class="detail-section-header"><h2>내가 만든 핵심 설계</h2><span class="detail-section-badge">02 · CORE DESIGN</span></div>
  <div class="quant-diagram-grid">
    <article class="quant-diagram-card">
      <div class="easy-box-head"><h3>1) 3,000만 원 예산 우선순위 배분</h3><span class="mechanic-stat-pill is-gold">3,000만 원</span></div>
      <svg viewBox="0 0 360 120" role="img" aria-label="3,000만원 예산 조건 기반 보스 및 보상 집중">
        <rect x="14" y="20" width="110" height="58" rx="8" fill="var(--gold-subtle)" stroke="var(--gold-text)"/>
        <text x="69" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--gold-text)">3,000만 원 상한</text>
        <text x="69" y="63" text-anchor="middle" font-size="9" fill="var(--text-sub)">가정 데이터 기준</text>
        <path d="M128 49h16" stroke="var(--line-strong)" stroke-width="1.8"/>
        <rect x="148" y="20" width="96" height="58" rx="8" fill="var(--blue-subtle)" stroke="var(--blue-text)"/>
        <text x="196" y="45" text-anchor="middle" font-size="10" font-weight="700" fill="var(--blue-text)">핵심 보스 분기</text>
        <text x="196" y="63" text-anchor="middle" font-size="9" fill="var(--text-sub)">제작 범위 집중</text>
        <path d="M248 49h16" stroke="var(--line-strong)" stroke-width="1.8"/>
        <rect x="268" y="20" width="78" height="58" rx="8" fill="var(--panel)" stroke="var(--line-strong)"/>
        <text x="307" y="45" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">범위 확정</text>
        <text x="307" y="63" text-anchor="middle" font-size="9" fill="var(--muted)">일정 리스크 차단</text>
        <text x="180" y="102" text-anchor="middle" font-size="9.5" fill="var(--muted)">한정 예산 내 보스전·보상 시스템 집중 투자</text>
      </svg>
      <ul class="mechanic-clean-list">
        <li>3,000만 원 예산 한도 내 필수 보스 패턴 집중</li>
        <li>가정 지표 기반 현실적 개발 스코프 산정</li>
      </ul>
    </article>
    <article class="quant-diagram-card">
      <div class="easy-box-head"><h3>2) 보상 테이블 · 서버 DB 명세</h3><span class="mechanic-stat-pill">DB &amp; QA</span></div>
      <svg viewBox="0 0 360 120" role="img" aria-label="서버 저장 DB 테이블 및 QA 방어 체크리스트">
        <rect x="14" y="20" width="102" height="58" rx="8" fill="var(--blue-subtle)" stroke="var(--blue-text)"/>
        <text x="65" y="45" text-anchor="middle" font-size="10" font-weight="700" fill="var(--blue-text)">보상 테이블</text>
        <text x="65" y="63" text-anchor="middle" font-size="9" fill="var(--text-sub)">드롭·교환 비율</text>
        <path d="M120 49h16" stroke="var(--blue-text)" stroke-width="1.8"/>
        <rect x="140" y="20" width="102" height="58" rx="8" fill="var(--panel)" stroke="var(--line-strong)"/>
        <text x="191" y="45" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">DB 칼럼 명세</text>
        <text x="191" y="63" text-anchor="middle" font-size="9" fill="var(--muted)">참여 횟수·수령 상태</text>
        <path d="M246 49h16" stroke="var(--blue-text)" stroke-width="1.8"/>
        <rect x="266" y="20" width="80" height="58" rx="8" fill="var(--green-subtle)" stroke="var(--green-text)"/>
        <text x="306" y="45" text-anchor="middle" font-size="10" font-weight="700" fill="var(--green-text)">QA 방어</text>
        <text x="306" y="63" text-anchor="middle" font-size="9" fill="var(--text-sub)">악용 차단 항목</text>
        <text x="180" y="102" text-anchor="middle" font-size="9.5" fill="var(--muted)">개발자가 바로 읽고 구현할 수 있는 테이블 문서화</text>
      </svg>
      <ul class="mechanic-clean-list">
        <li>서버 저장용 참여 횟수·보상 DB 테이블 명세</li>
        <li>구현 단계 기준 모호성 줄이는 데이터 포맷 정리</li>
      </ul>
    </article>
  </div>
</section>
<section class="detail-section-card editorial-body" id="troubleshooting">
  <div class="detail-section-header"><h2>문제 예방 및 개선 사례</h2><span class="detail-section-badge">03 · QA DEFENSE</span></div>
  <div class="easy-box-grid">
    <div class="easy-box"><div class="easy-box-head"><span class="easy-box-title">어뷰징 시나리오 선차단</span><span class="mechanic-stat-pill is-red">악용 방어</span></div><ul class="mechanic-clean-list"><li><strong>리스크</strong>: 보상 중복 수령 · 비정상 고속 보스 클리어</li><li><strong>해결</strong>: 일일 횟수 제한·서버 시간·중복 지급 차단 명세</li></ul></div>
    <div class="easy-box"><div class="easy-box-head"><span class="easy-box-title">개발-기획 협업 비용 절감</span><span class="mechanic-stat-pill">사전 QA</span></div><ul class="mechanic-clean-list"><li><strong>접근</strong>: 기획 시 개발자·QA 시선으로 허점 선제 차단</li><li><strong>효과</strong>: 구현 후 수정·보안 패치 리워크 최소화</li></ul></div>
  </div>
</section>
<section class="detail-section-card editorial-body" id="result">
  <div class="detail-section-header"><h2>결과물 링크 &amp; 회고</h2><span class="detail-section-badge">04 · RESULT &amp; TAKEAWAY</span></div>
  <ul class="mechanic-clean-list">
    <li><strong>Google Slides 원본 발표자료</strong>: <a href="https://docs.google.com/presentation/d/1_iMslQYJhMA6BSQT9NR7BjqjSNz646v3/edit?usp=sharing&ouid=103720697008629755831&rtpof=true&sd=true" target="_blank" rel="noopener noreferrer">원본 자료 보기</a></li>
    <li><strong>회고</strong>: 기획 초기 DB·QA 방어 설계가 협업 비용 크게 절감</li>
  </ul>
</section>`,d={slug:t,title:e,description:l,eyebrow:i,heading:a,subtitle:s,toc:n,overview:r,bodyHtml:o};export{o as bodyHtml,d as default,l as description,i as eyebrow,a as heading,r as overview,t as slug,s as subtitle,e as title,n as toc};
