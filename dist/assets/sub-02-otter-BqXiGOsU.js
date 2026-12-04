const t="sub-02-otter",e="아기 해달 뀨아 | 조준수 포트폴리오",l="JavaScript로 수중 관성 이동, 확률형 스폰 테이블과 성장 규칙을 구현한 Redbrick 게임입니다.",a="SUB PROJECT 02 · JAVASCRIPT GAME",i="아기 해달 뀨아",s="물속에서 미끄러지듯 헤엄치며 물고기를 먹고 자라는 2D 웹 게임입니다.",n=[{id:"overview",label:"1. 프로젝트 쇼케이스"},{id:"core",label:"2. 내가 만든 핵심"},{id:"troubleshooting",label:"3. 문제 해결 이야기"},{id:"result",label:"4. 결과물 & 회고"}],r={badge:"01 · OVERVIEW",iconText:"S02",cardTitle:"아기 해달 뀨아",cardSubtitle:"JavaScript · Redbrick 2D 생존 게임",gallery:[],meta:[{label:"프로젝트 목표",value:"JS 수중 관성 이동·확률 스폰 구현"},{label:"기간",value:"2025.05 ~ 2025.07 (2학년 1학기)"},{label:"장르",chips:["#2D 생존","#아케이드","#수중 물리"]},{label:"역할",value:"1인 개발 (기획 · JS 프로그래밍)"},{label:"핵심 결론",value:"대각선 정규화·객체 정리로 Redbrick 배포"}]},o=`<section class="detail-section-card editorial-body" id="core">
  <div class="detail-section-header"><h2>내가 만든 핵심 기능</h2><span class="detail-section-badge">02 · CORE IMPLEMENTATION</span></div>
  <div class="quant-diagram-grid">
    <article class="quant-diagram-card">
      <div class="easy-box-head"><h3>1) smoothstep 수중 관성 이동</h3><span class="mechanic-stat-pill">PHYSICS</span></div>
      <svg viewBox="0 0 360 120" role="img" aria-label="smoothstep 관성 감속 커브">
        <rect x="16" y="16" width="170" height="86" rx="8" fill="var(--panel)" stroke="var(--line)"/>
        <path d="M32 82 C 74 82, 102 30, 168 30" fill="none" stroke="var(--blue-text)" stroke-width="2.6"/>
        <text x="101" y="94" text-anchor="middle" font-size="9" fill="var(--muted)">smoothstep 가·감속</text>
        <rect x="200" y="16" width="144" height="86" rx="8" fill="var(--blue-subtle)" stroke="var(--blue-text)"/>
        <text x="272" y="45" text-anchor="middle" font-size="10" font-weight="700" fill="var(--blue-text)">벡터 정규화</text>
        <text x="272" y="64" text-anchor="middle" font-size="9" fill="var(--text-sub)">대각선 길이 = 1 고정</text>
        <text x="272" y="80" text-anchor="middle" font-size="9" fill="var(--muted)">1.4배 가속 버그 제거</text>
      </svg>
      <ul class="mechanic-clean-list">
        <li><code>smoothstep</code> 곡선 기반 부드러운 수중 저항 구현</li>
        <li>대각선 이동 벡터 정규화로 방향별 등속 유지</li>
      </ul>
    </article>
    <article class="quant-diagram-card">
      <div class="easy-box-head"><h3>2) spawnTable 확률형 스폰</h3><span class="mechanic-stat-pill is-gold">SPAWN</span></div>
      <svg viewBox="0 0 360 120" role="img" aria-label="스테이지별 확률 스폰 및 복제 정리">
        <rect x="14" y="18" width="102" height="58" rx="8" fill="var(--panel)" stroke="var(--line-strong)"/>
        <text x="65" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">spawnTable</text>
        <text x="65" y="60" text-anchor="middle" font-size="9" fill="var(--muted)">스테이지 확률 가중치</text>
        <path d="M120 47h16" stroke="var(--blue-text)" stroke-width="1.8"/>
        <rect x="140" y="18" width="96" height="58" rx="8" fill="var(--blue-subtle)" stroke="var(--blue-text)"/>
        <text x="188" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="var(--blue-text)">팩토리 생성</text>
        <text x="188" y="60" text-anchor="middle" font-size="9" fill="var(--text-sub)">물고기 자동 소환</text>
        <path d="M240 47h16" stroke="var(--blue-text)" stroke-width="1.8"/>
        <rect x="260" y="18" width="86" height="58" rx="8" fill="var(--green-subtle)" stroke="var(--green-text)"/>
        <text x="303" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="var(--green-text)">상한·회수</text>
        <text x="303" y="60" text-anchor="middle" font-size="9" fill="var(--text-sub)">화면 이탈 정리</text>
        <text x="180" y="102" text-anchor="middle" font-size="9.5" fill="var(--muted)">성장 규칙·확률 테이블 분리에 따른 1인 배포 완성</text>
      </svg>
      <ul class="mechanic-clean-list">
        <li>스테이지별 확률표 기반 팩토리 물고기 생성</li>
        <li>화면 이탈 복제본 회수·최대 개체수 제한</li>
      </ul>
    </article>
  </div>
</section>
<section class="detail-section-card editorial-body" id="troubleshooting">
  <div class="detail-section-header"><h2>문제 해결 이야기</h2><span class="detail-section-badge">03 · TROUBLESHOOTING</span></div>
  <div class="easy-box-grid">
    <div class="easy-box"><div class="easy-box-head"><span class="easy-box-title">사례 1. 대각선 이동 1.4배 가속 버그</span><span class="mechanic-stat-pill">정규화</span></div><ul class="mechanic-clean-list"><li><strong>원인</strong>: 상하·좌우 동시 입력 시 속도 단순 합산</li><li><strong>해결</strong>: 벡터 길이를 1로 맞추는 정규화 적용</li></ul></div>
    <div class="easy-box"><div class="easy-box-head"><span class="easy-box-title">사례 2. clone 누적 프레임 저하</span><span class="mechanic-stat-pill">최적화</span></div><ul class="mechanic-clean-list"><li><strong>원인</strong>: 물고기 복제본 미정리로 메모리·부하 증가</li><li><strong>해결</strong>: 화면 밖 이탈 객체 정리·최대 개수 상한 설정</li></ul></div>
  </div>
</section>
<section class="detail-section-card editorial-body" id="result">
  <div class="detail-section-header"><h2>결과물 링크 &amp; 회고</h2><span class="detail-section-badge">04 · RESULT &amp; TAKEAWAY</span></div>
  <ul class="mechanic-clean-list">
    <li><strong>Redbrick 웹 게임 플레이</strong>: <a href="https://redbrick.space/game?pId=3f0e03b3-0d60-5675-b33b-c0f2d59586ab&search=%EB%80%A8%EC%95%84" target="_blank" rel="noopener noreferrer">Redbrick 실행하기</a></li>
    <li><strong>회고</strong>: 벡터 정규화·객체 생명주기 기본기 1인 체득</li>
  </ul>
</section>`,c={slug:t,title:e,description:l,eyebrow:a,heading:i,subtitle:s,toc:n,overview:r,bodyHtml:o};export{o as bodyHtml,c as default,l as description,a as eyebrow,i as heading,r as overview,t as slug,s as subtitle,e as title,n as toc};
