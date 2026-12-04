const r="assignment-04",n="04. 모바일인덱스 순위 심층 분석 & 플레이 추천 보고서 | 조준수 포트폴리오",t="조준수 포트폴리오 - 과제 04: 모바일인덱스 실시간 순위 심층 분석(2026.09.17 vs 2026.10.01) 및 게임 플레이 추천 보고서",s="ASSIGNMENT 04 / MARKET DATA ANALYSIS",d="04. [시장 데이터 분석] 모바일인덱스 순위 심층 분석 & 플레이 추천 보고서",a="2주간 매출 지표를 교차 비교해 선정한 개발자·기획자 추천 타이틀 5선",e=[{id:"growth",label:"경험 평가와 배운 점"},{id:"overview",label:"개요와 담당 역할"},{id:"tab-play",label:"기획자/개발자를 위한 필수 플레이 추천 5선"},{id:"takeaways",label:"회고와 결론"}],i="assignment-04.css",l=`<section class="learning-growth-card" id="growth">\r
        <span class="growth-header-label">BEFORE / AFTER</span>\r
        <h2 class="growth-title">경험 평가와 배운 점</h2>\r
\r
        <div class="before-after-grid">\r
          <!-- Before Box -->\r
          <div class="before-box">\r
            <span class="ba-label">분석 전 한계 (BEFORE)</span>\r
            <ul class="ba-list">\r
              <li>1회성 스냅샷만 보고 단기 이벤트 급등과 장기 잔존력을 구분하지 못했습니다.</li>\r
              <li>Google Play와 App Store의 유저 과금 성향 차이를 단일 시장으로 혼동했습니다.</li>\r
              <li>추천 게임을 고를 때 객관적 순위 데이터 근거를 제시하기 어려웠습니다.</li>\r
            </ul>\r
          </div>\r
\r
          <!-- After Box -->\r
          <div class="after-box">\r
            <span class="ba-label">분석 후 성과 (AFTER)</span>\r
            <ul class="ba-list">\r
              <li><strong>14일 시계열 크로스 분석:</strong> 184개 순위 데이터를 대조해 급등·유지·하락 패턴을 분리했습니다.</li>\r
              <li><strong>플랫폼 양극화 규명:</strong> 구글(MMORPG 헤비 과금)과 앱스토어(서브컬처·캐주얼 버스트) 차이를 입증했습니다.</li>\r
              <li><strong>데이터 기반 5대 추천선:</strong> 앱스토어 1위로 급등한 『명조』 등 핵심 연구 타이틀 5종을 체계화했습니다.</li>\r
            </ul>\r
          </div>\r
        </div>\r
\r
        <!-- Conflict & Problem Solving Case -->\r
\r
      </section>\r
\r
      <!-- 01. HERO & META GRID -->\r
      <section class="detail-hero-box" id="overview"><h2>과제 개요</h2>\r
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">\r
          <span class="badge-tag">ASSIGNMENT 04</span>\r
          <span class="badge-tag">시장 데이터 분석 보고서</span>\r
          <span class="badge-tag">184개 데이터 포인트 비교</span>\r
          <span class="badge-tag">2026.10.01</span>\r
        </div>\r
\r
\r
\r
\r
        <p class="detail-lead-summary">\r
          2026년 9월 17일과 10월 1일, 두 시점의 모바일인덱스 매출 순위 184개 데이터를 교차 비교한 보고서입니다.\r
          플랫폼별 결제 성향과 장르 메타 변화를 진단하고, 지금 직접 플레이해 봐야 할 핵심 타이틀 5종을 도출했습니다.\r
        </p>\r
\r
        <div class="meta-spec-grid">\r
          <div class="meta-spec-item">\r
            <span>분석 데이터 규모</span>\r
            <strong>184개 데이터 포인트 (TOP 46 × 2)</strong>\r
          </div>\r
          <div class="meta-spec-item">\r
            <span>비교 시점 간격</span>\r
            <strong>14일간 시계열 크로스 분석</strong>\r
          </div>\r
          <div class="meta-spec-item">\r
            <span>최우선 추천 1픽</span>\r
            <strong>명조: 워더링 웨이브 (KURO)</strong>\r
          </div>\r
        </div>\r
      </section>\r
\r
      <!-- 02. CORE LEARNING OUTCOMES & GROWTH ASSESSMENT (Prioritized at Top) -->\r
\r
    <!-- Navigation Tabs -->\r
    <nav class="nav-tabs-wrapper" role="tablist">\r
      <button class="tab-btn active" data-tab="tab-play" role="tab">\r
        어떤 게임을 플레이해야 하는가?\r
      </button>\r
      <button class="tab-btn" data-tab="tab-compare" role="tab">\r
        2주간 순위 변동 &amp; 데이터 테이블\r
      </button>\r
      <button class="tab-btn" data-tab="tab-platform" role="tab">\r
        <span></span> 플랫폼별 양극화 (Google vs Apple)\r
      </button>\r
      <button class="tab-btn" data-tab="tab-genre" role="tab">\r
        장르 메타 &amp; 퍼블리셔 지형도\r
      </button>\r
    </nav>\r
\r
    <!-- =========================================================================\r
         TAB 1: 어떤 게임을 플레이해야 하는가? (핵심 가이드)\r
         ========================================================================= -->\r
    <section class="tab-pane active" id="tab-play">\r
      <div class="highlight-box">\r
        <h4>핵심 결론: 왜 『명조: 워더링 웨이브』가 최우선 분석 대상인가?</h4>\r
        <p>\r
          2026년 10월 1일 기준, <strong>앱스토어 매출 1위</strong>로 급등한 <strong>『명조: 워더링 웨이브』</strong>는 두 가지를 동시에 보여 줍니다.\r
          업데이트 당일 매출을 폭발시키는 <strong>버스트형 라이브 BM</strong>과 모바일 터치 한계를 넘은 <strong>3D 액션 조작계</strong>입니다.\r
          픽업 상점 동선과 패링·에코 파밍 루프는 현시점에서 가장 먼저 뜯어봐야 할 기준 사례입니다.\r
        </p>\r
      </div>\r
\r
      <h3 style="margin-bottom: 16px;">기획자/개발자를 위한 필수 플레이 추천 5선</h3>\r
\r
      <div class="recommend-grid">\r
        <!-- 1. 명조 -->\r
        <article class="rec-card primary">\r
          <div>\r
            <span class="rec-badge gold">MUST PLAY · 최우선 1픽</span>\r
            <h4 class="rec-title">명조: 워더링 웨이브</h4>\r
            <div class="rec-pub">KURO GAMES · 서브컬처 오픈월드 액션 RPG</div>\r
            <div class="rec-data-badge">\r
              <span class="rank-pill rise">App Store 1위 (▲34)</span>\r
              <span class="rank-pill">Google Play 22위</span>\r
              <span class="rank-pill">플랫폼 갭 21계단</span>\r
            </div>\r
            <ul class="rec-points">\r
              <li><strong>버스트(Burst)형 과금 모델</strong>: 버전 업데이트 및 한정 캐릭터 픽업 시점에 단 하루 만에 차트 정상을 석권하는 가차/천장 구조 분석</li>\r
              <li><strong>극상의 모바일 조작계</strong>: 패링(Parrying), 극한 회피, 캐릭터 교체 협주 스킬이 터치 UI에서 오동작 없이 구현된 UX 벤치마킹</li>\r
              <li><strong>에코(Echo) 파밍 루프</strong>: 필드 몬스터 수집이 유저의 인게임 체류 시간(Playtime)과 리텐션에 미치는 심리적 기제 분석</li>\r
            </ul>\r
          </div>\r
          <div style="border-top-width: 1px; border-top-style: solid; padding-top: 10px;">\r
            <strong>플레이 목표</strong>: 픽업 상점 UI 열람, 첫 에코 파밍 완료, 보스전 패링 타이밍 체감\r
          </div>\r
        </article>\r
\r
        <!-- 2. 운빨존많겜 -->\r
        <article class="rec-card">\r
          <div>\r
            <span class="rec-badge blue">캐주얼 협동 · 도파민 픽</span>\r
            <h4 class="rec-title">운빨존많겜</h4>\r
            <div class="rec-pub">111% · 캐주얼 협동 타워 디펜스</div>\r
            <div class="rec-data-badge">\r
              <span class="rank-pill">Google Play 10위</span>\r
              <span class="rank-pill">App Store 7위</span>\r
              <span class="rank-pill">2주 연속 TOP 10 유지</span>\r
            </div>\r
            <ul class="rec-points">\r
              <li><strong>RNG(확률)와 2인 협동의 극대화</strong>: 단순한 소환·합성 룰 위에 확률 변수를 결합하여 유저에게 끝없는 재도전(Retry)을 유발하는 설계</li>\r
              <li><strong>소액 과금 &amp; 배틀패스 BM</strong>: 고액 과금 없이도 대작 MMORPG를 제치고 TOP 10 매출을 수성하는 라이트 BM 모델의 교과서</li>\r
            </ul>\r
          </div>\r
          <div style="border-top-width: ; border-top-style: ; padding-top: 10px;">\r
            <strong>플레이 목표</strong>: 협동 모드 20웨이브 달성, 유료 배틀패스 보상 구간 구조 분석\r
          </div>\r
        </article>\r
\r
        <!-- 3. 메이플 키우기 -->\r
        <article class="rec-card">\r
          <div>\r
            <span class="rec-badge green">방치형 키우기 · IP 확장 픽</span>\r
            <h4 class="rec-title">메이플 키우기</h4>\r
            <div class="rec-pub">NEXON · 방치형 키우기 RPG</div>\r
            <div class="rec-data-badge">\r
              <span class="rank-pill">Google Play 8위</span>\r
              <span class="rank-pill">App Store 5위</span>\r
              <span class="rank-pill">양대마켓 최상위 안정권</span>\r
            </div>\r
            <ul class="rec-points">\r
              <li><strong>피로도 제로의 성장 쾌감</strong>: 바쁜 직장인의 스낵 컬처와 메이플스토리 고유의 감성 IP를 접목한  온보딩</li>\r
              <li><strong>숫자 인플레이션 억제 경제학</strong>: 수십억 단위 공격력 상승에도 재화 가치가 붕괴하지 않는 촘촘한 잠재능력/장비 승급 밸런싱</li>\r
            </ul>\r
          </div>\r
          <div style="border-top-width: ; border-top-style: ; padding-top: 10px;">\r
            <strong>플레이 목표</strong>: 1일 방치 후 접속 시 오프라인 보상 설계 및 장비 뽑기 티켓 소모 루프 관찰\r
          </div>\r
        </article>\r
\r
        <!-- 4. 가십하버 & WOS -->\r
        <article class="rec-card">\r
          <div>\r
            <span class="rec-badge blue">글로벌 캐주얼 · 머지 픽</span>\r
            <h4 class="rec-title">가십하버 / WOS</h4>\r
            <div class="rec-pub">Microfun / Century Games · 머지 &amp; 생존 SLG</div>\r
            <div class="rec-data-badge">\r
              <span class="rank-pill">WOS: 구글 4위 / 앱 8위</span>\r
              <span class="rank-pill">가십하버: 구글 11위 / 앱 12위</span>\r
            </div>\r
            <ul class="rec-points">\r
              <li><strong>머지(Merge) 장르의 결제 락인</strong>: 2개 오브젝트 합성 + 주문 납품 + 막장 스토리의 결합이 3050 유저의 에너지를 결제시키는 마력</li>\r
              <li><strong>하이브리드 SLG의 퍼널(Funnel)</strong>: 캐주얼한 미니게임으로 시작해 길드전/PvP로 유도하는 글로벌 UA 및 온보딩 공식</li>\r
            </ul>\r
          </div>\r
          <div style="border-top-width: ; border-top-style: ; padding-top: 10px;">\r
            <strong>플레이 목표</strong>: 가십하버 레스토랑 3단계 복원 및 에너지 소진 시 노출되는 과금 패키지 확인\r
          </div>\r
        </article>\r
\r
        <!-- 5. 트릭컬 리바이브 -->\r
        <article class="rec-card">\r
          <div>\r
            <span class="rec-badge gold">라이브 역주행 · 프로모션 픽</span>\r
            <h4 class="rec-title">트릭컬 리바이브</h4>\r
            <div class="rec-pub">EPIDGames · 서브컬처 수집형 RPG</div>\r
            <div class="rec-data-badge">\r
              <span class="rank-pill rise">Google Play 6위 (▲90+)</span>\r
              <span class="rank-pill">3주년 600뽑기 파격 이벤트</span>\r
            </div>\r
            <ul class="rec-points">\r
              <li><strong>파격적 사은행사의 경제학</strong>: '600뽑기'를 무료로 제공하면서도 오히려 구글 매출 6위로 역주행시킨 복귀 유저 락인 프로모션 기획</li>\r
              <li><strong>밈(Meme)과 팬덤 결속</strong>: '볼따구' 시그니처 인터랙션과 개발자 친화적 소통이 만들어내는 강력한 바이럴 효과</li>\r
            </ul>\r
          </div>\r
          <div style="border-top-width: ; border-top-style: ; padding-top: 10px;">\r
            <strong>플레이 목표</strong>: 600뽑기 수령 후 신규/복귀 전용 스페셜 패키지 팝업 배치 방식 연구\r
          </div>\r
        </article>\r
      </div>\r
\r
      <!-- 기획자 플레이 체크리스트 -->\r
      <div class="content-card" style="margin-top: 30px;">\r
        <h4 class="card-title">게임 기획자/개발자를 위한 실전 플레이 분석 체크리스트</h4>\r
        <div class="table-container">\r
          <div class="table-scroll" tabindex="0" role="region" aria-label="표 가로 스크롤"><table>\r
            <thead>\r
              <tr>\r
                <th>분석 차원</th>\r
                <th>핵심 관찰 질문</th>\r
                <th>주요 대상 게임</th>\r
              </tr>\r
            </thead>\r
            <tbody>\r
              <tr>\r
                <td><strong>1. 최초 3분 온보딩</strong></td>\r
                <td>첫 튜토리얼에서 텍스트 설명을 최소화하고 직관적으로 룰을 각인시켰는가?</td>\r
                <td>운빨존많겜, 메이플 키우기</td>\r
              </tr>\r
              <tr>\r
                <td><strong>2. 조작계 및 액션 피드백</strong></td>\r
                <td>가상 조이스틱과 버튼 배치가 양손 엄지 범위 내에서 편안하며, 회피/패링 시 명확한 햅틱/비주얼 피드백이 있는가?</td>\r
                <td>명조: 워더링 웨이브</td>\r
              </tr>\r
              <tr>\r
                <td><strong>3. 결제 트리거 (Paywall)</strong></td>\r
                <td>게임을 진행하다 첫 번째 결제 유혹을 느끼는 순간(벽)은 어디이며, 소액 패키지의 가격 탄력성은 어떠한가?</td>\r
                <td>가십하버, 트릭컬 리바이브</td>\r
              </tr>\r
              <tr>\r
                <td><strong>4. 엔드 콘텐츠 순환 루프</strong></td>\r
                <td>캐릭터 육성이 완료된 후에도 접속할 이유(파밍, 경쟁, 길드전)를 지속 공급하는가?</td>\r
                <td>명조 (에코 파밍), WOS (연맹전)</td>\r
              </tr>\r
            </tbody>\r
          </table></div>\r
        </div>\r
      </div>\r
    </section>\r
\r
    <!-- =========================================================================\r
         TAB 2: 2주간 순위 변동 & 데이터 테이블\r
         ========================================================================= -->\r
    <section class="tab-pane" id="tab-compare">\r
      <div class="stat-row">\r
        <div class="stat-card">\r
          <div class="val">▲ 34</div>\r
          <div class="lbl">명조: 워더링 웨이브 (앱 35위 → 1위)</div>\r
        </div>\r
        <div class="stat-card">\r
          <div class="val">▲ 90+</div>\r
          <div class="lbl">트릭컬 리바이브 (구글 40위권 밖 → 6위)</div>\r
        </div>\r
        <div class="stat-card">\r
          <div class="val">28종</div>\r
          <div class="lbl">10.01 양대 마켓 동시 차트인 타이틀</div>\r
        </div>\r
        <div class="stat-card">\r
          <div class="val">1위 탈환</div>\r
          <div class="lbl">제우스: 오만의 신 (구글 2위 → 1위)</div>\r
        </div>\r
      </div>\r
\r
      <!-- 인터랙티브 테이블 필터 -->\r
      <div class="content-card">\r
        <div class="filter-bar">\r
          <input type="text" id="gameSearch" class="search-input" placeholder="게임명 또는 배급사 검색...">\r
          <div class="filter-buttons">\r
            <button class="filter-btn active" data-filter="all">전체 (28종)</button>\r
            <button class="filter-btn" data-filter="top10">TOP 10권</button>\r
            <button class="filter-btn" data-filter="subculture">서브컬처</button>\r
            <button class="filter-btn" data-filter="mmorpg">MMORPG</button>\r
            <button class="filter-btn" data-filter="casual">캐주얼/머지</button>\r
          </div>\r
        </div>\r
\r
        <div class="table-container">\r
          <div class="table-scroll" tabindex="0" role="region" aria-label="표 가로 스크롤"><table id="rankTable">\r
            <thead>\r
              <tr>\r
                <th>통합 순위</th>\r
                <th>게임명</th>\r
                <th>배급사</th>\r
                <th>장르 메타</th>\r
                <th>구글 순위 (10/01)</th>\r
                <th>앱스토어 순위 (10/01)</th>\r
                <th>플랫폼 순위 격차</th>\r
              </tr>\r
            </thead>\r
            <tbody>\r
              <!-- Data rows rendered by JS -->\r
            </tbody>\r
          </table></div>\r
        </div>\r
      </div>\r
    </section>\r
\r
    <!-- =========================================================================\r
         TAB 3: 플랫폼별 양극화 (Google vs Apple)\r
         ========================================================================= -->\r
    <section class="tab-pane" id="tab-platform">\r
      <div class="content-card">\r
        <h4 class="card-title">안드로이드 vs iOS 유저 결제 생태계 비교</h4>\r
\r
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: 20px; margin-bottom: 24px;">\r
          <div style="padding: 22px; border-radius: var(--radius-sm); border-top-style: ; border-top-width: ; border-right-style: ; border-right-width: ; border-bottom-style: ; border-bottom-width: ; border-left-style: ; border-left-width: ; border-image-source: ; border-image-slice: ; border-image-width: ; border-image-outset: ; border-image-repeat: ;">\r
            <h5 style="margin: 0px 0px 12px;">Google Play 생태계 특성</h5>\r
            <ul style="padding-left: 20px; margin: 0px; display: flex; flex-direction: column; gap: 8px;">\r
              <li><strong>MMORPG 독식 (12종, 26.1%)</strong>: 제우스(1위), 이클립스(2위), 리니지M(5위), 오딘(13위) 등 고연령 헤비 과금러 포진</li>\r
              <li><strong>하드코어 SLG의 롱런</strong>: WOS(4위), 킹샷(7위), 라스트 워(14위) 등 과금 기반 영지전 선호</li>\r
              <li><strong>순위 안정성</strong>: 결제 고래층의 이탈이 적어 순위 변동 폭이 상대적으로 완만함</li>\r
            </ul>\r
          </div>\r
\r
          <div style="padding: 22px; border-radius: var(--radius-sm); border-top-style: ; border-top-width: ; border-right-style: ; border-right-width: ; border-bottom-style: ; border-bottom-width: ; border-left-style: ; border-left-width: ; border-image-source: ; border-image-slice: ; border-image-width: ; border-image-outset: ; border-image-repeat: ;">\r
            <h5 style="margin: 0px 0px 12px;">Apple App Store 생태계 특성</h5>\r
            <ul style="padding-left: 20px; margin: 0px; display: flex; flex-direction: column; gap: 8px;">\r
              <li><strong>서브컬처 &amp; 고사양 액션 1위</strong>: 명조(1위), 붕괴 스타레일(23위), 이환(29위), 젠레스 존 제로(39위)</li>\r
              <li><strong>스포츠 &amp; 캐주얼 강세</strong>: 컴프야V26(3위), FC 온라인 M(6위), 포켓몬 카드 Pocket(41위)</li>\r
              <li><strong>버스트형 널뛰기</strong>: 픽업/업데이트 시점에 단숨에 수십 계단을 뛰어넘는 폭발적 결제 특성</li>\r
            </ul>\r
          </div>\r
        </div>\r
\r
        <h5 style="margin: 24px 0px 12px;">플랫폼 간 극단적 순위 격차 TOP 6 분석</h5>\r
        <div class="table-container">\r
          <div class="table-scroll" tabindex="0" role="region" aria-label="표 가로 스크롤"><table>\r
            <thead>\r
              <tr>\r
                <th>게임명</th>\r
                <th>구글 순위</th>\r
                <th>앱스토어 순위</th>\r
                <th>격차 (|G - A|)</th>\r
                <th>원인 및 인사이트</th>\r
              </tr>\r
            </thead>\r
            <tbody>\r
              <tr>\r
                <td><strong>명조:워더링 웨이브</strong></td>\r
                <td>22위</td>\r
                <td>1위</td>\r
                <td class="diff-up">21계단 (iOS 압승)</td>\r
                <td>고사양 그래픽에 민감한 2030 코어 게이머의 아이폰/아이패드 플레이 집중</td>\r
              </tr>\r
              <tr>\r
                <td><strong>컴투스프로야구V26</strong></td>\r
                <td>25위</td>\r
                <td>3위</td>\r
                <td class="diff-up">22계단 (iOS 압승)</td>\r
                <td>KBO 포스트시즌 개막에 따른 2030 청년 야구팬들의 인앱 결제 집중</td>\r
              </tr>\r
              <tr>\r
                <td><strong>승리의 여신: 니케</strong></td>\r
                <td>15위</td>\r
                <td>45위</td>\r
                <td class="diff-down">30계단 (Google 압승)</td>\r
                <td>안드로이드 원스토어/구글플레이 성인 남성 유저층의 결제 비중 집중</td>\r
              </tr>\r
              <tr>\r
                <td><strong>FC 온라인 M</strong></td>\r
                <td>40위권 밖</td>\r
                <td>6위</td>\r
                <td class="diff-up">34계단+ (iOS 압승)</td>\r
                <td>PC 피파온라인과의 모바일 연동 및 이적시장/카드팩 결제의 iOS 집중</td>\r
              </tr>\r
              <tr>\r
                <td><strong>WPL (홀덤/토너먼트)</strong></td>\r
                <td>43위권</td>\r
                <td>17위</td>\r
                <td class="diff-up">26계단 (iOS 압승)</td>\r
                <td>3040 직장인 아이폰 유저들의 마인드 스포츠(텍사스 홀덤) 소액 결제</td>\r
              </tr>\r
              <tr>\r
                <td><strong>이클립스: 더 어웨이크닝</strong></td>\r
                <td>2위</td>\r
                <td>9위</td>\r
                <td class="diff-down">7계단 (Google 우세)</td>\r
                <td>고액 린저씨/MMORPG 유저들의 갤럭시 및 PC 안드로이드 앱플레이어 선호</td>\r
              </tr>\r
            </tbody>\r
          </table></div>\r
        </div>\r
      </div>\r
    </section>\r
\r
    <!-- =========================================================================\r
         TAB 4: 장르 메타 & 퍼블리셔 지형도\r
         ========================================================================= -->\r
    <section class="tab-pane" id="tab-genre">\r
      <div class="content-card">\r
        <h4 class="card-title">2026년 모바일 게임 시장 5대 장르 메타 분석</h4>\r
\r
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 16px; margin-bottom: 30px;">\r
          <div style="border-top-style: ; border-top-width: ; border-right-style: ; border-right-width: ; border-bottom-style: ; border-bottom-width: ; border-left-style: ; border-left-width: ; border-image-source: ; border-image-slice: ; border-image-width: ; border-image-outset: ; border-image-repeat: ; border-radius: var(--radius-sm); padding: 18px;">\r
            <div style="margin-bottom: 6px;">장르 01 · 캐주얼의 새로운 패권</div>\r
            <h5 style="margin: 0px 0px 8px;">머지(Merge) &amp; 스토리 퍼즐</h5>\r
            <p style="margin: 0px;">\r
              가십하버, 씨사이드 익스케이프, 테이스티 트레블. 캔디크러쉬류 단순 매치3를 밀어내고 2개 합치기+내러티브 복원 루프로 3050 유저 락인.\r
            </p>\r
          </div>\r
\r
          <div style="border-top-style: ; border-top-width: ; border-right-style: ; border-right-width: ; border-bottom-style: ; border-bottom-width: ; border-left-style: ; border-left-width: ; border-image-source: ; border-image-slice: ; border-image-width: ; border-image-outset: ; border-image-repeat: ; border-radius: var(--radius-sm); padding: 18px;">\r
            <div style="margin-bottom: 6px;">장르 02 · 스낵형 RPG의 안착</div>\r
            <h5 style="margin: 0px 0px 8px;">방치형 키우기 (Idle RPG)</h5>\r
            <p style="margin: 0px;">\r
              메이플 키우기, 쿠키런 키우기, 후더덕 서바이벌. 하드코어 플레이 피로도를 대체하며 대형 게임사의 핵심 캐시카우로 부상.\r
            </p>\r
          </div>\r
\r
          <div style="border-top-style: ; border-top-width: ; border-right-style: ; border-right-width: ; border-bottom-style: ; border-bottom-width: ; border-left-style: ; border-left-width: ; border-image-source: ; border-image-slice: ; border-image-width: ; border-image-outset: ; border-image-repeat: ; border-radius: var(--radius-sm); padding: 18px;">\r
            <div style="margin-bottom: 6px;">장르 03 · 빠른 템포와 도파민</div>\r
            <h5 style="margin: 0px 0px 8px;">미니멀 협동 디펜스</h5>\r
            <p style="margin: 0px;">\r
              운빨존많겜, 협타디. 복잡한 튜토리얼 없이 2인 실시간 협동과 합성 확률(RNG)의 짜릿함으로 숏폼 세대 장악.\r
            </p>\r
          </div>\r
\r
          <div style="border-top-style: ; border-top-width: ; border-right-style: ; border-right-width: ; border-bottom-style: ; border-bottom-width: ; border-left-style: ; border-left-width: ; border-image-source: ; border-image-slice: ; border-image-width: ; border-image-outset: ; border-image-repeat: ; border-radius: var(--radius-sm); padding: 18px;">\r
            <div style="margin-bottom: 6px;">장르 04 · 버스트형 매출의 극치</div>\r
            <h5 style="margin: 0px 0px 8px;">서브컬처 오픈월드 / 수집형</h5>\r
            <p style="margin: 0px;">\r
              명조, 트릭컬, 붕괴 스타레일, 니케. 정기적인 픽업과 세계관 스토리 업데이트 시점에 단숨에 1위를 차지하는 팬덤 파워.\r
            </p>\r
          </div>\r
        </div>\r
\r
        <h4 class="card-title">최다 진입 퍼블리셔 지형도 (10/01 기준)</h4>\r
        <div class="table-container">\r
          <div class="table-scroll" tabindex="0" role="region" aria-label="표 가로 스크롤"><table>\r
            <thead>\r
              <tr>\r
                <th>퍼블리셔 명</th>\r
                <th>구글 TOP 46</th>\r
                <th>앱스토어 TOP 46</th>\r
                <th>주요 서비스 타이틀</th>\r
                <th>포트폴리오 전략 특징</th>\r
              </tr>\r
            </thead>\r
            <tbody>\r
              <tr>\r
                <td><strong>NEXON</strong></td>\r
                <td>4종</td>\r
                <td>4종</td>\r
                <td>메이플 키우기, FC 모바일, FC 온라인 M, 마비노기 모바일</td>\r
                <td>스포츠, 방치형, 클래식 MMORPG를 망라한  장르 다각화</td>\r
              </tr>\r
              <tr>\r
                <td><strong>Century Games</strong></td>\r
                <td>3종</td>\r
                <td>3종</td>\r
                <td>WOS: 화이트아웃 서바이벌, 킹샷, 테이스티 트레블</td>\r
                <td>글로벌 SLG와 머지 장르를 결합한 강력한 UA 침투력</td>\r
              </tr>\r
              <tr>\r
                <td><strong>Com2uS</strong></td>\r
                <td>2종</td>\r
                <td>2종</td>\r
                <td>제우스: 오만의 신, 컴투스프로야구V26</td>\r
                <td>대작 MMORPG(제우스 1위)와 시즌 스포츠(컴프야 3위)의 투톱 시너지</td>\r
              </tr>\r
              <tr>\r
                <td><strong>Microfun Limited</strong></td>\r
                <td>2종</td>\r
                <td>2종</td>\r
                <td>가십하버, 씨사이드 익스케이프</td>\r
                <td>합성&amp;스토리 머지 장르 하나만으로 양대마켓 복수 안착</td>\r
              </tr>\r
              <tr>\r
                <td><strong>NC Corporation</strong></td>\r
                <td>3종</td>\r
                <td>2종</td>\r
                <td>리니지M, 리니지W, AION2</td>\r
                <td>리니지M의 굳건한 캐시카우 수성 및 하위권 라인업 방어</td>\r
              </tr>\r
            </tbody>\r
          </table></div>\r
        </div>\r
      </div>\r
    </section>\r
\r
    <!-- =========================================================================\r
         SECTION: KEY TAKEAWAYS & FINAL CONCLUSION\r
         ========================================================================= -->\r
    <section class="content-card" id="takeaways">\r
      <h3 class="card-title">최종 결론 및 실무 시사점</h3>\r
      <div class="key-takeaway-box">\r
        <h4>184개 순위 데이터 크로스 분석 요약</h4>\r
        <ul>\r
          <li><strong>서브컬처 버스트 BM의 위력:</strong> 『명조』의 앱스토어 1위 급등(▲34)은 핵심 팬덤을 갖춘 서브컬처 타이틀이 대규모 픽업 시점에 차트를 단숨에 장악함을 보여줍니다.</li>\r
          <li><strong>스낵형 세션의 주류화:</strong> 『메이플 키우기』 같은 방치형과 『운빨존많겜』 같은 협동 디펜스가 양대 마켓 최상위에 안착하며, 짧은 조작 피로와 빠른 보상 루프가 대세임을 확인했습니다.</li>\r
          <li><strong>플랫폼별 분리 전략 필요:</strong> iOS(서브컬처·스포츠·캐주얼)와 Google Play(MMORPG 장기 집권)의 소비 패턴이 뚜렷하게 갈리므로, 타깃 마켓에 맞춘 과금 구조와 최적화 전략이 필요합니다.</li>\r
        </ul>\r
      </div>\r
    </section>\r
\r
    <!-- Footer Navigation -->`,o={slug:r,title:n,description:t,eyebrow:s,heading:d,subtitle:a,toc:e,pageCss:i,bodyHtml:l};export{l as bodyHtml,o as default,t as description,s as eyebrow,d as heading,i as pageCss,r as slug,a as subtitle,n as title,e as toc};
