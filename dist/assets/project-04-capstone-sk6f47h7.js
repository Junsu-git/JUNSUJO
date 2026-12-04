const t="project-04-capstone",e="비드 앤 디펜스 · RootMarket | 조준수 포트폴리오",l="Unity 클라이언트·공용 프로토콜·C# TCP 서버를 분리하고 서버가 로비 상태를 판정하는 멀티플레이 캡스톤입니다.",i="PROJECT 04 · MULTIPLAYER CAPSTONE",n="비드 앤 디펜스 · RootMarket",a="각자 몬스터 웨이브를 막으면서 공용 경매로 좋은 무기를 빼앗아 오는 멀티플레이 타워 디펜스 게임입니다.",s=[{id:"overview",label:"1. 프로젝트 쇼케이스"},{id:"core",label:"2. 내가 만든 핵심"},{id:"troubleshooting",label:"3. 문제 해결 이야기"},{id:"result",label:"4. 결과물 & 회고"}],o={badge:"01 · OVERVIEW",iconText:"P04",cardTitle:"비드 앤 디펜스 · RootMarket",cardSubtitle:"Unity · C# .NET TCP 멀티플레이 타워 디펜스",gallery:[{src:"./assets/career/capstone-prototype.png",alt:"Bid & Defence 웹 프로토타입 화면",caption:"웹 프로토타입 및 공용 프로토콜 설계 화면"},{src:"./assets/career/capstone-selection.jpg",alt:"캡스톤 디자인 우수작품 선발 안내",caption:"2026학년도 2학기 캡스톤디자인 우수작품 선정"}],meta:[{label:"프로젝트 목표",value:"2~4인 경매 디펜스 · TCP 로비 구축"},{label:"기간",value:"2026.03 ~ 진행 중 (09월 1차 완료)"},{label:"장르",chips:["#멀티플레이","#타워 디펜스","#경매 전략"]},{label:"역할",value:"4인 팀장 · 클라·TCP 서버·테스트"},{label:"핵심 결론",value:"16B 프레이밍·단위/통합 통과 · 우수작품 선정"}]},r=`<section class="detail-section-card editorial-body" id="core">
  <div class="detail-section-header"><h2>내가 만든 핵심 기능</h2><span class="detail-section-badge">02 · NETWORK &amp; C#</span></div>
  <div class="quant-diagram-grid">
    <article class="quant-diagram-card">
      <div class="easy-box-head"><h3>1) 3단 분리 · 서버 권위 RoomSnapshot</h3><span class="mechanic-stat-pill">3 TIER · TCP</span></div>
      <svg viewBox="0 0 360 150" role="img" aria-label="클라이언트 공용 프로토콜 서버 3단 분리">
        <rect x="12" y="18" width="96" height="54" rx="8" fill="var(--blue-subtle)" stroke="var(--blue-text)"/>
        <text x="60" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="var(--blue-text)">Unity Client</text>
        <text x="60" y="56" text-anchor="middle" font-size="9" fill="var(--text-sub)">MVVM 로비 UI</text>
        <path d="M112 45h16" stroke="var(--line-strong)" stroke-width="1.8"/>
        <rect x="132" y="18" width="96" height="54" rx="8" fill="var(--gold-subtle)" stroke="var(--gold-text)"/>
        <text x="180" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="var(--gold-text)">Protocol</text>
        <text x="180" y="56" text-anchor="middle" font-size="9" fill="var(--text-sub)">공용 DTO·규칙</text>
        <path d="M232 45h16" stroke="var(--line-strong)" stroke-width="1.8"/>
        <rect x="252" y="18" width="96" height="54" rx="8" fill="var(--green-subtle)" stroke="var(--green-text)"/>
        <text x="300" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="var(--green-text)">C# TCP Server</text>
        <text x="300" y="56" text-anchor="middle" font-size="9" fill="var(--text-sub)">권한·정원 판정</text>
        <rect x="12" y="88" width="336" height="46" rx="8" fill="var(--panel)" stroke="var(--line)"/>
        <text x="24" y="108" font-size="10" font-weight="700" fill="var(--text)">방 생성·입장·준비 → 서버 검증 → RoomSnapshot 브로드캐스트</text>
        <text x="24" y="124" font-size="9.5" fill="var(--muted)">100마리 탈락 규칙 · 5웨이브마다 (인원+2)개 공용 경매</text>
      </svg>
      <ul class="mechanic-clean-list">
        <li>Unity·<code>RootMarket.Protocol</code>·C# TCP 서버 3단 분리</li>
        <li>100마리 누적 탈락 · 5웨이브마다 (인원+2)개 경매</li>
        <li>서버 권한 판정 후 <code>RoomSnapshot</code> 일괄 반영</li>
      </ul>
    </article>
    <article class="quant-diagram-card">
      <div class="easy-box-head"><h3>2) 16B 패킷 프레이밍 · 송신 직렬화</h3><span class="mechanic-stat-pill is-gold">16B HEADER</span></div>
      <svg viewBox="0 0 360 150" role="img" aria-label="16바이트 길이 프리픽스 패킷 프레이밍">
        <rect x="12" y="20" width="110" height="48" rx="8" fill="var(--blue-subtle)" stroke="var(--blue-text)"/>
        <text x="67" y="41" text-anchor="middle" font-size="10" font-weight="700" fill="var(--blue-text)">16B Header</text>
        <text x="67" y="57" text-anchor="middle" font-size="9" fill="var(--text-sub)">길이 프리픽스 + 검증</text>
        <rect x="126" y="20" width="222" height="48" rx="8" fill="var(--panel)" stroke="var(--line-strong)"/>
        <text x="237" y="41" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">JSON Payload (UTF-8)</text>
        <text x="237" y="57" text-anchor="middle" font-size="9" fill="var(--muted)">5종 안전 검사 통과 시 역직렬화</text>
        <rect x="12" y="84" width="336" height="50" rx="8" fill="var(--panel)" stroke="var(--line)"/>
        <text x="24" y="106" font-size="10" font-weight="700" fill="var(--green-text)">SemaphoreSlim(1,1) 송신 직렬화 → 패킷 바이트 혼선 방지</text>
        <text x="24" y="123" font-size="9.5" fill="var(--muted)">TCP 분할·병합 수신 강제 주입 테스트로 무결성 검증</text>
      </svg>
      <ul class="mechanic-clean-list">
        <li>16바이트 길이 헤더·5종 안전 검사 직접 구현</li>
        <li><code>SemaphoreSlim(1,1)</code>으로 비동기 동시 쓰기 직렬화</li>
        <li>TCP 조각난 수신 강제 테스트로 단위·통합 통과</li>
      </ul>
    </article>
  </div>
</section>

<section class="detail-section-card editorial-body" id="troubleshooting">
  <div class="detail-section-header"><h2>문제 해결 이야기</h2><span class="detail-section-badge">03 · TROUBLESHOOTING</span></div>
  <div class="easy-box-grid">
    <div class="easy-box">
      <div class="easy-box-head"><span class="easy-box-title">사례 1. 팀 피드백 반영 장르 전환</span><span class="mechanic-stat-pill">팀 합의</span></div>
      <ul class="mechanic-clean-list">
        <li><strong>문제</strong>: 탑뷰 액션 중 상대 경매 관전 여유 부족</li>
        <li><strong>해결</strong>: 재미·난이도·관심도 등 4가지 기준 정량 비교</li>
        <li><strong>결과</strong>: 타워 디펜스+경매 구조로 팀 전원 합의 전환</li>
      </ul>
    </div>
    <div class="easy-box">
      <div class="easy-box-head"><span class="easy-box-title">사례 2. TCP 소켓 동시 쓰기 혼선 위험</span><span class="mechanic-stat-pill">무결성</span></div>
      <ul class="mechanic-clean-list">
        <li><strong>문제</strong>: 비동기 동시 Write 시 바이트 혼선·JSON 파싱 오류</li>
        <li><strong>해결</strong>: <code>SemaphoreSlim</code>으로 1패킷씩 순차 전송 보장</li>
        <li><strong>검증</strong>: 강제 분할 패킷 수신 자동화 테스트 선검증</li>
      </ul>
    </div>
  </div>
</section>

<section class="detail-section-card editorial-body" id="result">
  <div class="detail-section-header"><h2>개발 현황 &amp; 회고</h2><span class="detail-section-badge">04 · STATUS &amp; TAKEAWAY</span></div>
  <ul class="mechanic-clean-list">
    <li><strong>완료 (2026.09)</strong>: <code>PacketFraming</code>·<code>TcpLobbyServer</code>·Unity MVVM 로비 테스트 완료</li>
    <li><strong>예정 (캡스톤)</strong>: 실시간 웨이브 전투·1~5성 무기 장착·서버 공용 경매</li>
    <li><strong>회고</strong>: 패킷 프레이밍·동기화 직접 구현으로 멀티플레이 원리 체득</li>
  </ul>
</section>`,c={slug:t,title:e,description:l,eyebrow:i,heading:n,subtitle:a,toc:s,overview:o,bodyHtml:r};export{r as bodyHtml,c as default,l as description,i as eyebrow,n as heading,o as overview,t as slug,a as subtitle,e as title,s as toc};
