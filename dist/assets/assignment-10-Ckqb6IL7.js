const n="assignment-10",e="10. 대리 드라이버 (Project-DD) 웹 게임 기획·설계 & 플레이 | 조준수 포트폴리오",t="조준수 포트폴리오 - 과제 10: 대리 드라이버(Project-DD) 1인칭 촉각 대리운전 시뮬레이터 One-Page GDD, 1인 개발 스코프 분리 전략, Waterfall 프로토타입 조작계, 1~2차 개선 로그 및 웹 플레이 페이지",l="",s="10. 대리 드라이버 (Project-DD) 웹 게임 기획·설계 & 플레이 | 조준수 포트폴리오",c="",a=[{id:"growth",label:"핵심 브리핑 · 깨달은 점"},{id:"play-area",label:"웹 프로토타입 바로 플레이"},{id:"overview",label:"기획 개요 · Core Loop · MDA"},{id:"tab-scope",label:"01. 스코프 분리 · Waterfall"},{id:"tab-controls",label:"02. 조작계 · 3종 미러 설계"},{id:"tab-devlog",label:"03. 1~2차 개선 · Gate 체크리스트"},{id:"takeaways",label:"종합 회고 및 연계 자료"}],d="assignment-10.css",o=`<div class="detail-page-heading">
        <span class="eyebrow">ASSIGNMENT 10 / GAME DESIGN &amp; PLAYABLE PROTOTYPE · 2026.11.26</span>
        <h1>10. [웹 게임 기획·프로토타입] 대리 드라이버 (Project-DD)</h1>
        <p class="detail-sub-title">틀어진 남의 차 시트·미러를 급하게 맞추고 마우스 원형 핸들과 분리 페달로 야간 도로와 경사 램프를 돌파하는 1인칭 촉각 대리운전 시뮬레이터</p>
      </div>

      <!-- 01. EXECUTIVE SUMMARY, 6-POINT BRIEF & PLAYABLE PORTAL (First section inside <main> per portfolio contract) -->
      <section class="learning-growth-card editorial-body" id="growth">
        <span class="growth-header-label">PROJECT BRIEF · DEVELOPER RETROSPECTIVE · PLAYABLE WEB PROTOTYPE</span>
        <h2 class="growth-title">프로젝트 핵심 브리핑 및 개발 회고</h2>

        <div class="conclusion-banner">
          <span class="conclusion-kicker">CORE CONCLUSION</span>
          <p class="conclusion-lead">
            <strong>핵심 요약:</strong> <mark class="hl-key">『대리 드라이버 (Project-DD)』</mark>는 속도·드리프트 대신 <mark class="hl-gold">운전석 장치들을 손(마우스)으로 번갈아 만지는 촉각적 멀티태스킹 긴장감</mark>에 집중한 1인칭 웹 주행 게임입니다.<br>
            <mark class="hl-key">One-Page GDD 선행 정리 → Waterfall 최소 프로토타입 검증 → Agile 본편 확장</mark> 파이프라인으로 스코프를 통제하며, <mark class="hl-green">Vite + TypeScript + Three.js</mark> 기반 1차 프로토타입을 아래에서 즉시 실행해 볼 수 있습니다.
          </p>
        </div>

        <!-- TOP 6-POINT BRIEF & DEVELOPER TAKEAWAYS -->
        <div class="dd-brief-section">
          <div class="dd-brief-grid">
            <article class="dd-brief-card">
              <span class="dd-brief-kicker">01. GENRE · 장르</span>
              <h3>1인칭 촉각 대리운전 시뮬레이터 (PC 웹 3D)</h3>
              <p>
                차체 외부가 아닌 <strong>1인칭 운전석 콕핏 시점</strong>에서 시트·거울·기어·핸들·페달을 직접 조작해 야간 골목과 경사 램프, 극악의 주차를 돌파하는 <mark class="hl-key">생활 밀착형 멀티태스킹 주행·주차 시뮬레이션</mark>입니다.
              </p>
            </article>

            <article class="dd-brief-card is-purpose">
              <span class="dd-brief-kicker">02. PURPOSE · 목적</span>
              <h3>운전석 코어 손맛 검증과 1인 개발 기준선 확립</h3>
              <p>
                오픈월드·AI 트래픽·전동 킥보드 루프를 얹기 전에, <strong>운전석 1평의 촉각 조작만으로 독립적인 재미가 성립하는지</strong> Waterfall 최소 프로토타입으로 먼저 검증해 본편(Agile) 확장의 확실한 기준선을 세우는 것이 목적입니다.
              </p>
            </article>

            <article class="dd-brief-card is-why">
              <span class="dd-brief-kicker">03. WHY THIS GAME · 왜 이 게임을 만들어야만 하는가?</span>
              <h3>기존 드라이빙 게임이 비워둔 '운전석 생활 촉각'</h3>
              <p>
                대부분의 주행 게임은 속도와 드리프트에 집중할 뿐, 실제 대리기사나 운전자가 매일 겪는 <strong>"남의 차에 오르자마자 엉망인 시트·거울부터 맞추고, <code>Q</code>/<code>E</code>로 사각지대를 빼꼼 살피며 좁은 골목에 차를 쑤셔 넣는 긴장감"</strong>을 다루지 않습니다. 한 번에 하나의 손 작업만 허용하는 단일 마우스 포인터 제약이 곧바로 땀 나고 유쾌한 게임플레이가 된다는 점에서 제작 가치가 큽니다.
              </p>
            </article>

            <article class="dd-brief-card">
              <span class="dd-brief-kicker">04. KEY FEATURES &amp; IMPLEMENTATION · 주요 기능과 핵심 구현</span>
              <h3>Three.js 3D 콕핏 · 실시간 미러 · 2D/3D 동기화</h3>
              <ul>
                <li><strong>실시간 RenderTarget 거울 3종:</strong> 좌측 사이드·우측 볼록 광각·상단 중앙 룸미러를 별도 카메라로 실시간 렌더링합니다.</li>
                <li><strong>1:1 동기화 핸들 &amp; 분리 페달 HUD:</strong> 좌하단 2D 핸들 UI와 3D 핸들 림이 <code>±540°</code> 다회전으로 연동(주행 중 복원/정차 중 미복원)되며, <code>W</code>/<code>S</code>/<code>Space</code> 분리 페달 입력을 실시간 표시합니다.</li>
                <li><strong>경사 램프 <code>M</code>단 &amp; 전동 미러·프리셋:</strong> 오르막/내리막 <code>M</code>(1~6단) 엔진 브레이크 및 브레이크 과열(페이드), <code>1/2/3</code>+<code>WASD</code> 전동 미러 조절, 차주 프리셋 4종을 구현했습니다.</li>
              </ul>
            </article>

            <article class="dd-brief-card is-challenge is-wide">
              <span class="dd-brief-kicker">05. CHALLENGES &amp; SOLUTIONS · 진행하면서 어려웠던 점</span>
              <h3>3D 시야·조작 인지 괴리와 마우스 단일 포인터 환경의 피로도</h3>
              <ul>
                <li><strong>초기 콕핏 시야 가림 &amp; 감긴 각도 인지 부족:</strong> 초기 구현에서는 3D 기어봉이 시야 밖에 가려지고, 3D 핸들만으로는 정차 중 바퀴가 얼마나 감겼는지 직관적으로 읽히지 않았습니다. → <strong>3D 기어봉 전방 재배치, 우하단 콘솔 UI, 좌하단 1:1 동기화 2D 핸들·페달 HUD, 현실적인 <code>FOV 76°</code> 및 룸미러 상단 중앙 배치</strong>로 인지 괴리를 해소했습니다.</li>
                <li><strong>아날로그 마우스 미러 드래그의 조작 피로:</strong> 3D 공간에서 거울을 마우스로 직접 꺾는 방식은 핸들 조작과 겹쳐 정밀 조정이 까다로웠습니다. → <strong>미러 선택(<code>1/2/3</code>·<code>Z/X</code>·버튼) + <code>WASD</code>(십자패드) 전동 모터 방식</strong>으로 전환해 실제 자동차 전동 미러 스위치 같은 손맛을 확보했습니다.</li>
                <li><strong>1인 개발 스코프 비대화 위험:</strong> 도시 맵과 AI 트래픽까지 한 번에 구현하려다 코어 검증이 지연되는 문제를 막기 위해 <strong>Out of Scope 6종을 문서 단계에서 명시적으로 잠금</strong> 처리했습니다.</li>
              </ul>
            </article>
          </div>

          <article class="dd-takeaway-feature">
            <div>
              <span class="dd-brief-kicker">06. DEVELOPER TAKEAWAYS · 콘텐츠 개발하면서 깨달은 점</span>
              <h3>GDD 선행 설계 → Waterfall 프로토타입 → Agile 확장 파이프라인과 WebGL 3D 즉시 검증</h3>
            </div>
            <div class="dd-takeaway-cols">
              <div class="dd-takeaway-pillar">
                <h4>1) GDD 우선 정리 + Waterfall → Agile 전환 규율</h4>
                <p>
                  코드를 쓰기 전에 <code>01_concept.md</code>(One-Page GDD)와 <code>02_prototype_plan.md</code>로 핵심 루프·조작 사양·Out of Scope를 먼저 잠그고, <strong>Waterfall 방식의 최소 프로토타입으로 핵심 가설(운전석 손맛)을 통과한 뒤에만 Agile(트래픽·도시·킥보드)로 확장</strong>하기로 설계했습니다. 개발 도중 아이디어가 불어나도 "이 기능이 지금 Gate 검증에 필수인가?"라는 명확한 필터가 생겨 1인 개발 스코프를 흔들림 없이 통제할 수 있었습니다.
                </p>
              </div>
              <div class="dd-takeaway-pillar">
                <h4>2) 직관적인 피드백 루프와 새로운 기능의 빠른 기술 실험</h4>
                <p>
                  <code>Vite + TypeScript + Three.js</code> 기반 웹 런타임으로 구축하면서, <strong>WebGL <code>RenderTarget</code> 다중 뷰포트 미러링, <code>Raycaster</code> 3D 콕핏 피킹, 2D DOM HUD와 3D 물리 상태의 1:1 동기화</strong> 같은 새로운 브라우저 3D 기능들을 무거운 빌드 대기 없이 즉각적으로 실험하고 화면으로 검증할 수 있었습니다. 구조가 직관적이다 보니 플레이테스트에서 발견한 <code>FOV 76°</code>·2D 핸들·전동 미러 개선 사항을 곧바로 구현하고 브라우저에서 체감하는 빠른 피드백 루프가 큰 강점으로 다가왔습니다.
                </p>
              </div>
            </div>
          </article>
        </div>

        <!-- PLAYABLE DEMO AREA -->
        <div class="dd-play-stage" id="play-area">
          <div class="dd-play-header">
            <div>
              <span class="dd-play-kicker">PLAYABLE PROTOTYPE · DEPLOYED ON VERCEL</span>
              <h3>대리 드라이버 (Project-DD) Waterfall 3D 프로토타입 실행</h3>
            </div>
            <span class="status-pill is-baseline">PC 웹 브라우저 권장</span>
          </div>
          <p class="dd-play-desc">
            아래 버튼으로 Vercel에 배포된 3D 웹 프로토타입을 새 창에서 전체 화면으로 실행하거나, 이 페이지 내부에서 바로 체험 창을 열어 테스트할 수 있습니다. 페이지 스크롤·키보드 포커스 간섭을 막기 위해 초기 로드 시에는 인라인 플레이 창이 닫혀 있습니다.
          </p>
          <div class="dd-play-actions">
            <a class="detail-nav-btn is-play-accent" href="https://ideas-prototypes.vercel.app/games/project-dd/" target="_blank" rel="noopener noreferrer">새 창으로 크게 플레이 <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 11.5L11.5 4.5M6 4.5h5.5V10"></path></svg></a>
            <a class="detail-nav-btn" href="https://ideas-prototypes.vercel.app/" target="_blank" rel="noopener noreferrer">포털에서 보기 <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 11.5L11.5 4.5M6 4.5h5.5V10"></path></svg></a>
            <button type="button" class="detail-nav-btn" id="ddTogglePlayBtn" aria-expanded="false" aria-controls="ddPlayViewport">이 페이지에서 바로 플레이 열기</button>
          </div>

          <div class="dd-play-viewport" id="ddPlayViewport" hidden>
            <div class="dd-viewport-bar">
              <div class="dd-viewport-meta">
                <span class="dd-viewport-title">EMBEDDED RUNTIME · /games/project-dd/</span>
                <span class="dd-viewport-hint">프레임 내부를 클릭하면 <code>W</code>/<code>S</code>/<code>Space</code>/<code>Q</code>/<code>E</code> 조작이 활성화됩니다. 스크롤 복귀 시 바깥을 클릭하거나 닫기 버튼을 누르세요.</span>
              </div>
              <div class="dd-viewport-tools">
                <button type="button" class="dd-viewport-btn" id="ddFullscreenBtn">전체화면</button>
                <a class="dd-viewport-btn" href="https://ideas-prototypes.vercel.app/games/project-dd/" target="_blank" rel="noopener noreferrer">새 창 열기 <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 11.5L11.5 4.5M6 4.5h5.5V10"></path></svg></a>
                <button type="button" class="dd-viewport-btn" id="ddClosePlayBtn">닫기</button>
              </div>
            </div>
            <div class="dd-iframe-shell" id="ddIframeShell">
              <iframe id="ddGameIframe" title="대리 드라이버 (Project-DD) 웹 게임 프로토타입" data-src="https://ideas-prototypes.vercel.app/games/project-dd/" allow="fullscreen" loading="lazy"></iframe>
            </div>
          </div>
        </div>

        <div class="growth-metric-grid">
          <div class="growth-metric-item">
            <span class="metric-label">프로젝트 슬러그 / 단계</span>
            <span class="metric-val">project-dd · Waterfall</span>
            <span class="metric-desc">확정 스펙 잠금 완료 · 1차 프로토타입 구현</span>
          </div>
          <div class="growth-metric-item">
            <span class="metric-label">프로토타입 기술 스택</span>
            <span class="metric-val">Vite + TS + Three.js</span>
            <span class="metric-desc">WebGL 실시간 RenderTarget 거울 3종 구동</span>
          </div>
          <div class="growth-metric-item">
            <span class="metric-label">1차 검증 집중 무대</span>
            <span class="metric-val">운전석 1평 + 경사 램프</span>
            <span class="metric-desc">야간 테스트 주차장 · 좁은 골목 · M단 변속</span>
          </div>
          <div class="growth-metric-item">
            <span class="metric-label">Playtest Gate 기준</span>
            <span class="metric-val">6대 재미 가설 검증 대기</span>
            <span class="metric-desc">1~2차 UI·조작 개선 반영 후 게이트 점검</span>
          </div>
        </div>
      </section>

      <!-- 02. OVERVIEW: HIGH CONCEPT, CORE LOOP, MDA -->
      <section class="detail-hero-box editorial-body" id="overview">
        <h2>기획 개요 · Core Loop · MDA 분해</h2>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
          <span class="badge-tag">ASSIGNMENT 10</span>
          <span class="badge-tag">대리 드라이버 (Project-DD)</span>
          <span class="badge-tag">One-Page GDD · MDA</span>
          <span class="badge-tag">1인칭 촉각 운전 시뮬레이터</span>
        </div>

        <h3>1.1 하이 콘셉트 &amp; 플레이어 판타지</h3>
        <blockquote>
          <strong>High Concept [확정]:</strong> "매 판 남의 차에 올라타, 틀어진 시트·거울을 급하게 맞추고 마우스로 핸들을 돌려 바쁜 밤 도로와 극악의 주차를 뚫어내는 1인칭 촉각 대리운전 시뮬레이터"
        </blockquote>
        <p class="detail-lead-summary">
          접이식 전동 킥보드를 타고 야간 번화가 골목을 누벼 콜을 잡은 뒤, 킥보드를 접어 손님 차량 트렁크에 싣고 목적지까지 운전·주차까지 완수하는 PC 웹 기반 1인칭 주행 게임입니다.
        </p>
        <ul>
          <li><strong>핸들을 놓는 손맛과 긴장감 [확정]:</strong> 실제 운전석에서 핸들에서 잠깐 손을 떼고 기어·사이드미러·룸미러·시트를 만지작거리는 촉각적 몰입감</li>
          <li><strong>극한 골목 주차 성취감 [확정]:</strong> 좁은 한국식 골목/빌라촌 주차장에서 사이드미러를 아래로 꺾어 뒷바퀴·연석을 보며 긁지 않고 주차해내는 쾌감</li>
          <li><strong>생활 밀착형 야간 긴박감 [확정]:</strong> 피크타임 밤거리를 전동 킥보드와 남의 차로 오가며 프로 대리 기사처럼 콜을 쳐내는 몰입감</li>
        </ul>

        <h3>1.2 Core Loop (5단계 순환 구조)</h3>
        <div class="loop-step-grid">
          <article class="loop-step-card">
            <span class="loop-step-num">STEP 01 · 확정</span>
            <h4>콜 수락 &amp; 킥보드 접근</h4>
            <p>앱에 뜬 고단가 콜을 수락하고, 번화가 인도·이면도로를 전동 킥보드로 달려 차주 위치까지 이동합니다.</p>
          </article>
          <article class="loop-step-card is-proposed">
            <span class="loop-step-num">STEP 02 · 확정/제안</span>
            <h4>킥보드 접기 &amp; 트렁크 적재</h4>
            <p>킥보드를 접어 손님 차량 트렁크에 싣습니다. 기존 짐 사이로 끼워 넣는 공간 인터랙션을 검토합니다.</p>
          </article>
          <article class="loop-step-card">
            <span class="loop-step-num">STEP 03 · 확정</span>
            <h4>운전석 초기 세팅</h4>
            <p>매 판 엉망인 전 주인의 시트·미러·기어(<code>P</code>/<code>N</code>)를 확인하고 출발 전 맞출지, 주행 중 한 손으로 맞출지 결정합니다.</p>
          </article>
          <article class="loop-step-card">
            <span class="loop-step-num">STEP 04 · 확정</span>
            <h4>야간 혼잡 도로 주행</h4>
            <p>바쁜 밤 도로 트래픽 속에서 <code>Q</code>/<code>E</code> 사각지대 확인, 마우스 핸들 다회전, <code>D</code>/<code>M</code> 변속 전환을 병행합니다.</p>
          </article>
          <article class="loop-step-card">
            <span class="loop-step-num">STEP 05 · 확정</span>
            <h4>극한 주차 &amp; 킥보드 회수</h4>
            <p>사이드미러를 아래로 꺾어 연석을 보며 무사고 주차 → 기어 <code>P</code> + <code>Space</code> 체결 → 트렁크에서 킥보드를 회수합니다.</p>
          </article>
        </div>

        <h3>1.3 MDA Breakdown (규칙 → 창발 행동 → 목표 감정)</h3>
        <div class="mda-grid">
          <article class="mda-card">
            <span class="mda-kicker">MECHANICS · 규칙 / 입력</span>
            <h3>물리·시야·단일 포인터 규칙</h3>
            <ul>
              <li>마우스 림 원형 드래그 다회전 핸들 + 속도 종속 복원력</li>
              <li>"한 번에 하나의 손 작업만 가능"한 마우스 단일 포인터(핸들 · 기어 · 시트 · 미러 전환)</li>
              <li>분리형 페달(<code>W</code>/<code>S</code>/<code>Space</code>)과 <code>P-R-N-D-M</code> 기어 연동</li>
              <li><code>Q</code>/<code>E</code> 독립 고개 회전 및 시트 높이에 따른 시야 변화</li>
              <li>실시간 WebGL <code>RenderTarget</code> 거울 3종(우측 볼록 광각) &amp; 차주별 초기 오프셋</li>
            </ul>
          </article>
          <article class="mda-card is-dynamics">
            <span class="mda-kicker">DYNAMICS · 창발적 행동</span>
            <h3>실수·저울질·보완 행동</h3>
            <ul>
              <li><strong>아슬아슬한 멀티태스킹:</strong> 직선 구간에서 마우스를 떼 기어·거울을 만지다 차선 밖으로 쏠려 급히 핸들을 낚아챔</li>
              <li><strong>세팅 vs 시간 압박 트레이드오프:</strong> 거울 대충 맞추고 출발할지, 5초 투자해 완벽히 맞출지 매 판 저울질</li>
              <li><strong>불완전한 정보 보완:</strong> 정차 중 감긴 바퀴 각도를 확인하려 <code>Q</code>로 빼꼼 내다보거나 미러를 아래로 꺾음</li>
              <li><strong>현실적 조작 실수:</strong> <code>R</code>/<code>D</code> 착각, <code>M</code> 변속 누락으로 내리막 브레이크 밀림 발생</li>
            </ul>
          </article>
          <article class="mda-card is-aesthetics">
            <span class="mda-kicker">AESTHETICS · 목표 감정</span>
            <h3>촉각 손맛 · 긴장감 · 달성감</h3>
            <ul>
              <li><strong>촉각적 손맛 (Sensation):</strong> 바퀴만 꺾이는 조작이 아니라 내 손이 운전석 장치들을 직접 돌리고 조작하는 감각</li>
              <li><strong>생활 밀착 긴장·코미디 (Challenge):</strong> 좁은 골목과 엉망인 시트 세팅에서 땀이 나면서도 실수가 유쾌하게 소비되는 감정</li>
              <li><strong>정밀 주차 달성감 (Mastery):</strong> 제한된 시야 속에서 사이드미러와 고개 돌리기만으로 깔끔히 주차할 때의 쾌감</li>
            </ul>
          </article>
        </div>
      </section>

      <!-- 3-TAB NAVIGATION BAR -->
      <div class="tab-bar" aria-label="설계 영역 선택">
        <button class="tab-btn active" type="button" data-tab="tab-scope">01. 1인 개발 스코프 분리 &amp; Waterfall 스펙</button>
        <button class="tab-btn" type="button" data-tab="tab-controls">02. 콕핏 조작계 &amp; 3종 미러 설계</button>
        <button class="tab-btn" type="button" data-tab="tab-devlog">03. 1~2차 개선 로그 &amp; Playtest Gate</button>
      </div>

      <!-- =========================================================================
           TAB 1: 1인 개발 스코프 분리 전략 & Waterfall 최소 스펙
           ========================================================================= -->
      <section class="tab-pane active" id="tab-scope">
        <div class="content-card editorial-body">
          <h3>핵심 재미 가설 &amp; 1인 개발 스코프 분리 전략</h3>
          <p class="lead-thesis">
            <strong>Waterfall Validation Hypothesis [가설]:</strong> "복잡한 오픈월드 도시나 AI 트래픽, 킥보드 루프가 아직 없더라도, <code>틀어진 시트/미러 세팅 + 마우스 원형 핸들 + W/S 분리 페달 + Q/E 고개 돌리기 + 경사 램프 M단 변속</code>만으로 좁은 코스를 통과하는 것 자체가 땀 나고 재밌는 손맛을 만들어내는가?"
          </p>
          <p>
            운전석 조작 자체에서 재미가 잡히지 않으면 도시와 트래픽을 아무리 붙여도 게임이 살아나지 않습니다. 따라서 <strong>1차 Waterfall 프로토타입은 "운전석 1평 + 야간 테스트 주차장/골목 + 경사 램프"</strong>에만 집중하고, 본편(Post-Waterfall) 병목 요소는 아래처럼 분리·제어했습니다.
          </p>

          <div class="dual-lens-grid">
            <div class="lens-column">
              <div class="lens-header">
                <h4>본편 확장 스코프 제어 전략 (Post-Waterfall)</h4>
                <span class="status-pill is-baseline">병목 4대 요소 축소 [제안]</span>
              </div>
              <article class="obs-card">
                <div class="obs-card-head">
                  <span class="obs-card-title">01. 야간 + Fog + 발광 창문 쉐이딩</span>
                  <span class="status-pill is-baseline">아트 효율</span>
                </div>
                <p class="obs-analysis">
                  밤~새벽 배경과 안개(Fog)로 원거리 건물 디테일을 자연스럽게 가립니다. 실사 PBR 대신 로우폴리 + 플랫/툰 쉐이딩 + Bloom으로 단색 박스에 <strong>발광 창문(Emission)·네온 간판</strong>만 얹고, 시선이 머무는 <mark class="hl-key">차량 내부 콕핏과 미러 반사 품질</mark>에 리소스를 집중합니다.
                </p>
              </article>
              <article class="obs-card">
                <div class="obs-card-head">
                  <span class="obs-card-title">02. 통짜 오픈월드 금지 → 모듈 순환 동네</span>
                  <span class="status-pill is-baseline">맵 모듈화</span>
                </div>
                <p class="obs-analysis">
                  <code>500m × 500m</code> 내외의 순환형 한국형 동네 1개(4차선 번화가 + 먹자골목 + 빌라촌 주차 구역)로 다수 콜 조합을 확보합니다. 건물은 1층 상가 + 중간층 창문 + 옥상(물탱크/실외기) 모듈의 랜덤 층수 조합으로 찍어냅니다.
                </p>
              </article>
              <article class="obs-card">
                <div class="obs-card-head">
                  <span class="obs-card-title">03. 웨이포인트 트래픽 + 지연 물리 전환</span>
                  <span class="status-pill is-baseline">AI 최적화</span>
                </div>
                <p class="obs-analysis">
                  차선별 웨이포인트 레일 주행 + 전방 Raycast 1~2개로 앞차·신호 정지를 처리하고, <mark class="hl-gold">플레이어와 충돌한 순간에만 Rigidbody 물리로 전환</mark>합니다. 반경 150~200m 밖 차량은 비활성화 후 재스폰 풀링합니다.
                </p>
              </article>
            </div>

            <div class="lens-column is-design">
              <div class="lens-header">
                <h4>Waterfall 1차 프로토타입 최소 스펙</h4>
                <span class="status-pill is-verified">확정 잠금 완료 [확정]</span>
              </div>
              <article class="obs-card is-verified">
                <div class="obs-card-head">
                  <span class="obs-card-title">무대: 야간 주차장 &amp; 좁은 골목 + 경사 램프 1곳</span>
                  <span class="status-pill is-verified">STAGE SPEC</span>
                </div>
                <p class="obs-analysis">
                  어두운 아스팔트 + 최소 가로등/헤드라이트 + Fog 환경에 라바콘, 연석, S자 골목, 직각/평행 주차 칸을 배치했습니다. <strong>경사 램프</strong>에서 오르막(<code>M</code> 1단 토크·<code>Space</code> 밀림 방지)과 내리막(<code>D</code> 브레이크 과열·페이드 vs <code>M</code> 저단 엔진 브레이크)을 체감할 수 있습니다.
                </p>
              </article>
              <article class="obs-card is-verified">
                <div class="obs-card-head">
                  <span class="obs-card-title">차량 1대 · 콕핏 · 실시간 RenderTarget 거울 3종</span>
                  <span class="status-pill is-verified">COCKPIT SPEC</span>
                </div>
                <p class="obs-analysis">
                  <code>Vite + TypeScript + Three.js</code> 기반 1인칭 운전석 1대를 구현했습니다. 매 회차 <code>190cm 거인</code>·<code>155cm 단신</code>·<code>접힌 사이드미러</code>·<code>랜덤</code> 프리셋으로 초기 세팅이 망가진 채 출발합니다.
                </p>
              </article>
              <article class="obs-card is-issue">
                <div class="obs-card-head">
                  <span class="obs-card-title">Out of Scope (1차 프로토타입 절대 제외 6종)</span>
                  <span class="status-pill is-issue">EXCLUDED</span>
                </div>
                <p class="obs-analysis">
                  ① 500m 도시 맵/모듈 건물, ② 웨이포인트 트래픽/신호등, ③ 킥보드 주행 및 트렁크 적재, ④ 콜 앱·요금 정산·업그레이드 경제, ⑤ 뒷좌석 취객 NPC/멀미 게이지, ⑥ 다수 차량 모델·사운드 폴리싱·세이브 서버는 손맛 검증 전까지 제외했습니다.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <!-- =========================================================================
           TAB 2: 조작계 설계 & 콕핏 시각화
           ========================================================================= -->
      <section class="tab-pane" id="tab-controls">
        <div class="content-card editorial-body">
          <h3>단일 마우스 포인터 기반 양손 멀티태스킹 조작계</h3>
          <p>
            Project-DD의 조작 철학은 <strong>"왼손(키보드)은 페달과 시선, 오른손(마우스)은 운전석 안을 움직이는 단 하나의 손"</strong>입니다. 기어나 미러를 조작하려고 핸들에서 마우스를 떼는 순간 조향 통제가 비는 구조가 실제 운전의 긴박감을 만듭니다.
          </p>

          <div class="diagram-panel">
            <h4>조작계 아키텍처 — 왼손(페달·시선) × 오른손(단일 포인터 핸들·콕핏) 동기화 구조</h4>
            <svg class="concept-svg" viewBox="0 0 760 250" role="img" aria-label="왼손 키보드 페달 및 시선 제어와 오른손 마우스 단일 포인터 기반 2D 및 3D 핸들 동기화, 기어, 시트, 전동 미러 제어 구조도">
              <rect x="0" y="0" width="760" height="250" fill="var(--panel)"></rect>
              <!-- Left Hand Box -->
              <rect x="18" y="20" width="225" height="210" rx="8" fill="var(--panel-strong)" stroke="var(--blue)" stroke-width="2"></rect>
              <text x="130" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="var(--blue-text)">LEFT HAND · KEYBOARD</text>
              <line x1="34" y1="54" x2="227" y2="54" stroke="var(--line)"></line>
              <text x="34" y="78" font-size="11" font-weight="700" fill="var(--text)">W / S : 액셀 / 브레이크 (후진 X)</text>
              <text x="34" y="102" font-size="11" font-weight="700" fill="var(--text)">Space : 사이드 브레이크</text>
              <text x="34" y="126" font-size="11" font-weight="700" fill="var(--text)">Q / E : 고개 좌·우 빼꼼 회전</text>
              <text x="34" y="150" font-size="11" font-weight="700" fill="var(--text)">A / D : 좌·우 방향지시등</text>
              <text x="34" y="174" font-size="11" font-weight="700" fill="var(--text)">1/2/3 + WASD : 전동 미러 조절</text>
              <text x="34" y="204" font-size="10" fill="var(--text-sub)">좌하단 2D 페달 게이지 실시간 연동</text>

              <!-- Center Sync Bridge -->
              <rect x="266" y="42" width="220" height="166" rx="8" fill="var(--blue-subtle)" stroke="var(--blue)" stroke-width="1.5"></rect>
              <text x="376" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="var(--blue-text)">COCKPIT &amp; PHYSICS CORE</text>
              <text x="376" y="96" text-anchor="middle" font-size="11" fill="var(--text)">2D 동기화 핸들 UI · 3D 핸들 림</text>
              <text x="376" y="116" text-anchor="middle" font-size="10.5" fill="var(--text-sub)">±540° 다회전 · 주행 시 복원 / 정차 시 미복원</text>
              <line x1="286" y1="132" x2="466" y2="132" stroke="var(--line-strong)"></line>
              <text x="376" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">WebGL RenderTarget 거울 3종</text>
              <text x="376" y="176" text-anchor="middle" font-size="10.5" fill="var(--text-sub)">좌 사이드 · 우 볼록 광각 · 상단 중앙 룸미러</text>
              <text x="376" y="196" text-anchor="middle" font-size="10.5" fill="var(--gold-text)">경사 램프: 브레이크 과열 vs M단 엔진 브레이크</text>

              <!-- Right Hand Box -->
              <rect x="508" y="20" width="234" height="210" rx="8" fill="var(--panel-strong)" stroke="var(--gold)" stroke-width="2"></rect>
              <text x="625" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="var(--gold-text)">RIGHT HAND · SINGLE POINTER</text>
              <line x1="524" y1="54" x2="726" y2="54" stroke="var(--line)"></line>
              <text x="524" y="78" font-size="11" font-weight="700" fill="var(--text)">핸들: 좌클릭 홀드 + 원 그리기</text>
              <text x="524" y="102" font-size="11" font-weight="700" fill="var(--text)">기어: P - R - N - D - M 변속</text>
              <text x="524" y="126" font-size="11" font-weight="700" fill="var(--text)">M 수동: 휠 or Shift/Ctrl (1~6단)</text>
              <text x="524" y="150" font-size="11" font-weight="700" fill="var(--text)">시트: 우하단 콘솔 / 3D 레버 / [ ]</text>
              <text x="524" y="174" font-size="11" font-weight="700" fill="var(--text)">미러: 콘솔 버튼 + 십자패드 조절</text>
              <text x="524" y="204" font-size="10" fill="var(--text-sub)">한 번에 하나의 장치만 손으로 조작 가능</text>
            </svg>
            <p>외부 바퀴 각도 숫자 UI를 배제하여, 정차 중 감겨 있는 핸들은 좌하단 2D/3D 핸들 위치나 <code>Q</code> 키로 창밖 앞바퀴를 빼꼼 내려다보며 직접 파악해야 합니다.</p>
          </div>

          <h3>조작계 상세 사양</h3>
          <div class="table-scroll" tabindex="0" role="region" aria-label="대리 드라이버 조작계 및 장치 사양표">
            <table>
              <thead>
                <tr>
                  <th>장치 / 기능</th>
                  <th>입력 방식</th>
                  <th>세부 동작 및 기획 의도</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>2D 동기화 핸들 &amp; 3D 핸들</strong></td>
                  <td><code>좌클릭 홀드 + 원 그리기</code></td>
                  <td>좌하단 2D 핸들 UI와 3D 핸들이 1:1 동기화되어 <code>±540°</code>(총 1080° 구간) 다회전. 주행 중 손을 떼면 속도 비례 복원력이 작동하고, 정차 중에는 바퀴 마찰 때문에 복원되지 않음.</td>
                </tr>
                <tr>
                  <td><strong>분리 페달 &amp; 보조키</strong></td>
                  <td><code>W</code> / <code>S</code> / <code>Space</code> / <code>A</code>·<code>D</code></td>
                  <td><code>W</code> 액셀, <code>S</code> 브레이크(후진 안 됨 — <code>R</code> 기어 필수), <code>Space</code> 사이드 브레이크(주차·경사로 밀림 방지). 좌하단 페달 게이지로 입력 실시간 시각화.</td>
                </tr>
                <tr>
                  <td><strong>고개 돌리기 (시선 분리)</strong></td>
                  <td><code>Q</code> / <code>E</code></td>
                  <td>A필러 사각지대·숄더 체크 및 창밖으로 고개를 살짝 기울여 앞바퀴 조향 각도와 연석 거리를 직접 확인.</td>
                </tr>
                <tr>
                  <td><strong>전동 미러 조절 (3종)</strong></td>
                  <td><code>1</code>·<code>2</code>·<code>3</code> / <code>Z</code>·<code>X</code> + <code>WASD</code> (<code>F</code> 접기)</td>
                  <td>좌측 사이드미러, 우측 볼록 광각 사이드미러, 상단 중앙 룸미러를 실시간 <code>RenderTarget</code>으로 렌더링. 미러 선택 후 전동 모터 방식(<code>WASD</code> 또는 십자버튼)으로 각도 조절.</td>
                </tr>
                <tr>
                  <td><strong>시트 높이 조절</strong></td>
                  <td><code>[</code> / <code>]</code> 또는 콘솔 <code>▼</code>/<code>▲</code></td>
                  <td>너무 낮으면 앞 범퍼 거리감이 사라지고, 너무 높으면 룸미러와 상단 시야가 가리는 현실적 트레이드오프 구현.</td>
                </tr>
                <tr>
                  <td><strong>기어 &amp; 경사 램프 <code>M</code>단</strong></td>
                  <td>콘솔/3D 기어봉 + <code>휠</code> or <code>Shift</code>/<code>Ctrl</code></td>
                  <td><code>P-R-N-D-M</code> 전환. <code>M</code>(1~6단) 선택 시 오르막 1단 토크 확보 및 내리막 엔진 브레이크 감속 가능. <code>D</code>로 긴 내리막을 브레이크만 밟고 내려오면 브레이크 온도 상승·과열(페이드) 발생.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>차주 초기 세팅 프리셋 (4종)</h3>
          <div class="preset-grid">
            <article class="preset-card">
              <div class="preset-card-head">
                <h4>190cm 거인 차주</h4>
                <span class="status-pill is-baseline">기본 시작 프리셋</span>
              </div>
              <p>시트가 바닥까지 내려가 앞 범퍼가 전혀 보이지 않으며, 사이드·룸미러가 모두 위쪽을 향하고 있습니다.</p>
            </article>
            <article class="preset-card">
              <div class="preset-card-head">
                <h4>155cm 단신 차주</h4>
                <span class="status-pill is-issue">시야·조향 함정</span>
              </div>
              <p>시트가 최대로 올라와 있고 핸들이 <code>320°</code> 감긴 채 기어 <code>N</code>, 사이드미러가 하늘을 향하고 있습니다.</p>
            </article>
            <article class="preset-card">
              <div class="preset-card-head">
                <h4>좁은 골목 접힌 차주</h4>
                <span class="status-pill is-issue">미러 접힘 + N단</span>
              </div>
              <p>양쪽 사이드미러가 접혀 있고 기어는 중립(<code>N</code>), 사이드 브레이크까지 풀려 있어 출발 직후 밀림 위험이 큽니다.</p>
            </article>
            <article class="preset-card">
              <div class="preset-card-head">
                <h4>랜덤 진상 차주</h4>
                <span class="status-pill is-pending">무작위 프리셋</span>
              </div>
              <p>시트 높이, 핸들 회전(<code>-420°~420°</code>), 거울 접힘·각도, <code>P</code>/<code>N</code> 기어와 사이드 체결 여부가 매번 무작위로 꼬여 나옵니다.</p>
            </article>
          </div>
        </div>
      </section>

      <!-- =========================================================================
           TAB 3: 1~2차 플레이테스트 개선 로그 & Playtest Gate Checklist
           ========================================================================= -->
      <section class="tab-pane" id="tab-devlog">
        <div class="content-card editorial-body">
          <h3>개발 · 플레이테스트 개선 로그 (<code>03_devlog.md</code> &amp; 프로토타입 반영 이력)</h3>
          <p>
            2026-11-19 아이디어 브레인스토밍을 2026-11-26에 <code>01_concept.md</code>·<code>02_prototype_plan.md</code>·<code>03_devlog.md</code>로 구조화한 뒤, Waterfall 1차 프로토타입 구현과 두 차례의 UI·조작계 개선을 거쳤습니다.
          </p>

          <div class="devlog-timeline">
            <article class="devlog-card">
              <span class="devlog-kicker">PHASE 0 · 2026.11.26 SPEC &amp; PROTOTYPE</span>
              <h4>Waterfall 스펙 잠금 &amp; 3D 콕핏 구현</h4>
              <ul>
                <li>도시·트래픽·킥보드·경제를 <strong>Out of Scope</strong>로 분리하고 운전석 1평 + 경사 램프 코스에 집중.</li>
                <li><code>Vite + TypeScript + Three.js</code> 기반 야간 주차장·골목·경사 램프 및 실시간 RenderTarget 거울 3종 구현.</li>
              </ul>
            </article>
            <article class="devlog-card">
              <span class="devlog-kicker">ITERATION 01 · COCKPIT VISIBILITY</span>
              <h4>1차 개선: 3D 기어봉 재배치 &amp; 콘솔 UI</h4>
              <ul>
                <li>운전석 카메라에서 시야가 가려지던 3D 기어봉을 전방 시야 안쪽으로 재배치.</li>
                <li>핸들에서 손을 떼고 누를 수 있는 <strong>우하단 콕핏 콘솔 UI</strong>(<code>P-R-N-D-M</code>, 수동 단수, 사이드, 시트 높이) 추가.</li>
              </ul>
            </article>
            <article class="devlog-card">
              <span class="devlog-kicker">ITERATION 02 · HUD &amp; MIRROR MOTOR</span>
              <h4>2차 개선: 2D 핸들·페달 HUD &amp; 전동 미러</h4>
              <ul>
                <li>3D 핸들과 1:1 동기화되는 <strong>좌하단 2D 핸들 UI</strong> 및 <code>S</code> 브레이크·<code>W</code> 액셀 페달 시각화 추가.</li>
                <li>운전자 시점 거리·시야각(<code>FOV 76°</code>) 현실화 및 룸미러 상단 중앙 배치 조정.</li>
                <li>거울 조절을 아날로그 마우스 드래그에서 <strong><code>1/2/3</code>·<code>Z/X</code>·버튼 선택 + <code>WASD</code>(십자패드) 전동 조절</strong>로 변경.</li>
              </ul>
            </article>
          </div>

          <h3>Playtest Gate Checklist (Waterfall → Agile 전환 기준 6문항)</h3>
          <p>
            현재 프로토타입은 아래 6개 질문에 <strong>YES</strong>로 답할 수 있는지 검증하기 위한 <strong>플레이테스트 대기 상태</strong>입니다. 게이트를 통과해야만 야간 트래픽·500m 동네·전동 킥보드 적재 루프(Agile 단계)로 확장합니다.
          </p>
          <div class="table-scroll" tabindex="0" role="region" aria-label="Project-DD Waterfall에서 Agile 전환을 위한 Playtest Gate Checklist 6항목">
            <table>
              <thead>
                <tr>
                  <th>번호</th>
                  <th>검증 항목</th>
                  <th>핵심 평가 질문 (<code>YES / NO</code>)</th>
                  <th>현재 상태</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Gate 01</strong></td>
                  <td><strong>마우스 핸들 손맛</strong></td>
                  <td>마우스로 핸들을 빙글빙글 감았다가 놓을 때(주행 중 복원 / 정차 중 미복원), 커서 이탈 스트레스보다 운전하는 손맛이 더 큰가?</td>
                  <td><span class="status-pill is-pending">검증 대기</span></td>
                </tr>
                <tr>
                  <td><strong>Gate 02</strong></td>
                  <td><strong>핸들에서 손 떼기 긴장감</strong></td>
                  <td>주행·주차 중 기어나 거울을 만지기 위해 핸들에서 마우스를 떼는 구조가 답답한 노가다가 아니라 재밌는 멀티태스킹 긴장감을 주는가?</td>
                  <td><span class="status-pill is-pending">검증 대기</span></td>
                </tr>
                <tr>
                  <td><strong>Gate 03</strong></td>
                  <td><strong>시트 &amp; 거울의 실용성</strong></td>
                  <td>시트 높이 조절과 사이드미러·룸미러 각도 조절이 단순 장식이 아니라 실제로 사각지대와 연석·주차선을 보기 위해 꼭 필요하고 재밌게 작동하는가?</td>
                  <td><span class="status-pill is-pending">검증 대기</span></td>
                </tr>
                <tr>
                  <td><strong>Gate 04</strong></td>
                  <td><strong><code>Q</code>/<code>E</code> 고개 돌리기</strong></td>
                  <td><code>Q</code>/<code>E</code>로 고개를 돌려 사각지대나 앞바퀴를 빼꼼 확인하는 동작이 자연스럽고 시야 문제를 해결해 주는가?</td>
                  <td><span class="status-pill is-pending">검증 대기</span></td>
                </tr>
                <tr>
                  <td><strong>Gate 05</strong></td>
                  <td><strong>기어·수동 <code>M</code>·경사 램프</strong></td>
                  <td><code>S</code>가 브레이크이고 <code>R</code>을 넣어야 후진하며, 경사 램프에서 <code>M</code> 수동 저단(엔진 브레이크/토크)과 <code>Space</code> 사이드 브레이크를 쓰는 감각이 현실적이고 재밌는가?</td>
                  <td><span class="status-pill is-pending">검증 대기</span></td>
                </tr>
                <tr>
                  <td><strong>Gate 06</strong></td>
                  <td><strong>확장 가치 판단</strong></td>
                  <td>이 운전석 코어 조작 위에 바쁜 밤 도로 트래픽과 전동 킥보드·대리운전 루프를 얹으면 계속 플레이하고 싶은 게임이 될 것 같은가?</td>
                  <td><span class="status-pill is-pending">검증 대기</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- 04. FINAL TAKEAWAYS & LINKS -->
      <section class="content-section editorial-body" id="takeaways">
        <h2>종합 회고 및 연계 자료</h2>
        <div class="key-takeaway-box">
          <h3>Waterfall 코어 검증 선행 설계에서 확인한 교훈</h3>
          <p>
            <strong>"가장 먼저 검증해야 할 재미가 무엇인가"를 좁히니 1인 개발 리스크가 명확히 통제되었습니다.</strong><br>
            대리운전 테마에서 가장 만들기 화려해 보이는 500m 도시·트래픽 AI·전동 킥보드를 과감히 Waterfall 범위 밖으로 빼내고, <strong>운전석 1평의 촉각 조작과 시야 문제 해결</strong>에만 집중한 덕분에 빠른 1~2차 조작계 개선(2D 동기화 핸들 HUD, <code>FOV 76°</code>, <code>WASD</code> 전동 미러)까지 도달할 수 있었습니다.
          </p>
        </div>

        <h3>실행 링크 및 연계 아카이브</h3>
        <ul>
          <li><a href="https://ideas-prototypes.vercel.app/games/project-dd/" target="_blank" rel="noopener noreferrer">대리 드라이버 (Project-DD) 웹 프로토타입 직접 실행 (새 창)</a> — Vercel 배포 3D 콕핏 실플레이</li>
          <li><a href="https://ideas-prototypes.vercel.app/" target="_blank" rel="noopener noreferrer">Ideas-Prototypes 통합 런처 포털 (새 창)</a> — 게임 프로토타입 및 실용 툴 아카이브</li>
          <li><a href="#/assignments/assignment-09">과제 09 · 도깨비의세계 &amp; 카오스 제로 나이트메어 실플레이 분석</a> — 개발자·기획자 이중 관점 분석 보고서</li>
          <li><a href="#/projects/sub-11-coursework?section=overview">전공 포트폴리오 수업 과제 컬렉션</a> — 전체 과제 아카이브 허브</li>
        </ul>
      </section>`,i={slug:n,title:e,description:t,eyebrow:"",heading:s,subtitle:"",toc:a,pageCss:d,bodyHtml:o};export{o as bodyHtml,i as default,t as description,l as eyebrow,s as heading,d as pageCss,n as slug,c as subtitle,e as title,a as toc};
