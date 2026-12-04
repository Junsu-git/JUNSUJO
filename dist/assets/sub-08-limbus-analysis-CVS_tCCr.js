const e="sub-08-limbus-analysis",t="림버스 거울던전 클리어 타임 분석 | 조준수 포트폴리오",l="전체 클리어 시간과 순수 전투 시간을 나눠 8종 키워드 덱의 효율을 비교한 분석입니다.",i="SUB PROJECT 08 · PLAY DATA ANALYSIS",a="림버스 거울던전 클리어 타임 분석",s="전체 클리어 시간에서 '순수 싸우는 시간'과 '이동·로딩 시간'을 나눠 8개 덱의 효율을 비교한 분석입니다.",n=[{id:"overview",label:"1. 프로젝트 쇼케이스"},{id:"core",label:"2. 내가 만든 핵심"},{id:"troubleshooting",label:"3. 문제 해결 이야기"},{id:"result",label:"4. 결과물 & 회고"}],r={badge:"01 · OVERVIEW",iconText:"S08",cardTitle:"림버스 거울던전 클리어 타임 분석",cardSubtitle:"Play Data · 8종 덱 효율 교차 분석",gallery:[],meta:[{label:"프로젝트 목표",value:"8종 덱 전체·순수 전투 시간 비교"},{label:"기간",value:"2024.08 ~ 2024.11 (1학년 2학기)"},{label:"장르",chips:["#턴제 RPG 분석","#클리어 타임"]},{label:"역할",value:"1인 설계 · 실측 · 분석"},{label:"핵심 결론",value:"비전투·연출 구간이 전체 효율 좌우"}]},o=`<section class="detail-section-card editorial-body" id="core">
  <div class="detail-section-header"><h2>분석 방법과 데이터</h2><span class="detail-section-badge">02 · DATA &amp; METHOD</span></div>
  <div class="quant-diagram-grid">
    <article class="quant-diagram-card">
      <div class="easy-box-head"><h3>1) 순수 전투 vs 비전투 시간 분리</h3><span class="mechanic-stat-pill">TIME SPLIT</span></div>
      <svg viewBox="0 0 360 120" role="img" aria-label="순수 전투 시간과 이동 로딩 비전투 시간 분리">
        <rect x="14" y="24" width="190" height="44" rx="6" fill="var(--blue-subtle)" stroke="var(--blue-text)"/>
        <text x="109" y="50" text-anchor="middle" font-size="10" font-weight="700" fill="var(--blue-text)">순수 전투 시간</text>
        <rect x="208" y="24" width="138" height="44" rx="6" fill="var(--gold-subtle)" stroke="var(--gold-text)"/>
        <text x="277" y="50" text-anchor="middle" font-size="10" font-weight="700" fill="var(--gold-text)">이동·선택지·연출</text>
        <text x="180" y="96" text-anchor="middle" font-size="9.5" fill="var(--muted)">선택지·로딩 편차 제거를 위해 스톱워치 분리 측정</text>
      </svg>
      <ul class="mechanic-clean-list">
        <li>총 클리어 시간에서 순수 전투·비전투 구간 분리</li>
        <li>이동·선택지·로딩 변수를 떼어낸 순수 덱 속도 측정</li>
      </ul>
    </article>
    <article class="quant-diagram-card">
      <div class="easy-box-head"><h3>2) 8종 키워드 덱 가설 vs 실측 대조</h3><span class="mechanic-stat-pill is-gold">8 DECKS</span></div>
      <svg viewBox="0 0 360 120" role="img" aria-label="8종 키워드 덱 사전 가설과 실측 결과 비교">
        <rect x="14" y="22" width="144" height="52" rx="8" fill="var(--panel)" stroke="var(--line-strong)"/>
        <text x="86" y="44" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">사전 가설 (예상)</text>
        <text x="86" y="60" text-anchor="middle" font-size="9" fill="var(--muted)">최속 덱 순위 예측</text>
        <path d="M164 48h28" stroke="var(--blue-text)" stroke-width="1.8"/>
        <rect x="196" y="22" width="150" height="52" rx="8" fill="var(--blue-subtle)" stroke="var(--blue-text)"/>
        <text x="271" y="44" text-anchor="middle" font-size="10" font-weight="700" fill="var(--blue-text)">8종 덱 실측 기록</text>
        <text x="271" y="60" text-anchor="middle" font-size="9" fill="var(--text-sub)">전체 vs 전투 나란히 비교</text>
        <text x="180" y="96" text-anchor="middle" font-size="9.5" fill="var(--muted)">사전 예측과 실측 데이터 편차 원인 분석</text>
      </svg>
      <ul class="mechanic-clean-list">
        <li>사전 수립 가설과 8종 키워드 덱 실측 나란히 대조</li>
        <li>전투·비전투 비율 차이에 따른 체감 왜곡 규명</li>
      </ul>
    </article>
  </div>
</section>
<section class="detail-section-card editorial-body" id="troubleshooting">
  <div class="detail-section-header"><h2>핵심 발견 및 제안</h2><span class="detail-section-badge">03 · INSIGHT</span></div>
  <div class="easy-box-grid">
    <div class="easy-box"><div class="easy-box-head"><span class="easy-box-title">전투 속도 ≠ 전체 클리어 속도</span><span class="mechanic-stat-pill">핵심 발견</span></div><ul class="mechanic-clean-list"><li><strong>발견</strong>: 연출 길이·선택지·운 변수가 전체 시간 좌우</li><li><strong>원인</strong>: 전투 외 구간의 누적 지연 비중이 큼</li></ul></div>
    <div class="easy-box"><div class="easy-box-head"><span class="easy-box-title">측정 시야 확장</span><span class="mechanic-stat-pill">분석 교훈</span></div><ul class="mechanic-clean-list"><li><strong>교훈</strong>: 던전 효율 개선은 비전투 구간 동시 최적화 필요</li><li><strong>습관</strong>: 1학년 때부터 스톱워치 분해 측정 루틴 확립</li></ul></div>
  </div>
</section>
<section class="detail-section-card editorial-body" id="result">
  <div class="detail-section-header"><h2>결과물 링크 &amp; 회고</h2><span class="detail-section-badge">04 · RESULT &amp; TAKEAWAY</span></div>
  <ul class="mechanic-clean-list">
    <li><strong>Google Drive 전체 폴더</strong>: <a href="https://drive.google.com/drive/folders/1fJn1VjWk1H7s7iqmohmELIGY9iguxvQB?usp=drive_link" target="_blank" rel="noopener noreferrer">원본 자료 보기</a></li>
    <li><strong>보고서 1·2·3</strong>: <a href="https://drive.google.com/file/d/1z8oY_9BaSenRNOSZL7IsM8ag__Qrry44/view?usp=drive_link" target="_blank" rel="noopener noreferrer">파일1</a>·<a href="https://drive.google.com/file/d/16buezz_NSJ-Xd4ahOqlMzXbtRiLtznzy/view?usp=drive_link" target="_blank" rel="noopener noreferrer">파일2</a>·<a href="https://drive.google.com/file/d/1mlPQ3nrXhCTa4ukE5LSuT2OzS0m8yMiZ/view?usp=drive_link" target="_blank" rel="noopener noreferrer">파일3</a></li>
    <li><strong>회고</strong>: 체감 대신 스톱워치 분해 측정으로 근거 제시</li>
  </ul>
</section>`,d={slug:e,title:t,description:l,eyebrow:i,heading:a,subtitle:s,toc:n,overview:r,bodyHtml:o};export{o as bodyHtml,d as default,l as description,i as eyebrow,a as heading,r as overview,e as slug,s as subtitle,t as title,n as toc};
