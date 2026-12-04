const t="sub-03-damda",e="담다(DamDa) 앱 기획 | 조준수 포트폴리오",l="네트워크·로컬·1:1 연결 모드와 17개 화면의 스마트폰 PIP 송출 UX를 설계한 기획안입니다.",i="SUB PROJECT 03 · APP UX PLANNING",a="담다(DamDa) 앱 기획",s="스마트폰 작은 화면(PIP)과 연결 모드를 활용해 17개 화면으로 설계한 앱 기획안입니다.",n=[{id:"overview",label:"1. 프로젝트 쇼케이스"},{id:"core",label:"2. 내가 만든 핵심"},{id:"troubleshooting",label:"3. 문제 해결 이야기"},{id:"result",label:"4. 결과물 & 회고"}],o={badge:"01 · OVERVIEW",iconText:"S03",cardTitle:"담다(DamDa) 앱 기획",cardSubtitle:"App UX · 17개 화면 스토리보드",gallery:[],meta:[{label:"프로젝트 목표",value:"3종 연결 모드·17개 PIP 화면 기획"},{label:"기간",value:"2025.03 ~ 2025.06 (2학년 1학기)"},{label:"장르",chips:["#모바일 앱 기획","#유틸리티 UX"]},{label:"역할",value:"1인 기획 (화면 · 스토리보드 · 전략)"},{label:"핵심 결론",value:"17장 스토리보드 · OS 권한 제약 검토"}]},r=`<section class="detail-section-card editorial-body" id="core">
  <div class="detail-section-header"><h2>내가 만든 핵심 설계</h2><span class="detail-section-badge">02 · CORE DESIGN</span></div>
  <div class="quant-diagram-grid">
    <article class="quant-diagram-card">
      <div class="easy-box-head"><h3>1) 상황별 3가지 연결 모드</h3><span class="mechanic-stat-pill">3 MODES</span></div>
      <svg viewBox="0 0 360 120" role="img" aria-label="네트워크, 로컬, 1:1 연결 모드 분리">
        <rect x="14" y="18" width="102" height="62" rx="8" fill="var(--blue-subtle)" stroke="var(--blue-text)"/>
        <text x="65" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="var(--blue-text)">네트워크 연결</text>
        <text x="65" y="60" text-anchor="middle" font-size="9" fill="var(--text-sub)">인터넷 원격 공유</text>
        <rect x="129" y="18" width="102" height="62" rx="8" fill="var(--panel)" stroke="var(--line-strong)"/>
        <text x="180" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">로컬 연결</text>
        <text x="180" y="60" text-anchor="middle" font-size="9" fill="var(--muted)">근거리 기기 연동</text>
        <rect x="244" y="18" width="102" height="62" rx="8" fill="var(--panel)" stroke="var(--line-strong)"/>
        <text x="295" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">1:1 직접 연결</text>
        <text x="295" y="60" text-anchor="middle" font-size="9" fill="var(--muted)">개인 전용 송출</text>
        <text x="180" y="102" text-anchor="middle" font-size="9.5" fill="var(--muted)">연결 환경별 진입 분기 설계</text>
      </svg>
      <ul class="mechanic-clean-list">
        <li>인터넷·근거리·1:1 환경별 3종 연결 방식 분리</li>
        <li>상황별 연결 전환 흐름·비즈니스 전략 수립</li>
      </ul>
    </article>
    <article class="quant-diagram-card">
      <div class="easy-box-head"><h3>2) 17개 화면 스토리보드 · PIP UX</h3><span class="mechanic-stat-pill is-gold">17 SCREENS</span></div>
      <svg viewBox="0 0 360 120" role="img" aria-label="17개 와이어프레임 및 PIP 소형 창 송출 UX">
        <rect x="18" y="14" width="128" height="88" rx="8" fill="var(--panel)" stroke="var(--line-strong)"/>
        <text x="82" y="44" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">타 앱 사용 중</text>
        <rect x="90" y="54" width="48" height="36" rx="4" fill="var(--blue-subtle)" stroke="var(--blue-text)" stroke-width="1.5"/>
        <text x="114" y="75" text-anchor="middle" font-size="9" font-weight="700" fill="var(--blue-text)">PIP 창</text>
        <path d="M156 58h24" stroke="var(--blue-text)" stroke-width="1.8"/>
        <rect x="188" y="18" width="154" height="80" rx="8" fill="var(--panel)" stroke="var(--line)"/>
        <text x="265" y="45" text-anchor="middle" font-size="10" font-weight="700" fill="var(--blue-text)">17개 화면 스토리보드</text>
        <text x="265" y="64" text-anchor="middle" font-size="9" fill="var(--text-sub)">버튼 위치·동선 정의</text>
        <text x="265" y="80" text-anchor="middle" font-size="9" fill="var(--muted)">상시 조작 최소화 설계</text>
      </svg>
      <ul class="mechanic-clean-list">
        <li>타 앱 사용 중 작은 창(PIP) 상시 송출 UI</li>
        <li>버튼 동선·화면 전이 17개 스토리보드 완성</li>
      </ul>
    </article>
  </div>
</section>
<section class="detail-section-card editorial-body" id="troubleshooting">
  <div class="detail-section-header"><h2>개선 및 고민 사례</h2><span class="detail-section-badge">03 · REVIEW</span></div>
  <div class="easy-box-grid">
    <div class="easy-box"><div class="easy-box-head"><span class="easy-box-title">기술 한계 사전 점검</span><span class="mechanic-stat-pill">OS 제약</span></div><ul class="mechanic-clean-list"><li><strong>검토</strong>: Android·iOS 백그라운드 상시 송출 제한 확인</li><li><strong>조치</strong>: OS 권한·배터리·발열 제약 사전 문서화</li></ul></div>
    <div class="easy-box"><div class="easy-box-head"><span class="easy-box-title">기획-개발 연계 교훈</span><span class="mechanic-stat-pill">실현성</span></div><ul class="mechanic-clean-list"><li><strong>판단</strong>: 구현 불가능한 화면은 개발 단계서 재작업 유발</li><li><strong>결과</strong>: 화면 설계 단계서 OS 제약 선검토 원칙 확립</li></ul></div>
  </div>
</section>
<section class="detail-section-card editorial-body" id="result">
  <div class="detail-section-header"><h2>결과물 링크 &amp; 회고</h2><span class="detail-section-badge">04 · RESULT &amp; TAKEAWAY</span></div>
  <ul class="mechanic-clean-list">
    <li><strong>Google Drive 원본 폴더</strong>: <a href="https://drive.google.com/drive/folders/1Uul86MplhfvhWhfUq053vXwSmoJLgAEi?usp=drive_link" target="_blank" rel="noopener noreferrer">원본 자료 보기</a></li>
    <li><strong>회고</strong>: 시각 완성도와 모바일 OS 구현 가능성 동시 검증</li>
  </ul>
</section>`,d={slug:t,title:e,description:l,eyebrow:i,heading:a,subtitle:s,toc:n,overview:o,bodyHtml:r};export{r as bodyHtml,d as default,l as description,i as eyebrow,a as heading,o as overview,t as slug,s as subtitle,e as title,n as toc};
