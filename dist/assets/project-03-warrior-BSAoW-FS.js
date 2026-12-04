const t="project-03-warrior",e="최후의 전사 | 조준수 포트폴리오",i="4단 피라미드 보드의 고저차와 동시 행동 규칙을 설계하고 플레이테스트로 다듬은 4인 보드게임입니다.",n="PROJECT 03 · BOARD GAME",a="최후의 전사",s="4층 피라미드 보드판 위에서 마지막 1명이 남을 때까지 싸우는 4인 전략 보드게임입니다.",l=[{id:"overview",label:"1. 프로젝트 쇼케이스"},{id:"intent",label:"2. 기획 의도"},{id:"core",label:"3. 핵심 메커닉스"},{id:"troubleshooting",label:"4. 플레이테스트와 문제 해결"},{id:"deliverables",label:"5. 결과물"},{id:"retrospective",label:"6. 회고"}],r={badge:"01 · OVERVIEW",iconSrc:"./assets/warrior/warrior-icon.png",iconAlt:"최후의 전사 아이콘",cardTitle:"최후의 전사",cardSubtitle:"Last Warrior Standing · 4인 전략 보드게임",gallery:[{src:"./assets/warrior/warrior-real-board.jpg",alt:"실물 4층 피라미드 보드판",caption:"직접 제작한 7×7×4 4단계 입체 피라미드 보드판 실물"},{src:"./assets/warrior/warrior-real-cards.jpg",alt:"실물 카드 풀 세트",caption:"황금 카드·기본 카드·4대 클래스 스킬 카드와 6색 범위 격자 실물"},{src:"./assets/warrior/warrior-real-pieces.jpg",alt:"실제 3D 프린팅 기물 실물",caption:"3D 프린터로 직접 출력한 4대 클래스 기물 실물"},{src:"./assets/warrior/warrior-3d-pieces.jpg",alt:"3D 프린팅 기물 모델링",caption:"실제 3D 프린팅으로 출력한 4대 클래스(궁수·검객·검투사·야만전사) 기물 모델링"},{src:"./assets/warrior/warrior-figma-prototype.jpg",alt:"Figma 디지털 보드게임 프로토타입",caption:"Figma 환경에서 제작한 디지털 보드게임 웹 프로토타입 및 플레이테스트 보드"},{src:"./assets/warrior/warrior-rulebook.jpg",alt:"Figma 공식 룰북 원페이저",caption:"Figma를 통해 직접 디자인·제작한 공식 룰북 원페이저"}],meta:[{label:"프로젝트 목표",value:"핵심 재미 검증·클라우드 애자일 협업 완주"},{label:"기간",value:"2025.08 ~ 2025.11 (세부 09.22 ~ 11.29)"},{label:"장르",chips:["#전략 보드게임","#배틀로얄","#4인 대전","#턴제 심리전"]},{label:"역할",value:"5인 팀장 · PM · 시스템·룰북 기획"},{label:"핵심 결론",value:"Figma 5회 테스트 · 3만 원 실물 · 성적 A+"}]},o=`<section class="detail-section-card editorial-body" id="intent">
  <div class="detail-section-header"><h2>기획 의도</h2><span class="detail-section-badge">02 · INTENT</span></div>
  <ul class="quant-outline-list" style="margin-bottom:14px">
    <li><strong>1차 킥오프 (09.22)</strong>: 팀원 선호 재미 4가지 키워드 도출</li>
    <li><strong>핵심 컨셉</strong>: 이누야샤 데몬 토너먼트 동시 턴 결합</li>
  </ul>
  <div class="easy-box-grid">
    <div class="easy-box"><span class="easy-box-title">텍사스 홀덤 · 수 싸움</span><p>상대 패·심리 읽기 및 승부수</p></div>
    <div class="easy-box"><span class="easy-box-title">머핀타임 · 행동 예측</span><p>상대 의도 예측과 역전 반전</p></div>
    <div class="easy-box"><span class="easy-box-title">달무티 · 고지 쟁취</span><p>높은 층 점령 시 유리한 보상</p></div>
    <div class="easy-box"><span class="easy-box-title">부루마블 · 확률 변수</span><p>드로우 운·변수 속 전략 대응</p></div>
  </div>
</section>

<section class="detail-section-card editorial-body" id="core">
  <div class="detail-section-header"><h2>핵심 메커닉스</h2><span class="detail-section-badge">03 · CORE MECHANICS</span></div>
  <div class="easy-box-grid">
    <article class="mechanic-visual-card">
      <div class="mechanic-card-header">
        <div class="mechanic-card-meta"><span class="mechanic-card-idx">01 · PHASE</span><span class="mechanic-stat-pill">3 PHASE · 3 TURN</span></div>
        <span class="easy-box-title">3단계 페이즈 구조</span>
      </div>
      <div class="mechanic-card-split">
        <div class="mechanic-diagram" aria-hidden="true">
          <svg viewBox="0 0 360 180" xmlns="http://www.w3.org/2000/svg">
            <rect x="14" y="42" width="94" height="96" rx="10" fill="var(--panel)" stroke="var(--line-strong)" stroke-width="1.5"/>
            <text x="61" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="var(--blue-text)">1. 드로우</text>
            <rect x="28" y="80" width="20" height="28" rx="3" fill="var(--blue-subtle)" stroke="var(--blue-text)" stroke-width="1.2"/>
            <rect x="51" y="80" width="20" height="28" rx="3" fill="var(--blue-subtle)" stroke="var(--blue-text)" stroke-width="1.2"/>
            <rect x="74" y="80" width="20" height="28" rx="3" fill="var(--blue-subtle)" stroke="var(--blue-text)" stroke-width="1.2"/>
            <text x="61" y="124" text-anchor="middle" font-size="10" fill="var(--muted)">기본이동2 + 3장</text>

            <path d="M114 90h16m-5-5 5 5-5 5" fill="none" stroke="var(--blue-text)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>

            <rect x="134" y="42" width="94" height="96" rx="10" fill="var(--panel)" stroke="var(--line-strong)" stroke-width="1.5"/>
            <text x="181" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="var(--blue-text)">2. 카드 셋업</text>
            <rect x="148" y="80" width="20" height="28" rx="3" fill="var(--panel-strong)" stroke="var(--text-sub)" stroke-width="1.2"/>
            <rect x="171" y="80" width="20" height="28" rx="3" fill="var(--panel-strong)" stroke="var(--text-sub)" stroke-width="1.2"/>
            <rect x="194" y="80" width="20" height="28" rx="3" fill="var(--panel-strong)" stroke="var(--text-sub)" stroke-width="1.2"/>
            <text x="158" y="98" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">?</text>
            <text x="181" y="98" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">?</text>
            <text x="204" y="98" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">?</text>
            <text x="181" y="124" text-anchor="middle" font-size="10" fill="var(--muted)">비공개 3턴 세팅</text>

            <path d="M234 90h16m-5-5 5 5-5 5" fill="none" stroke="var(--blue-text)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>

            <rect x="254" y="42" width="92" height="96" rx="10" fill="var(--panel)" stroke="var(--blue-text)" stroke-width="1.5"/>
            <text x="300" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="var(--blue-text)">3. 카드 오픈</text>
            <rect x="266" y="80" width="20" height="28" rx="3" fill="#e5534b26" stroke="#e5534b" stroke-width="1.3"/>
            <rect x="290" y="80" width="20" height="28" rx="3" fill="#f2cc6026" stroke="#d4a72c" stroke-width="1.3"/>
            <rect x="314" y="80" width="20" height="28" rx="3" fill="#57ab5a26" stroke="#57ab5a" stroke-width="1.3"/>
            <text x="300" y="124" text-anchor="middle" font-size="10" fill="var(--muted)">동시 공개 · 판정</text>
          </svg>
        </div>
        <div class="mechanic-card-body">
          <ul class="mechanic-clean-list">
            <li>드로우 → 셋업 → 오픈</li>
            <li>수급·배치·정산 연속 라운드</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="mechanic-visual-card">
      <div class="mechanic-card-header">
        <div class="mechanic-card-meta"><span class="mechanic-card-idx">02 · ELEVATION</span><span class="mechanic-stat-pill is-red">사거리 -50%</span></div>
        <span class="easy-box-title">피라미드 등반 · 고저차 규칙</span>
      </div>
      <div class="mechanic-card-split">
        <div class="mechanic-diagram" aria-hidden="true">
          <svg viewBox="0 0 360 180" xmlns="http://www.w3.org/2000/svg">
            <rect x="32" y="128" width="210" height="32" rx="4" fill="var(--panel)" stroke="var(--line-strong)" stroke-width="1.4"/>
            <rect x="62" y="96" width="150" height="30" rx="4" fill="var(--panel)" stroke="var(--line-strong)" stroke-width="1.4"/>
            <rect x="92" y="64" width="90" height="30" rx="4" fill="var(--panel)" stroke="var(--line-strong)" stroke-width="1.4"/>
            <rect x="119" y="30" width="36" height="32" rx="4" fill="#f2cc6033" stroke="#d4a72c" stroke-width="1.8"/>
            <text x="137" y="50" text-anchor="middle" font-size="10" font-weight="700" fill="#d4a72c">4F 황금</text>
            <text x="48" y="148" font-size="10" fill="var(--muted)">1F (7×7)</text>
            <text x="72" y="115" font-size="10" fill="var(--muted)">2F (5×5)</text>
            <text x="102" y="83" font-size="10" fill="var(--muted)">3F (3×3)</text>
            <path d="M256 140v-86m-6 8 6-8 6 8" fill="none" stroke="var(--blue-text)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <text x="272" y="86" font-size="11" font-weight="700" fill="var(--blue-text)">등반 조건</text>
            <text x="272" y="102" font-size="10" fill="var(--text-sub)">이동 카드 2장</text>
            <text x="272" y="126" font-size="11" font-weight="700" fill="#e5534b">사거리 반감</text>
            <text x="272" y="142" font-size="10" fill="var(--text-sub)">아래→위 2칸→1칸</text>
          </svg>
        </div>
        <div class="mechanic-card-body">
          <ul class="mechanic-clean-list">
            <li>등반 시 이동 2장 필요</li>
            <li>하단→상단 사거리 50% 감소</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="mechanic-visual-card">
      <div class="mechanic-card-header">
        <div class="mechanic-card-meta"><span class="mechanic-card-idx">03 · SIMULTANEOUS</span><span class="mechanic-stat-pill">방향 토큰 회전</span></div>
        <span class="easy-box-title">방향 토큰 · 3턴 동시 판정</span>
      </div>
      <div class="mechanic-card-split">
        <div class="mechanic-diagram" aria-hidden="true">
          <svg viewBox="0 0 360 180" xmlns="http://www.w3.org/2000/svg">
            <g transform="translate(28,36)">
              <rect x="0" y="0" width="32" height="32" rx="4" fill="var(--panel)" stroke="var(--line-strong)"/>
              <rect x="36" y="0" width="32" height="32" rx="4" fill="#e5534b44" stroke="#e5534b" stroke-width="1.5"/>
              <rect x="72" y="0" width="32" height="32" rx="4" fill="var(--panel)" stroke="var(--line-strong)"/>
              <rect x="0" y="36" width="32" height="32" rx="4" fill="#e5534b44" stroke="#e5534b" stroke-width="1.5"/>
              <rect x="36" y="36" width="32" height="32" rx="4" fill="#f2cc6066" stroke="#d4a72c" stroke-width="1.8"/>
              <rect x="72" y="36" width="32" height="32" rx="4" fill="#e5534b44" stroke="#e5534b" stroke-width="1.5"/>
              <rect x="0" y="72" width="32" height="32" rx="4" fill="var(--panel)" stroke="var(--line-strong)"/>
              <rect x="36" y="72" width="32" height="32" rx="4" fill="#fef08a55" stroke="#ca8a04"/>
              <rect x="72" y="72" width="32" height="32" rx="4" fill="var(--panel)" stroke="var(--line-strong)"/>
              <text x="52" y="56" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">이동</text>
              <text x="52" y="20" text-anchor="middle" font-size="10" font-weight="700" fill="#e5534b">공격</text>
              <text x="52" y="92" text-anchor="middle" font-size="9" fill="var(--muted)">기존</text>
            </g>
            <g transform="translate(172,44)">
              <circle cx="44" cy="46" r="34" fill="var(--panel)" stroke="var(--blue-text)" stroke-width="2"/>
              <path d="M44 20v48m-10-38 10-12 10 12" fill="none" stroke="var(--blue-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
              <text x="44" y="98" text-anchor="middle" font-size="10" font-weight="700" fill="var(--blue-text)">방향 토큰 회전</text>
            </g>
            <text x="302" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">최종 위치</text>
            <text x="302" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#e5534b">∩ 공격 범위</text>
            <text x="302" y="112" text-anchor="middle" font-size="10" fill="var(--muted)">겹치면 즉시 명중!</text>
          </svg>
        </div>
        <div class="mechanic-card-body">
          <ul class="mechanic-clean-list">
            <li>덮을 때 방향 토큰 지정</li>
            <li>3턴 동시 공개·겹침 판정</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="mechanic-visual-card">
      <div class="mechanic-card-header">
        <div class="mechanic-card-meta"><span class="mechanic-card-idx">04 · RISK &amp; RETURN</span><span class="mechanic-stat-pill is-gold">4F 1×1 황금</span></div>
        <span class="easy-box-title">정상 정복 후 초기 위치 복귀</span>
      </div>
      <div class="mechanic-card-split">
        <div class="mechanic-diagram" aria-hidden="true">
          <svg viewBox="0 0 360 180" xmlns="http://www.w3.org/2000/svg">
            <rect x="24" y="106" width="88" height="42" rx="8" fill="var(--panel)" stroke="var(--line-strong)" stroke-width="1.5"/>
            <text x="68" y="126" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">1층 초기 위치</text>
            <text x="68" y="140" text-anchor="middle" font-size="9" fill="var(--muted)">모서리 칸</text>

            <path d="M68 100 C 80 50, 120 42, 146 46" fill="none" stroke="var(--blue-text)" stroke-width="2" stroke-dasharray="4 3"/>
            <polygon points="148,46 140,42 141,50" fill="var(--blue-text)"/>
            <text x="92" y="54" font-size="10" font-weight="700" fill="var(--blue-text)">등반</text>

            <rect x="152" y="24" width="106" height="48" rx="8" fill="#f2cc602b" stroke="#d4a72c" stroke-width="1.8"/>
            <text x="205" y="45" text-anchor="middle" font-size="11" font-weight="700" fill="#d4a72c">4층 정상 (1×1)</text>
            <text x="205" y="61" text-anchor="middle" font-size="10" fill="var(--text)">황금 카드 획득!</text>

            <path d="M258 54 C 296 66, 296 124, 120 128" fill="none" stroke="#e5534b" stroke-width="2"/>
            <polygon points="116,128 124,124 124,132" fill="#e5534b"/>
            <text x="292" y="104" text-anchor="middle" font-size="10" font-weight="700" fill="#e5534b">초기 위치 복귀</text>
            <text x="292" y="118" text-anchor="middle" font-size="9" fill="var(--muted)">복귀 후 턴까지 계산</text>
          </svg>
        </div>
        <div class="mechanic-card-body">
          <ul class="mechanic-clean-list">
            <li>4층 정상 특수 황금 획득</li>
            <li>즉시 복귀로 후속 턴 설계</li>
          </ul>
        </div>
      </div>
    </article>
  </div>
</section>

<section class="detail-section-card editorial-body" id="troubleshooting">
  <div class="detail-section-header"><h2>플레이테스트와 문제 해결</h2><span class="detail-section-badge">04 · TROUBLESHOOTING</span></div>
  <div class="easy-box-grid">
    <div class="easy-box">
      <div class="easy-box-head"><span class="easy-box-title">사례 1. 범위 계산 피로 · 사다리 고착</span><span class="mechanic-stat-pill">6색 격자</span></div>
      <ul class="mechanic-clean-list">
        <li><strong>원인 1</strong>: 텍스트 공격 범위 판독으로 턴 흐름 단절</li>
        <li><strong>원인 2</strong>: 고정 사다리 칸 길목 차단으로 게임 교착</li>
        <li><strong>해결</strong>: 6색 범위 격자 시각화·이동 2장 자유 등반</li>
      </ul>
    </div>
    <div class="easy-box">
      <div class="easy-box-head"><span class="easy-box-title">사례 2. 스킬 드로우 저하 · 프린팅 지연</span><span class="mechanic-stat-pill">3D 출력</span></div>
      <ul class="mechanic-clean-list">
        <li><strong>원인 1</strong>: 기본 카드 과다로 직업 스킬 획득 난항</li>
        <li><strong>원인 2</strong>: 시연 전 3D 프린팅 기물 일정 지연 위험</li>
        <li><strong>해결</strong>: 이동 2장 고정·덱 3장 드로우·종이 홀더 선테스트</li>
      </ul>
    </div>
  </div>
</section>

<section class="detail-section-card editorial-body" id="deliverables">
  <div class="detail-section-header"><h2>결과물</h2><span class="detail-section-badge">05 · DELIVERABLES</span></div>
  <ul class="mechanic-clean-list">
    <li><strong>실물 세트</strong>: 7×7×4 보드·카드 142매(직업16·황금14·일반112)·3D 기물 (3만 원)</li>
    <li><strong>공식 룰북 PDF</strong>: <a href="https://drive.google.com/file/d/1LfvZm020wj5FKS_m0Az87gxgWfIqfzLl/view?usp=drive_link" target="_blank" rel="noopener noreferrer">1조_룰북.pdf 보기 ↗</a></li>
    <li><strong>원페이저 PDF</strong>: <a href="https://drive.google.com/file/d/1iXbpy8JSG__b7mQOCNnFsGAqSYqhjiva/view?usp=drive_link" target="_blank" rel="noopener noreferrer">1조_원페이저.pdf 보기 ↗</a></li>
    <li><strong>Drive 전체 폴더</strong>: <a href="https://drive.google.com/drive/folders/1W3gCVJMAAcFXXPmWWhREGKB_PU-YJWGN?usp=drive_link" target="_blank" rel="noopener noreferrer">원본 폴더 보기 ↗</a></li>
    <li><strong>Figma 링크</strong>: <a href="https://www.figma.com/design/8CI9f9a8aW8PeohPDVeCgs/G1_BoardGame-Prototyping?node-id=0-1&t=g4LMfk7SkQxNIq4Q-1" target="_blank" rel="noopener noreferrer">프로토타입 보드</a> · <a href="https://www.figma.com/design/LNVrx4033vCf62FyP52WTT/G1_BoardGame-RuleBook?node-id=0-1&t=S0mgSU4QQ2hkH1aT-1" target="_blank" rel="noopener noreferrer">룰북</a> · <a href="https://www.figma.com/design/LguMDPTgfkIAJgHoQCQW7i/BoardGame-LabelDesign?node-id=40-2&t=qkkvISCEphGWIvdu-1" target="_blank" rel="noopener noreferrer">라벨</a></li>
  </ul>
</section>

<section class="detail-section-card editorial-body" id="retrospective">
  <div class="detail-section-header"><h2>회고</h2><span class="detail-section-badge">06 · RETROSPECTIVE</span></div>
  <div class="easy-box-grid">
    <div class="easy-box">
      <div class="easy-box-head"><span class="easy-box-title">잘된 점 · 배운 점</span><span class="mechanic-stat-pill">5회 테스트</span></div>
      <ul class="mechanic-clean-list">
        <li>실물 제작 전 Figma 5회 테스트로 빈틈 조기 수정</li>
        <li>의도한 재미와 플레이어 체감 간극 축소 경험</li>
      </ul>
    </div>
    <div class="easy-box">
      <div class="easy-box-head"><span class="easy-box-title">아쉬운 점 · 개선</span><span class="mechanic-stat-pill is-gold">Baseline</span></div>
      <ul class="mechanic-clean-list">
        <li>초기 기준 수치 부재로 중반 직업 밸런싱 지연</li>
        <li>이후 프로젝트 기준 데이터 테이블 선설계 습관화</li>
      </ul>
    </div>
  </div>
</section>`,c={slug:t,title:e,description:i,eyebrow:n,heading:a,subtitle:s,toc:l,overview:r,bodyHtml:o};export{o as bodyHtml,c as default,i as description,n as eyebrow,a as heading,r as overview,t as slug,s as subtitle,e as title,l as toc};
