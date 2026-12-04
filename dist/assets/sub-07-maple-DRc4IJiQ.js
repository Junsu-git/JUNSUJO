const e="sub-07-maple",t="메이플 키우기 데이터 분석 | 조준수 포트폴리오",l="14일간 4개 계층의 지표를 기록하고 표시 전투력과 실제 데미지의 차이를 비교한 QA·밸런스 분석입니다.",i="SUB PROJECT 07 · QA & DATA ANALYSIS",a="메이플 키우기 데이터 분석",s="14일 동안 플레이 데이터를 직접 기록해 화면에 보이는 전투력과 실제 데미지가 얼마나 다른지 비교한 분석입니다.",n=[{id:"overview",label:"1. 프로젝트 쇼케이스"},{id:"core",label:"2. 내가 만든 핵심"},{id:"troubleshooting",label:"3. 문제 해결 이야기"},{id:"result",label:"4. 결과물 & 회고"}],r={badge:"01 · OVERVIEW",iconText:"S07",cardTitle:"메이플 키우기 데이터 분석",cardSubtitle:"QA · 14일 실측 밸런스 분석",gallery:[],meta:[{label:"프로젝트 목표",value:"14일 로그로 표시 전투력·실데미지 검증"},{label:"기간",value:"2026.03 ~ 2026.06 (14일 실측)"},{label:"장르",chips:["#방치형 RPG 분석","#QA 데이터"]},{label:"역할",value:"팀장 · 로깅 기준 설계 · 분석"},{label:"핵심 결론",value:"전투력 왜곡 구간 도출 · SWTestQA 정리"}]},o=`<section class="detail-section-card editorial-body" id="core">
  <div class="detail-section-header"><h2>분석 방법과 데이터</h2><span class="detail-section-badge">02 · DATA &amp; METHOD</span></div>
  <div class="quant-diagram-grid">
    <article class="quant-diagram-card">
      <div class="easy-box-head"><h3>1) 14일 4계층 로깅 모델 설계</h3><span class="mechanic-stat-pill">14 DAYS</span></div>
      <svg viewBox="0 0 360 120" role="img" aria-label="스펙, 표시 전투력, 실제 데미지, 사냥 효율 4계층 로깅">
        <rect x="12" y="18" width="76" height="54" rx="6" fill="var(--panel)" stroke="var(--line-strong)"/>
        <text x="50" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">1. 스펙</text>
        <text x="50" y="58" text-anchor="middle" font-size="8.5" fill="var(--muted)">변인 입력</text>
        <rect x="96" y="18" width="84" height="54" rx="6" fill="var(--blue-subtle)" stroke="var(--blue-text)"/>
        <text x="138" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--blue-text)">2. 표시 전투력</text>
        <text x="138" y="58" text-anchor="middle" font-size="8.5" fill="var(--text-sub)">UI 노출 수치</text>
        <rect x="188" y="18" width="80" height="54" rx="6" fill="var(--gold-subtle)" stroke="var(--gold-text)"/>
        <text x="228" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--gold-text)">3. 실데미지</text>
        <text x="228" y="58" text-anchor="middle" font-size="8.5" fill="var(--text-sub)">타격 실측</text>
        <rect x="276" y="18" width="72" height="54" rx="6" fill="var(--green-subtle)" stroke="var(--green-text)"/>
        <text x="312" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--green-text)">4. 효율</text>
        <text x="312" y="58" text-anchor="middle" font-size="8.5" fill="var(--text-sub)">사냥 속도</text>
        <text x="180" y="98" text-anchor="middle" font-size="9.5" fill="var(--muted)">행·열 스키마와 수집 기준 고정 후 14일간 동일 조건 기록</text>
      </svg>
      <ul class="mechanic-clean-list">
        <li>스펙·표시 전투력·실데미지·사냥 효율 4계층 분리</li>
        <li>행·열 스키마 정의 후 14일간 매일 동일 조건 기록</li>
      </ul>
    </article>
    <article class="quant-diagram-card">
      <div class="easy-box-head"><h3>2) 표시 전투력 vs 실체감 대조</h3><span class="mechanic-stat-pill is-red">GAP CHECK</span></div>
      <svg viewBox="0 0 360 120" role="img" aria-label="표시 전투력 상승 대비 실제 사냥 효율 괴리">
        <rect x="14" y="20" width="150" height="54" rx="8" fill="var(--blue-subtle)" stroke="var(--blue-text)"/>
        <text x="89" y="43" text-anchor="middle" font-size="10" font-weight="700" fill="var(--blue-text)">표시 전투력 대폭 상승</text>
        <text x="89" y="60" text-anchor="middle" font-size="9" fill="var(--text-sub)">특정 스탯 가중치 과다</text>
        <path d="M168 47h24" stroke="#e5534b" stroke-width="2"/>
        <rect x="196" y="20" width="150" height="54" rx="8" fill="#e5534b18" stroke="#e5534b"/>
        <text x="271" y="43" text-anchor="middle" font-size="10" font-weight="700" fill="#e5534b">실데미지·처치 정체</text>
        <text x="271" y="60" text-anchor="middle" font-size="9" fill="var(--text-sub)">체감 성장 불일치 구간</text>
        <text x="180" y="98" text-anchor="middle" font-size="9.5" fill="var(--muted)">교차 비교로 전투력 표기 왜곡 구간 데이터 입증</text>
      </svg>
      <ul class="mechanic-clean-list">
        <li>전투력 상승 대비 몬스터 처치 속도 교차 검증</li>
        <li>왜곡 스탯 구간 식별 및 SWTestQA 보고서 정리</li>
      </ul>
    </article>
  </div>
</section>
<section class="detail-section-card editorial-body" id="troubleshooting">
  <div class="detail-section-header"><h2>핵심 발견 및 제안</h2><span class="detail-section-badge">03 · INSIGHT</span></div>
  <div class="easy-box-grid">
    <div class="easy-box"><div class="easy-box-head"><span class="easy-box-title">전투력 수치 왜곡 구간 발견</span><span class="mechanic-stat-pill is-red">불일치</span></div><ul class="mechanic-clean-list"><li><strong>발견</strong>: 특정 스탯이 전투력만 높이고 사냥 딜 기여 미미</li><li><strong>해석</strong>: 유저 체감 효율과 UI 표기 지표 괴리 발생</li></ul></div>
    <div class="easy-box"><div class="easy-box-head"><span class="easy-box-title">가중치 개선안 · 표본 한계 명시</span><span class="mechanic-stat-pill">QA 제안</span></div><ul class="mechanic-clean-list"><li><strong>제안</strong>: 실제 데미지 기여도 기준 전투력 가중치 재조정</li><li><strong>한계</strong>: 14일 표본 기간의 한계를 보고서에 투명 명시</li></ul></div>
  </div>
</section>
<section class="detail-section-card editorial-body" id="result">
  <div class="detail-section-header"><h2>결과물 링크 &amp; 회고</h2><span class="detail-section-badge">04 · RESULT &amp; TAKEAWAY</span></div>
  <ul class="mechanic-clean-list">
    <li><strong>플레이 로깅 시트</strong>: <a href="https://docs.google.com/spreadsheets/d/1Ff3WeqO2ruBr5m-20nEQ-6WLrYr2VgDAm8SkoXOMH-E/edit" target="_blank" rel="noopener noreferrer">Google Sheets 보기</a></li>
    <li><strong>SWTestQA 발표자료</strong>: <a href="https://docs.google.com/presentation/d/1HgGxMqtK_nP_zwotYE7bWtz7X9pnk63e/edit" target="_blank" rel="noopener noreferrer">발표자료 보기</a></li>
    <li><strong>결과물 폴더</strong>: <a href="https://drive.google.com/drive/folders/1Zyuzo-aWOlQqfuJ3kCeqBy9_SynKVcbM" target="_blank" rel="noopener noreferrer">원본 자료 보기</a></li>
    <li><strong>회고</strong>: 화면 수치와 실연산 불일치 시 유저 신뢰 하락 확인</li>
  </ul>
</section>`,d={slug:e,title:t,description:l,eyebrow:i,heading:a,subtitle:s,toc:n,overview:r,bodyHtml:o};export{o as bodyHtml,d as default,l as description,i as eyebrow,a as heading,r as overview,e as slug,s as subtitle,t as title,n as toc};
