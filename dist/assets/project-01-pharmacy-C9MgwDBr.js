const t="project-01-pharmacy",e="내 약국에는 정상이 없다 | 조준수 포트폴리오",l="손님의 증상에 맞는 약을 처방하고 하루의 영업을 운영하는 1인칭 약국 경영 게임입니다.",i="PROJECT 01 · UNITY 3D GAME",n="내 약국에는 정상이 없다",a="이상한 증상을 말하는 손님에게 알맞은 약을 골라주고 하루 장사를 운영하는 1인칭 약국 게임입니다.",s=[{id:"overview",label:"1. 프로젝트 쇼케이스"},{id:"core",label:"2. 내가 만든 핵심"},{id:"troubleshooting",label:"3. 문제 해결 이야기"},{id:"result",label:"4. 결과물 & 회고"}],r={badge:"01 · OVERVIEW",iconText:"P01",cardTitle:"내 약국에는 정상이 없다",cardSubtitle:"Unity 3D · 1인칭 약국 경영 게임",gallery:[],meta:[{label:"프로젝트 목표",value:"증상별 약 처방·1인칭 약국 운영 씬 끊김 없는 완성"},{label:"기간",value:"2026.03 ~ 2026.06 (포트폴리오 정리 03 ~ 07)"},{label:"장르",chips:["#1인칭 3D","#약국 경영","#시뮬레이션"]},{label:"역할",value:"4인 팀장 · 리드 (4계층 매니저·비동기·CSV·조작)"},{label:"핵심 결론",value:"4계층 분리 · 89.4MB 빌드 · NUnit 테스트 완주"}]},o=`<section class="detail-section-card editorial-body" id="core">
  <div class="detail-section-header"><h2>내가 만든 핵심 기능</h2><span class="detail-section-badge">02 · ARCHITECTURE &amp; C#</span></div>
  <div class="quant-diagram-grid">
    <article class="quant-diagram-card">
      <div class="easy-box-head"><h3>1) 4계층 매니저 · CSV/Addressables</h3><span class="mechanic-stat-pill">4 LAYER · CSV 18명</span></div>
      <svg viewBox="0 0 360 150" role="img" aria-label="4계층 매니저 구조">
        <rect x="12" y="14" width="76" height="52" rx="8" fill="var(--blue-subtle)" stroke="var(--blue-text)"/>
        <text x="50" y="36" text-anchor="middle" font-size="10" font-weight="700" fill="var(--blue-text)">Core</text>
        <text x="50" y="52" text-anchor="middle" font-size="9" fill="var(--text-sub)">Init·Game·CSV</text>
        <path d="M92 40h12" stroke="var(--line-strong)" stroke-width="1.8"/>
        <rect x="108" y="14" width="76" height="52" rx="8" fill="var(--panel)" stroke="var(--line-strong)"/>
        <text x="146" y="36" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">View</text>
        <text x="146" y="52" text-anchor="middle" font-size="9" fill="var(--text-sub)">Time·Cam·UI</text>
        <path d="M188 40h12" stroke="var(--line-strong)" stroke-width="1.8"/>
        <rect x="204" y="14" width="70" height="52" rx="8" fill="var(--panel)" stroke="var(--line-strong)"/>
        <text x="239" y="36" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">Rule</text>
        <text x="239" y="52" text-anchor="middle" font-size="9" fill="var(--text-sub)">Stage·Queue</text>
        <path d="M278 40h10" stroke="var(--line-strong)" stroke-width="1.8"/>
        <rect x="292" y="14" width="56" height="52" rx="8" fill="var(--green-subtle)" stroke="var(--green-text)"/>
        <text x="320" y="36" text-anchor="middle" font-size="10" font-weight="700" fill="var(--green-text)">Actor</text>
        <text x="320" y="52" text-anchor="middle" font-size="9" fill="var(--text-sub)">NPC·Player</text>
        <rect x="12" y="84" width="336" height="50" rx="8" fill="var(--panel)" stroke="var(--line)"/>
        <text x="26" y="106" font-size="10" font-weight="700" fill="var(--blue-text)">CSV 18명 외모·대사·약 → NPCFactory + Addressables 조립</text>
        <text x="26" y="123" font-size="9.5" fill="var(--muted)">GameManager · CSVDataManager · UI 경계 event 분리</text>
      </svg>
      <ul class="mechanic-clean-list">
        <li>핵심→화면→규칙→캐릭터 4계층 의존성 분리</li>
        <li>손님 18명 외모·대사·약 데이터 CSV 외부화</li>
        <li>실행 시 NPCFactory가 Addressables로 자동 조립</li>
      </ul>
    </article>
    <article class="quant-diagram-card">
      <div class="easy-box-head"><h3>2) 24h 영업 루프 · 3종 원형 메뉴</h3><span class="mechanic-stat-pill is-gold">08:00~22:00</span></div>
      <svg viewBox="0 0 360 150" role="img" aria-label="24시간 루프 및 3종 원형 메뉴">
        <rect x="12" y="16" width="76" height="44" rx="6" fill="var(--panel)" stroke="var(--line-strong)"/>
        <text x="50" y="36" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">08:00 준비</text>
        <text x="50" y="50" text-anchor="middle" font-size="9" fill="var(--muted)">UniTask 대기</text>
        <path d="M90 38h10" stroke="var(--blue-text)" stroke-width="1.6"/>
        <rect x="102" y="16" width="76" height="44" rx="6" fill="var(--blue-subtle)" stroke="var(--blue-text)"/>
        <text x="140" y="36" text-anchor="middle" font-size="10" font-weight="700" fill="var(--blue-text)">09:00 오픈</text>
        <text x="140" y="50" text-anchor="middle" font-size="9" fill="var(--text-sub)">약 처방·진료</text>
        <path d="M180 38h10" stroke="var(--blue-text)" stroke-width="1.6"/>
        <rect x="192" y="16" width="76" height="44" rx="6" fill="var(--gold-subtle)" stroke="var(--gold-text)"/>
        <text x="230" y="36" text-anchor="middle" font-size="10" font-weight="700" fill="var(--gold-text)">19:00 마감</text>
        <text x="230" y="50" text-anchor="middle" font-size="9" fill="var(--text-sub)">초과근무 벌금</text>
        <path d="M270 38h10" stroke="var(--blue-text)" stroke-width="1.6"/>
        <rect x="282" y="16" width="66" height="44" rx="6" fill="var(--panel)" stroke="var(--line-strong)"/>
        <text x="315" y="36" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">22:00 취침</text>
        <text x="315" y="50" text-anchor="middle" font-size="9" fill="var(--muted)">강제 정산</text>
        <rect x="12" y="80" width="104" height="52" rx="8" fill="var(--panel)" stroke="var(--line)"/>
        <text x="64" y="103" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">모드 1 · 처방</text>
        <text x="64" y="120" text-anchor="middle" font-size="9" fill="var(--muted)">약 집기·전달</text>
        <rect x="128" y="80" width="104" height="52" rx="8" fill="var(--panel)" stroke="var(--line)"/>
        <text x="180" y="103" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">모드 2 · 끌기</text>
        <text x="180" y="120" text-anchor="middle" font-size="9" fill="var(--muted)">래그돌 드래그</text>
        <rect x="244" y="80" width="104" height="52" rx="8" fill="var(--panel)" stroke="var(--line)"/>
        <text x="296" y="103" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">모드 3 · 배치</text>
        <text x="296" y="120" text-anchor="middle" font-size="9" fill="var(--muted)">PC 구매물 설치</text>
      </svg>
      <ul class="mechanic-clean-list">
        <li>08시 준비→19시 마감→22시 강제 취침 시간 루프</li>
        <li>마감 이후 초과근무 벌금 · 오약 처방 시 쓰러짐</li>
        <li>원형 메뉴로 처방·래그돌 끌기·배치 모드 전환</li>
      </ul>
    </article>
  </div>
</section>

<section class="detail-section-card editorial-body" id="troubleshooting">
  <div class="detail-section-header"><h2>문제 해결 이야기</h2><span class="detail-section-badge">03 · TROUBLESHOOTING</span></div>
  <div class="easy-box-grid">
    <div class="easy-box">
      <div class="easy-box-head"><span class="easy-box-title">사례 1. 카메라 연출 중 조작 선행 버그</span><span class="mechanic-stat-pill">UniTask</span></div>
      <ul class="mechanic-clean-list">
        <li><strong>원인</strong>: 하늘 하강 연출 완료 전 입력 선활성화</li>
        <li><strong>증상</strong>: 새 게임 직후 시점·이동 방향 틀어짐</li>
        <li><strong>해결</strong>: <code>UniTask</code>로 카메라→시간→블렌딩 완료 대기</li>
        <li><strong>결과</strong>: <code>IsBlending == false</code> 확인 후 조작 해제</li>
      </ul>
    </div>
    <div class="easy-box">
      <div class="easy-box-head"><span class="easy-box-title">사례 2. ScriptableObject 과다 관리 문제</span><span class="mechanic-stat-pill">CSV 분리</span></div>
      <ul class="mechanic-clean-list">
        <li><strong>원인</strong>: 손님별 개별 SO 에셋 증가로 수정 지연</li>
        <li><strong>해결</strong>: 외모 목록과 대사·약 데이터를 CSV로 분리</li>
        <li><strong>효과</strong>: 코드 수정 없이 표 편집만으로 손님 추가</li>
      </ul>
    </div>
  </div>
</section>

<section class="detail-section-card editorial-body" id="result">
  <div class="detail-section-header"><h2>결과물 링크 &amp; 회고</h2><span class="detail-section-badge">04 · RESULT &amp; TAKEAWAY</span></div>
  <ul class="mechanic-clean-list">
    <li><strong>GitHub 소스 코드</strong>: <a href="https://github.com/Junsu-git/Project-Pharmacy" target="_blank" rel="noopener noreferrer">GitHub 소스 보기</a></li>
    <li><strong>실행 빌드 (89.4MB)</strong>: <a href="https://drive.google.com/file/d/1kuDcDduEBa85IN3cG91Uc1QHemjBYJhd/view?usp=drive_link" target="_blank" rel="noopener noreferrer">원본 자료 보기</a></li>
    <li><strong>Google Drive 빌드 폴더</strong>: <a href="https://drive.google.com/drive/folders/1wyxmydYnx2T59TREeqxVTZcFlzfxh760?usp=drive_link" target="_blank" rel="noopener noreferrer">원본 자료 보기</a></li>
    <li><strong>회고</strong>: 초기 영역 분리와 데이터 표 분리가 협업 성패 결정</li>
  </ul>
</section>`,d={slug:t,title:e,description:l,eyebrow:i,heading:n,subtitle:a,toc:s,overview:r,bodyHtml:o};export{o as bodyHtml,d as default,l as description,i as eyebrow,n as heading,r as overview,t as slug,a as subtitle,e as title,s as toc};
