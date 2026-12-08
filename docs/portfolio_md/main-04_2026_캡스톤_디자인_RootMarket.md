# [MAIN-04] 비드 앤 디펜스 · RootMarket (2026 캡스톤 디자인)

> **페이지 목표 구조**: `최후의 전사`(`projects/project-03-warrior.html`)와 동일한 6단 쇼케이스 레이아웃(`01 OVERVIEW` → `02 INTENT` → `03 CORE MECHANICS` → `[개발 전용] 인사팀 시선 코드 습관 리뷰` → `04 TROUBLESHOOTING` → `05 DELIVERABLES` → `06 RETROSPECTIVE`)으로 변환하기 위한 마스터 개인화 원고입니다.
> **최신 코드 반영(`2026.12` 기준)**: 기존 `2026.09` 시점 원고("로비만 완료, 프로토콜 v1, 64KB")를 로컬 저장소(`C:\Users\wnstn\Documents\GitHub\Bid_and_Defence`)의 최신 구현 상태로 전면 갱신하되, 로컬 자동 검증이 완료된 수직 슬라이스 범위와 정식 전체판 잔여 과제를 엄격히 구분해 사실성 있게 작성했습니다.

---

## 상단 헤딩 (Page Heading)

- **Eyebrow**: `PROJECT 04 · MULTIPLAYER CAPSTONE`
- **Title**: 비드 앤 디펜스 · RootMarket
- **Sub-title**: 각자의 독립 전장에서 몰려오는 몬스터 웨이브를 막으면서, 5웨이브마다 열리는 공용 비공개 경매로 핵심 무기와 애드온을 쟁탈하는 멀티플레이 타워 디펜스 게임입니다.

---

## 01 · OVERVIEW (프로젝트 쇼케이스 및 메타 패널)

### 스팀형 갤러리 슬롯 구성안 (`steam-gallery`)
> 로컬 `Bid_and_Defence` 프로젝트의 최신 빌드(`RunningFile/RootMarket.exe`) 및 `Docs/01_프로젝트/RootMarket/초기 기획 ConsoleAuction__참고 이미지/` 자산을 활용해 아래 5~6컷 구성을 권장합니다.
1. **인게임 전투 전장 & HUD 리디자인 화면**: 초원 레이어 배경 위 타워 배치·사거리/레벨 오러·전광판 HUD 화면
2. **애드온 테트리미노 보드 & 무기 장착 상세 창**: 회전·반전 점유 규칙이 적용된 애드온 보드와 타워 상세 패널
3. **5웨이브 공용 비공개 경매 UI**: 제한 시간 카운트다운과 1·2라운드 비공개 입찰 숫자패드·정산 화면
4. **멀티플레이 로비 & 시작 조건 안내 화면**: 방 생성/목록/채팅 색상/프로필 동기화 및 서버 3초 시작 카운트다운
5. **솔로 컴뱃 UX 테스트 씬 (`SoloCombatTestScene`)**: 1~30웨이브·몬스터 스폰·경매 단계를 즉시 검증하기 위해 만든 개발자 테스트 도구 화면
6. **초기 기획(`ConsoleAuction`) → `비드 앤 디펜스` 피벗 비교 아카이브 컷**

### 우측 메타 패널 (`steam-meta-panel`)
- **프로젝트 목표**: 엔진 고수준 네트워크 에셋에 기대지 않고 순수 C# 공용 프로토콜(`RootMarket.Protocol`)과 `.NET` TCP 전용 서버를 밑바닥부터 구축해, 로비부터 실시간 웨이브 방어·2라운드 비공개 경매·관전까지 서버 권한(Server-Authoritative)으로 판정하는 멀티플레이 게임을 구현하는 것이 목표였습니다.
- **기간**: `2026.03 ~ 진행 중` (3학년 캡스톤 디자인 · `2026.12` 기준 1~15웨이브 플레이테스트 수직 슬라이스 및 서버 권한 전투·경매 로컬 구현 완료)
- **장르**: `#멀티플레이` `#타워 디펜스` `#비공개 경매` `#C# TCP 전용서버`
- **역할**: 4인 캡스톤 팀 · **팀장 / 클라이언트·서버 아키텍트** (Feature `.asmdef` 모듈 설계, `PacketFraming` v4 및 TCP 서버 보호 계층, 서버 권한 전투·경매·로비 동기화, Supabase/Postgres 콘텐츠 로더·해시 검증, 단위/통합 테스트 구축)
- **핵심 결론**: 16B 헤더 프레이밍·코얼레싱 송신 큐·수신자별 입찰 마스킹 투영 등 서버 권한 한 판 루프와 대규모 자동화 테스트를 구축해 **교내 캡스톤 디자인 우수작품(대표 팀)**으로 선정되었습니다.

---

## 02 · INTENT (기획 의도)

처음 제가 팀에 가져갔던 초기 기획안은 2D 탑뷰 서바이버 액션과 테트리미노 공간 조립(`생장판`), 비공개 경매(`뿌리 장터`)를 결합한 **`ConsoleAuction`**이었습니다. 하지만 팀원들과 첫 피드백 회의를 거치며 제 초기안을 스스로 내려놓고 더 나은 장르로 피벗하게 되었습니다.

### 핵심 의도 카드 (`easy-box-grid`)
1. **팀원 피드백을 수용한 장르 피벗 (서바이버 액션 → 타워 디펜스)**: "실시간으로 캐릭터를 피하느라 바쁘면 상대 전장과 재화를 살피며 입찰 심리전을 벌일 여유가 없다"는 팀원 의견을 수용해, **핵심 재미 · 동기화 위험 · 기대 효과 · 팀원 관심도** 4가지 공통 기준으로 비교한 끝에 타워 디펜스로 합의해 발전시켰습니다.
2. **100마리 누적 '웨이브 붕괴' 생존 경쟁**: 각자 독립된 전장에서 웨이브를 막되 미처리 몬스터가 **100마리** 이상 쌓이면 즉시 탈락합니다. 내 방어선이 급한지, 경매용 골드를 아낄지 매 순간 줄타기하게 만들었습니다.
3. **5웨이브 주기 2라운드 비공개 공용 경매**: 5·10웨이브 등 고비마다 전리품이 공용 경매장에 올라옵니다. 상대의 남은 골드와 위기도를 훔쳐보며 1·2라운드 비공개 입찰로 핵심 무기·애드온을 뺏어 오는 심리전을 핵심 재미로 삼았습니다.
4. **클라이언트를 절대 믿지 않는 서버 권한(Server-Authoritative) 설계**: 치트나 비동기 응답 지연으로 골드가 이중 차감되거나 타인의 비공개 입찰가가 새어 나가지 않도록, 모든 경제·전투·경매 판정을 전용 C# 서버가 단독 확정하도록 목표를 세웠습니다.

---

## 03 · CORE MECHANICS & ARCHITECTURE (핵심 아키텍처 및 시각 도식 설계)

> `최후의 전사` 페이지의 `mechanic-visual-card`처럼 각 카드 상단에 SVG 도식이 들어가도록 구성한 4대 핵심 아키텍처입니다.

### 카드 1) 엔진 독립 3계층 분리와 Feature `.asmdef` 모듈화
- **[SVG 도식 설계안]**: `[Unity Client: ApplicationFlow · Lobby · Combat · UI (.asmdef 분리)]` ⇄ `[RootMarket.Protocol & Shared.Combat.Domain (순수 C# .NET Standard 2.1)]` ⇄ `[RootMarket.Server (.NET TCP 전용 서버 & Postgres 콘텐츠 캐시)]` 3단 블록 도식
- **설명**: 프로토콜 계약과 전투 도메인을 `UnityEngine` 참조가 전혀 없는 순수 C#으로 분리하고, 클라이언트도 기능별 `.asmdef` 어셈블리(`Runtime`/`Tests`)로 쪼갰습니다. 덕분에 Unity 에디터를 켜지 않고도 서버 전투·경매·패킷 로직을 `.NET` 테스트 러너로 수초 내에 검증합니다.

### 카드 2) 16바이트 길이 프리픽스(`PacketFraming` v4)와 송신 큐 코얼레싱
- **[SVG 도식 설계안]**: 상단 `16B 고정 헤더 [BodyLength 4B | Version 2B(v4) | MsgType 2B | RequestId 4B | PayloadLen 4B] + UTF-8 JSON (최대 512KB)` 구조도 + 하단 `OutboundMessageQueue (ReliableControl 제어 보장 vs ReplaceableState 최신 스냅샷 덮어쓰기)` 도식
- **설명**: TCP 부분 수신·뭉침을 해결하는 `ReadExactlyAsync`에 더해 첫 1바이트 도착 후 **프레임 완료 데드라인(`CreateLinkedTokenSource`)**으로 지연 공격을 차단했습니다. 서버 송신 큐는 반드시 전달해야 하는 **제어 패킷**과 최신 값만 의미 있는 **상태 스냅샷(`CoalesceKey` 병합)**을 분리해 네트워크 지연 시에도 큐 폭주 없이 최신 전장을 그립니다.

### 카드 3) 수신자별 비공개 입찰 마스킹 투영 (`MatchAuction`)
- **[SVG 도식 설계안]**: 중앙 `Server MatchAuction (Round 1 입찰 잠금 → Round 2 추가 입찰 → 낙찰·차액 환불)` → 플레이어 A·B·C 각각에게 내려가는 `Projected Snapshot (내 입찰가는 표시 / 미공개 라운드의 타인 입찰가는 0으로 마스킹)` 도식
- **설명**: 비공개 경매에서 전체 데이터를 그대로 브로드캐스트하면 패킷 스니핑만으로 남의 입찰가를 볼 수 있습니다. 서버의 `MatchAuction.Snapshot(playerId)`이 **수신자별로 스냅샷을 개별 투영**해 라운드가 공개되기 전까지 타인의 입찰 금액을 원천 은닉하고, 도중 탈락·이탈자의 입찰금은 즉시 환불 처리합니다.

### 카드 4) 콘텐츠 릴리스 해시(`CatalogHash`) 검증과 루프백 솔로 테스트 씬
- **[SVG 도식 설계안]**: `[DB/콘텐츠 Release → DeepCopy 격리 & CatalogHash 생성]` → `[CombatSceneReady 시 서버-클라 해시 대조]` + 우측 `[SoloCombatLoopbackTransport (서버 없이 1~30웨이브·경매 UX 즉시 시뮬레이션)]` 도식
- **설명**: 전투 진입 시 클라이언트와 서버의 `ReleaseId`·`CatalogHash`가 다르면 즉시 진입을 거부(`ContentMismatch`)해 밸런스 데이터 불일치 버그를 막았습니다. 또한 UI/UX 반복 수정을 빠르게 하기 위해 `ICombatOnlineTransport`를 루프백으로 대체한 **솔로 컴뱃 테스트 씬**을 구축해 개발 속도를 높였습니다.

---

## [개발 프로젝트 전용] 인사팀 · 기술면접관 시선의 코드 리뷰 & 코드 습관 정의

> **검토 근거**: 로컬 전체 저장소(`C:\Users\wnstn\Documents\GitHub\Bid_and_Defence`) 직접 코드 리뷰 — `PacketFraming.cs`, `ClientConnection.cs`, `OutboundMessageQueue.cs`, `MatchCoordinator.cs`, `MatchAuction.cs`, `SceneTransitionQueue.cs` 및 `Server.Tests` / `Assets/Features/*/Tests`

인사팀 및 게임 서버·클라이언트 기술면접관의 시선에서 `Bid_and_Defence` 코드베이스를 리뷰하면, 학부 캡스톤 수준을 훌쩍 넘어 **전작(`Project Pharmacy`)의 아쉬움을 실제 코드 아키텍처로 완벽히 설욕한 5가지 성숙한 습관**이 확인됩니다.

1. **"시간(`IMatchClock`)과 전송 계층(`ICombatOnlineTransport`)을 추상화해 결정론적(Deterministic) 테스트를 짜는 습관"**
   - 멀티플레이 경매 마감(`20초`)이나 시작 카운트다운(`30초`)을 `DateTime.Now`로 직접 짜면 단위 테스트가 불가능하거나 느려집니다. `MatchCoordinator`에 `IMatchClock`을 주입해 시간 경과를 코드로 즉시 시뮬레이션하고, `AuctionCycleTests`, `RulebookCountdownTests`, `ServerAuthoritativeCombatSliceTests` 등 수십 개의 자동화 테스트로 규칙을 검증하는 습관은 실무 테스트 주도 개발의 정석에 가깝습니다.
2. **"네트워크 경계에서 악의적이거나 느린 연결을 기본값으로 의심하는 보안·안정성 습관"**
   - `PacketFraming.ReadAsync`의 `checked(offset + count)` 정수 오버플로우 검사, 첫 바이트 수신 직후 `completionDeadline` 타이머 가동, `ClientConnection`의 미인증 세션 `HelloTimeout`, `ClientRequestRateLimiter`, `WriteTimeout(5초)` + `SemaphoreSlim(1,1)` 쓰기 직렬화까지 — 단순 기능 동작("로컬에서 패킷 잘 간다")에 만족하지 않고 운영 환경의 장애 시나리오를 코드 레벨에서 방어하고 있습니다.
3. **"상태 동기화에서 멱등성(Idempotency), 리비전 번호(`Revision`), 백프레셔(`DeliveryClass`)를 챙기는 습관"**
   - `MatchCoordinator.MarkPlayerReady`의 `// Duplicate ready packets must not restart the countdown.` 처리, 매 상태 변경 시 `MatchRevision` / `PhaseRevision` / `GoldRevision` 단조 증가, 그리고 `OutboundMessageQueue`에서 구형 상태 스냅샷을 `CoalesceKey`로 교체하는 설계는 비동기 분산 상태의 경합 문제를 정확히 이해하고 있음을 증명합니다.
4. **"공유 참조 오염을 막는 방어적 깊은 복사(`ContentCopies.DeepCopy`)와 불변 DTO 습관"**
   - 매치 생성 시 원본 밸런스 카탈로그 참조를 그대로 넘기지 않고 `ContentCopies.DeepCopy`로 매치별 데이터를 격리하며, 클라이언트 뷰(`AuthoritativeCombatViewController`)는 서버가 내려준 `ArenaKeyframeBroadcast`를 읽기 전용으로 그리기만 하도록(`read-only rendering`) 단방향 데이터 흐름을 강제했습니다.
5. **"'구현됨'과 '검증됨'과 '출시 완료'를 절대 섞어 부르지 않는 엔지니어링 정직성"**
   - `Docs/01_Projects/game-production/GAME_PRODUCTION_ROADMAP.md`에 *"소스가 존재함을 배포나 플레이 검증 완료로 부르지 않는다"*, *"AI 프로토타입 수치를 사용자 확정 밸런스로 승격하지 않는다"*고 명시해 둔 문서화 태도는 팀장으로서 기술 부채와 프로젝트 현주소를 객관적으로 통제하는 탁월한 습관을 보여줍니다.

---

## 04 · TROUBLESHOOTING (직면한 문제와 선택한 해결책)

### 사례 1. 내 초기 기획안(`ConsoleAuction`)에 대한 팀원 이견과 객관적 기준을 통한 장르 피벗
- **무슨 문제?** 과거 다른 기획 프로젝트에서 직관적인 인상만으로 의견을 주고받아 아쉬웠던 경험이 있었는데, 이번 캡스톤에서도 제가 제안한 탑뷰 서바이버+경매 안에 대해 팀원이 "전투 조작에 시선이 묶여 경매 심리전이 살지 않는다"는 이견을 제시했습니다.
- **어떻게 고쳤나?** 내 안을 방어하거나 취향 싸움으로 흐르지 않도록 **① 핵심 재미 전달력, ② 멀티플레이 동기화 구현 위험, ③ 기대 효과, ④ 팀원 관심도** 4가지 공통 평가표를 만들어 기존안과 타워 디펜스 대안을 나란히 비교했습니다. 모두가 납득한 결론으로 `비드 앤 디펜스` 피벗에 합의했고, 결과적으로 캡스톤 우수작품(대표 팀) 선정까지 이어졌습니다.

### 사례 2. TCP 바이트 스트림 경계 파편화, 동시 송신 섞임 및 느린 수신자 큐 적체 문제
- **무슨 문제?** TCP 소켓 통신에서는 패킷이 쪼개지거나 붙어서 도착해 JSON 역직렬화가 깨질 수 있고, 서버에서 전투 스냅샷과 제어 응답을 여러 비동기 태스크로 동시에 쏘면 바이트가 섞이거나 느린 클라이언트의 송신 큐가 밀리는 위험이 있었습니다.
- **어떻게 고쳤나?** 16바이트 고정 헤더 기반 `PacketFraming`(`ReadExactlyAsync` + 프레임 완료 타임아웃 + 5단계 헤더 검증)을 순수 C# 계층으로 분리해 조각난 바이트 주입 단위 테스트로 먼저 검증했습니다. 송신 측은 `SemaphoreSlim` 직렬화 위에 `OutboundMessageQueue`를 두어, 제어 명령(`ReliableControl`)은 보존하고 반복 전장 스냅샷(`ReplaceableState`)은 `CoalesceKey`로 최신본만 남기도록 해결했습니다.

### 사례 3. 비동기 씬 전환 경합으로 인한 로비 튕김 및 중복 진입 버그
- **무슨 문제?** 로비에서 매치 시작 카운트다운·퇴장·복귀 이벤트가 짧은 간격으로 겹칠 때 씬 전환이 중복 호출되거나 이미 방 상태가 바뀌었는데도 이전 전환 작업이 뒤늦게 실행되어 로비가 튕기는 문제가 발생했습니다.
- **어떻게 고쳤나?** `SceneTransitionQueue`에 `SemaphoreSlim(1,1)` 게이트와 `allowed(destination)`, `stillCurrent` 유효성 콜백, 이미 목표 씬에 있을 때의 조기 반환 가드를 두어 서버 세션·방 상태가 유효한 단일 전환만 순차 실행되도록 안정화했습니다.

---

## 05 · DELIVERABLES & STATUS (개발 현황 및 산출물 — `2026.12` 기준)

- **선정 성과**: 2026학년도 교내 캡스톤 디자인 **우수작품 (대표 팀)** 선정
- **로컬 구현 및 자동화 테스트 완료 범위 (`2026.12` 현재)**:
  - **공용 프로토콜 (`RootMarket.Protocol` v4)**: 16B 길이 프리픽스 프레이밍(512KB 상한, 프레임 완료 타임아웃), 로비·전투·경제·경매·관전 DTO 및 단위 테스트
  - **전용 서버 (`RootMarket.Server`)**: TCP 세션 보호(`HelloTimeout`, 레이트 리미터, 코얼레싱 큐), 서버 권한 로비(3초 카운트다운), 서버 권한 전투 월드(`ServerCombatWorld`), 2라운드 비공개 경매(`MatchAuction`), 미션·관전 스냅샷, Postgres 콘텐츠 로더 & `CatalogHash` 검증 및 서버 단위/통합 테스트 스위트
  - **Unity 클라이언트 (`Assets/Features/*`)**: Feature `.asmdef` 분리 아키텍처, R3/UniTask 기반 로비·전투·애드온 보드·경매 HUD 리디자인, 1~30웨이브 검증용 솔로 루프백 테스트 씬(`SoloCombatTestScene`), EditMode 단위 테스트
- **현재 진행 중인 출하 게이트 과제 (`1~15웨이브` 첫 완성형 통합 플레이테스트 인계 단계)**:
  - 상점 3·4티어 및 7~30웨이브 전체판 밸런스 데이터 확정, 종료 매치 정리 정책 마무리, 실제 2~4인 다중 클라이언트 통합 플레이 검수 및 BGM/SFX 연결

---

## 06 · RETROSPECTIVE (회고)

### 잘된 점 · 배운 점
- 고수준 네트워크 엔진에 의존하지 않고 TCP 프레이밍, 송신 큐 코얼레싱, 수신자별 비공개 경매 마스킹 투영, 콘텐츠 해시 검증까지 밑바닥부터 직접 설계하며 멀티플레이 신뢰 경계(Trust Boundary)의 원리를 몸으로 체득했습니다.
- 특히 직전 `내 약국에는 정상이 없다`에서 가장 아쉬웠던 **자동화 회귀 테스트 부재**를 극복하기 위해, 이번에는 도메인·프로토콜·시계(`IMatchClock`)를 엔진에서 분리해 대규모 자동화 테스트로 먼저 검증하는 개발 습관을 실제로 정착시켰습니다.

### 아쉬운 점 · 현재 집중하고 있는 것
- 서버 권한 판정 구조와 UI 파이프라인을 견고하게 세우는 데 집중한 만큼, 이제 남은 캡스톤 마감까지는 확정된 루프 위에서 1~15웨이브(및 확장 30웨이브) 실플레이 밸런스 감각과 사운드·다중 참가자 실전 QA 완성도를 끌어올리는 데 집중하고 있습니다.

---

## 🛠️ 문서 변경 내역 & 내 기억으로 수정·보충할 체크리스트

### A. 기존 MD(`2026.09` 기준) 대비 주요 변경 내역
1. **`2026.12` 최신 `Bid_and_Defence` 코드베이스 전면 반영**: 기존 문서에는 "로비 수직 슬라이스만 완료, 64KB 상한, 전투·경매는 미구현"으로 적혀 있었으나, 실제 로컬 저장소를 분석해 **`PacketFraming` v4(512KB), `OutboundMessageQueue` 코얼레싱, `ServerCombatWorld` 서버 권한 전투, `MatchAuction` 수신자별 비공개 입찰 투영, `CatalogHash` 검증, `SoloCombatTestScene`, 전투 HUD 리디자인(`2026.11~12`)**까지 최신 진척도를 정확히 업데이트했습니다.
2. **사실성 원칙 유지 (`GAME_PRODUCTION_ROADMAP.md` 기준)**: 로컬 구현·자동 테스트 완료 범위와 아직 다중 플레이어 실검수·7~30웨이브 밸런싱이 남은 범위를 투명하게 구분해 면접에서 어떤 질문이 들어와도 흔들리지 않게 구성했습니다.
3. **실제 코드 기반 인사팀 코드 습관 리뷰 5항목 추가**: `IMatchClock`, `OutboundMessageQueue`, `MatchAuction`, `ContentCopies.DeepCopy`, 문서 정직성 등 면접관이 감탄할 실제 설계 디테일을 뽑아 정리했습니다.

### B. 사용자 직접 첨삭 · 개인화 수정란 (이 아래에 바로 메모하거나 본문을 고쳐주세요)
- **[질문 1 · 최근 11~12월 작업 중 가장 뿌듯했거나 힘들었던 문제]**: 최근 커밋 로그에 있던 `로비 튕김 버그 해결(4d69142)`, `전투 UI/HUD 개편 및 애드온 보드 서버 동기화(c7c1ae2)`, `텍스처 최적화(1d93df4)`, `솔로 컴뱃 UX 테스트 씬(dad4c74)` 중 본인이 트러블슈팅 메인 사례로 더 내세우고 싶은 에피소드가 있다면 적어주세요!
  - *내 수정 메모*: 
- **[질문 2 · GitHub 저장소 공개 계획 및 시연 영상/스크린샷]**: `Bid_and_Defence` GitHub 링크를 공개할지 여부와, 스팀형 갤러리에 넣을 인게임 로비·전투·경매 캡처 본을 준비할지 메모해 주세요.
  - *내 수정 메모*: 
