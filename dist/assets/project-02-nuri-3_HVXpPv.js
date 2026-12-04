const e="project-02-nuri",t="누리살이 | 조준수 포트폴리오",i="7단계 곡물 가공과 운반 대기열, 강화·도감 수집을 연결한 2D 방치형 게임입니다. GameAIfy AI 기술상을 수상했습니다.",l="PROJECT 02 · UNITY 2D IDLE GAME",n="누리살이",a="수확한 벼를 7단계 건물로 옮겨 다듬고 도감을 모으는 2D 방치형 게임입니다.",r=[{id:"overview",label:"1. 프로젝트 쇼케이스"},{id:"core",label:"2. 내가 만든 핵심"},{id:"troubleshooting",label:"3. 문제 해결 이야기"},{id:"result",label:"4. 결과물 & 회고"}],s={badge:"01 · OVERVIEW",iconText:"P02",cardTitle:"누리살이",cardSubtitle:"Unity 6.0 · 2D 방치형 시뮬레이션",gallery:[],meta:[{label:"프로젝트 목표",value:"청벼 수확·7단계 가공·도감 2인 팀 완성"},{label:"기간",value:"2025.06 ~ 2025.08 (집중 07.15~08.31 · 수상 09.15)"},{label:"장르",chips:["#2D 방치형","#경영 시뮬레이션","#수집형"]},{label:"역할",value:"2인 팀(현명한 청년들) PM · 메인 C#"},{label:"핵심 결론",value:"PC 빌드 완성 · GameAIfy AI 기술상 수상"}]},o=`<section class="detail-section-card editorial-body" id="core">
  <div class="detail-section-header"><h2>내가 만든 핵심 기능</h2><span class="detail-section-badge">02 · ARCHITECTURE &amp; C#</span></div>
  <div class="quant-diagram-grid">
    <article class="quant-diagram-card">
      <div class="easy-box-head"><h3>1) 7단계 가공 · BuildingQueue</h3><span class="mechanic-stat-pill">7 STAGE</span></div>
      <svg viewBox="0 0 360 150" role="img" aria-label="7단계 곡물 가공 파이프라인">
        <rect x="10" y="16" width="44" height="36" rx="5" fill="var(--blue-subtle)" stroke="var(--blue-text)"/>
        <text x="32" y="38" text-anchor="middle" font-size="9" font-weight="700" fill="var(--blue-text)">1.수확</text>
        <rect x="59" y="16" width="44" height="36" rx="5" fill="var(--panel)" stroke="var(--line-strong)"/>
        <text x="81" y="38" text-anchor="middle" font-size="9" font-weight="700" fill="var(--text)">2.건조</text>
        <rect x="108" y="16" width="44" height="36" rx="5" fill="var(--panel)" stroke="var(--line-strong)"/>
        <text x="130" y="38" text-anchor="middle" font-size="9" font-weight="700" fill="var(--text)">3.탈곡</text>
        <rect x="157" y="16" width="44" height="36" rx="5" fill="var(--panel)" stroke="var(--line-strong)"/>
        <text x="179" y="38" text-anchor="middle" font-size="9" font-weight="700" fill="var(--text)">4.왕겨</text>
        <rect x="206" y="16" width="44" height="36" rx="5" fill="var(--panel)" stroke="var(--line-strong)"/>
        <text x="228" y="38" text-anchor="middle" font-size="9" font-weight="700" fill="var(--text)">5.미강</text>
        <rect x="255" y="16" width="44" height="36" rx="5" fill="var(--panel)" stroke="var(--line-strong)"/>
        <text x="277" y="38" text-anchor="middle" font-size="9" font-weight="700" fill="var(--text)">6.세척</text>
        <rect x="304" y="16" width="46" height="36" rx="5" fill="var(--gold-subtle)" stroke="var(--gold-text)"/>
        <text x="327" y="38" text-anchor="middle" font-size="9" font-weight="700" fill="var(--gold-text)">7.마법</text>
        <rect x="10" y="72" width="340" height="62" rx="8" fill="var(--panel)" stroke="var(--line)"/>
        <text x="24" y="96" font-size="10" font-weight="700" fill="var(--blue-text)">운반 알바 → BuildingQueue 적재 → 포화 시 즉시 골드 환산</text>
        <text x="24" y="116" font-size="9.5" fill="var(--muted)">정적 스탯(ScriptableObject) · 런타임 세이브 분리 설계</text>
      </svg>
      <ul class="mechanic-clean-list">
        <li>수확→건조→탈곡→왕겨→미강→세척→마법 7단계 루프</li>
        <li>운반 알바가 다음 <code>BuildingQueue</code>로 곡물 이송</li>
        <li>SO 기본 스탯과 런타임 레벨·돈·해금 분리 저장</li>
      </ul>
    </article>
    <article class="quant-diagram-card">
      <div class="easy-box-head"><h3>2) 강화소 · AI 에셋 파이프라인</h3><span class="mechanic-stat-pill is-gold">AI 기술상</span></div>
      <svg viewBox="0 0 360 150" role="img" aria-label="강화소 및 AI 에셋 후가공 흐름">
        <rect x="12" y="16" width="102" height="52" rx="8" fill="var(--panel)" stroke="var(--line-strong)"/>
        <text x="63" y="38" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">GameAIfy 생성</text>
        <text x="63" y="54" text-anchor="middle" font-size="9" fill="var(--muted)">굵은 선 시트 출력</text>
        <path d="M118 42h12" stroke="var(--blue-text)" stroke-width="1.8"/>
        <rect x="134" y="16" width="102" height="52" rx="8" fill="var(--blue-subtle)" stroke="var(--blue-text)"/>
        <text x="185" y="38" text-anchor="middle" font-size="10" font-weight="700" fill="var(--blue-text)">클립 스튜디오</text>
        <text x="185" y="54" text-anchor="middle" font-size="9" fill="var(--text-sub)">테두리 분리·조립</text>
        <path d="M240 42h12" stroke="var(--blue-text)" stroke-width="1.8"/>
        <rect x="256" y="16" width="92" height="52" rx="8" fill="var(--green-subtle)" stroke="var(--green-text)"/>
        <text x="302" y="38" text-anchor="middle" font-size="10" font-weight="700" fill="var(--green-text)">Udio + Unity</text>
        <text x="302" y="54" text-anchor="middle" font-size="9" fill="var(--text-sub)">BGM·프레임 애니</text>
        <rect x="12" y="84" width="336" height="50" rx="8" fill="var(--panel)" stroke="var(--line)"/>
        <text x="24" y="106" font-size="10" font-weight="700" fill="var(--text)">강화소(Forge UI) · NPC 미션 체인 · 오프라인 보상 계산</text>
        <text x="24" y="123" font-size="9.5" fill="var(--muted)">2인 팀으로 그래픽·사운드·시스템 전 영역 완주</text>
      </svg>
      <ul class="mechanic-clean-list">
        <li>강화소(Forge UI) 클리커·건물·알바 통합 업그레이드</li>
        <li>미션 달성 시 NPC 대화 해금 및 오프라인 보상 산정</li>
        <li>GameAIfy·클립 스튜디오·Udio AI로 2인 리소스 완성</li>
      </ul>
    </article>
  </div>
</section>

<section class="detail-section-card editorial-body" id="troubleshooting">
  <div class="detail-section-header"><h2>문제 해결 이야기</h2><span class="detail-section-badge">03 · TROUBLESHOOTING</span></div>
  <div class="easy-box-grid">
    <div class="easy-box">
      <div class="easy-box-head"><span class="easy-box-title">사례 1. AI 통짜 이미지 UI·애니 제약</span><span class="mechanic-stat-pill">후가공</span></div>
      <ul class="mechanic-clean-list">
        <li><strong>원인</strong>: 버튼·텍스트 합쳐진 통짜 출력으로 리사이즈 불가</li>
        <li><strong>해결 1</strong>: 굵은 선 옵션 생성 후 테두리별 분리 조립</li>
        <li><strong>해결 2</strong>: 동일 캐릭터 레퍼런스로 눈·동작 프레임 추출</li>
      </ul>
    </div>
    <div class="easy-box">
      <div class="easy-box-head"><span class="easy-box-title">사례 2. 대기열 포화 · 세이브 잔존 꼬임</span><span class="mechanic-stat-pill">안정화</span></div>
      <ul class="mechanic-clean-list">
        <li><strong>원인</strong>: 대기열 포화 시 곡물 소실 · 초기화 잔존 꼬임</li>
        <li><strong>해결 1</strong>: 포화 시 즉시 골드 환산해 정체 방지</li>
        <li><strong>해결 2</strong>: 초기화 클린업 · 보상 중복 수령 방지 적용</li>
      </ul>
    </div>
  </div>
</section>

<section class="detail-section-card editorial-body" id="result">
  <div class="detail-section-header"><h2>결과물 링크 &amp; 회고</h2><span class="detail-section-badge">04 · RESULT &amp; TAKEAWAY</span></div>
  <ul class="mechanic-clean-list">
    <li><strong>공모전 전체 폴더</strong>: <a href="https://drive.google.com/drive/folders/1rjeZ_7pTQD0LA6gi8YFiXn-aO8zhfR0r?usp=drive_link" target="_blank" rel="noopener noreferrer">원본 자료 보기</a></li>
    <li><strong>기획서 PDF</strong>: <a href="https://drive.google.com/file/d/1HTh0tr88M5W5NuMBjVj4bVfie03aJ72s/view?usp=drive_link" target="_blank" rel="noopener noreferrer">원본 자료 보기</a></li>
    <li><strong>개발 일지 · AI 증빙</strong>: <a href="https://drive.google.com/file/d/1teIQwFexBMw1RThzQ0LEyH3dkeSaUohz/view?usp=drive_link" target="_blank" rel="noopener noreferrer">원본 자료 보기</a></li>
    <li><strong>인게임 플레이 영상 (.mp4)</strong>: <a href="https://drive.google.com/file/d/1d7AEnCYodCg1QVBBF5FjoElMdFnXo1Tx/view?usp=drive_link" target="_blank" rel="noopener noreferrer">원본 자료 보기</a></li>
    <li><strong>게임 실행 빌드 (.zip)</strong>: <a href="https://drive.google.com/file/d/1i7GT-XDToGwggMsS2VX0tp0ZpJReJHr-/view?usp=drive_link" target="_blank" rel="noopener noreferrer">원본 자료 보기</a></li>
    <li><strong>회고</strong>: 수동 UI 갱신 한계 → 이벤트 기반 구조 전환</li>
  </ul>
</section>`,d={slug:e,title:t,description:i,eyebrow:l,heading:n,subtitle:a,toc:r,overview:s,bodyHtml:o};export{o as bodyHtml,d as default,i as description,l as eyebrow,n as heading,s as overview,e as slug,a as subtitle,t as title,r as toc};
