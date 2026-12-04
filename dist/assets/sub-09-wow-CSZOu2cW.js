const t="sub-09-wow",e="WOW 레벨링 데이터 분석 | 조준수 포트폴리오",l="서버·종족·직업 조건을 나눠 레벨링 시간과 이동 거리를 기록한 통제 실험입니다.",i="SUB PROJECT 09 · CONTROLLED EXPERIMENT",a="WOW 레벨링 데이터 분석",s="서버·종족·직업 조건을 똑같이 맞춘 뒤 레벨업 시간과 이동 거리를 재서 가장 빠른 길을 찾은 실험입니다.",n=[{id:"overview",label:"1. 프로젝트 쇼케이스"},{id:"core",label:"2. 내가 만든 핵심"},{id:"troubleshooting",label:"3. 문제 해결 이야기"},{id:"result",label:"4. 결과물 & 회고"}],o={badge:"01 · OVERVIEW",iconText:"S09",cardTitle:"WOW 레벨링 데이터 분석",cardSubtitle:"Experiment · 변인 통제 최적 루트 도출",gallery:[],meta:[{label:"프로젝트 목표",value:"변인 통제 기반 최단 레벨링 검증"},{label:"기간",value:"2024년 2학기 (내부전쟁 기준)"},{label:"장르",chips:["#MMORPG 분석","#레벨링 루트"]},{label:"역할",value:"팀장 · 실험 조건 설계 · 분석"},{label:"핵심 결론",value:"단거리 묶음 퀘스트 시간당 XP 우위 입증"}]},r=`<section class="detail-section-card editorial-body" id="core">
  <div class="detail-section-header"><h2>분석 방법과 데이터</h2><span class="detail-section-badge">02 · DATA &amp; METHOD</span></div>
  <div class="quant-diagram-grid">
    <article class="quant-diagram-card">
      <div class="easy-box-head"><h3>1) 공정 비교를 위한 변인 통제</h3><span class="mechanic-stat-pill">CONTROLLED</span></div>
      <svg viewBox="0 0 360 120" role="img" aria-label="서버 혼잡도, 종족 특성, 직업 변인 통제">
        <rect x="14" y="20" width="98" height="54" rx="8" fill="var(--panel)" stroke="var(--line-strong)"/>
        <text x="63" y="43" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">서버 조건</text>
        <text x="63" y="60" text-anchor="middle" font-size="9" fill="var(--muted)">혼잡도 통제</text>
        <rect x="131" y="20" width="98" height="54" rx="8" fill="var(--blue-subtle)" stroke="var(--blue-text)"/>
        <text x="180" y="43" text-anchor="middle" font-size="10" font-weight="700" fill="var(--blue-text)">종족·직업</text>
        <text x="180" y="60" text-anchor="middle" font-size="9" fill="var(--text-sub)">늑대 vs 판다렌</text>
        <rect x="248" y="20" width="98" height="54" rx="8" fill="var(--panel)" stroke="var(--line-strong)"/>
        <text x="297" y="43" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">1~20Lv 구간</text>
        <text x="297" y="60" text-anchor="middle" font-size="9" fill="var(--muted)">동일 기준 측정</text>
        <text x="180" y="100" text-anchor="middle" font-size="9.5" fill="var(--muted)">외부 변수 왜곡을 제거한 통제 실험 설계</text>
      </svg>
      <ul class="mechanic-clean-list">
        <li>서버 혼잡도·종족·직업 변인 엄격히 통제</li>
        <li>1~20레벨 도달 조건을 동일 환경서 측정</li>
      </ul>
    </article>
    <article class="quant-diagram-card">
      <div class="easy-box-head"><h3>2) 시간 + 이동 거리 동시 측정</h3><span class="mechanic-stat-pill is-gold">4 STAGE</span></div>
      <svg viewBox="0 0 360 120" role="img" aria-label="단일 고보상 vs 단거리 묶음 퀘스트 시간당 경험치">
        <rect x="14" y="20" width="146" height="54" rx="8" fill="var(--panel)" stroke="var(--line-strong)"/>
        <text x="87" y="43" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">원거리 고보상 퀘스트</text>
        <text x="87" y="60" text-anchor="middle" font-size="9" fill="var(--muted)">이동 손실로 효율 하락</text>
        <path d="M164 47h28" stroke="var(--green-text)" stroke-width="1.8"/>
        <rect x="196" y="20" width="150" height="54" rx="8" fill="var(--green-subtle)" stroke="var(--green-text)"/>
        <text x="271" y="43" text-anchor="middle" font-size="10" font-weight="700" fill="var(--green-text)">동선 압축 묶음 처리</text>
        <text x="271" y="60" text-anchor="middle" font-size="9" fill="var(--text-sub)">시간당 경험치 우위</text>
        <text x="180" y="100" text-anchor="middle" font-size="9.5" fill="var(--muted)">4단계 가설 검증 거쳐 최적 레벨링 동선 도출</text>
      </svg>
      <ul class="mechanic-clean-list">
        <li>단순 소요 시간뿐 아니라 이동 거리(동선) 병행 기록</li>
        <li>4단계 가설 검증을 통해 최적 레벨링 루트 도출</li>
      </ul>
    </article>
  </div>
</section>
<section class="detail-section-card editorial-body" id="troubleshooting">
  <div class="detail-section-header"><h2>핵심 발견 및 제안</h2><span class="detail-section-badge">03 · INSIGHT</span></div>
  <div class="easy-box-grid">
    <div class="easy-box"><div class="easy-box-head"><span class="easy-box-title">동선 압축의 시간당 경험치 우위</span><span class="mechanic-stat-pill">XP/HOUR</span></div><ul class="mechanic-clean-list"><li><strong>발견</strong>: 단일 고보상보다 한 구역 묶음 처리가 빠름</li><li><strong>근거</strong>: 원거리 왕복 이동 시간 손실이 보상 차 상쇄</li></ul></div>
    <div class="easy-box"><div class="easy-box-head"><span class="easy-box-title">통제 실험 기준 정립</span><span class="mechanic-stat-pill">실험 원칙</span></div><ul class="mechanic-clean-list"><li><strong>결과</strong>: 4단계 검증 거쳐 최적 레벨링 루트 확정</li><li><strong>배움</strong>: 비교 변인 선통제 시 신뢰 가능한 결론 도출</li></ul></div>
  </div>
</section>
<section class="detail-section-card editorial-body" id="result">
  <div class="detail-section-header"><h2>결과물 링크 &amp; 회고</h2><span class="detail-section-badge">04 · RESULT &amp; TAKEAWAY</span></div>
  <ul class="mechanic-clean-list">
    <li><strong>Google Drive 원본 폴더</strong>: <a href="https://drive.google.com/drive/folders/1IJwcUCyz_8-Hya6bY32y1Wbfsd8-8sE3?usp=drive_link" target="_blank" rel="noopener noreferrer">원본 자료 보기</a></li>
    <li><strong>회고</strong>: 실험 비교 조건 통제가 데이터 분석 신뢰도 결정</li>
  </ul>
</section>`,c={slug:t,title:e,description:l,eyebrow:i,heading:a,subtitle:s,toc:n,overview:o,bodyHtml:r};export{r as bodyHtml,c as default,l as description,i as eyebrow,a as heading,o as overview,t as slug,s as subtitle,e as title,n as toc};
