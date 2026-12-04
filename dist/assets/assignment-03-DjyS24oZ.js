const r="assignment-03",n="03. 마비노기 모바일 이벤트 기획서 — 에린의 조각들 | 조준수 포트폴리오",t="조준수 포트폴리오 - 과제 03: 마비노기 모바일 이벤트 기획서 『에린의 조각들』",d="ASSIGNMENT 03 / EVENT SYSTEM PROPOSAL",s="03. [기획서] 마비노기 모바일 — 『에린의 조각들』",e="『트렌드 코리아 2026』 픽셀라이프 기반 · 선택형 에피소드 이벤트 기획안",o=[{id:"growth",label:"경험 평가와 배운 점"},{id:"overview",label:"개요와 담당 역할"},{id:"one-pager",label:"이벤트 기획서 원페이저"},{id:"sec-1",label:"트렌드 분석"},{id:"sec-2",label:"관련 현황 및 기존 공식 이벤트 분석"},{id:"sec-3",label:"게임 선정 및 선정 이유"},{id:"sec-4",label:"기획 배경 및 대상별 제공 경험"},{id:"sec-5",label:"이벤트 콘셉트"},{id:"sec-6",label:"이벤트 상세 기획"},{id:"sec-7",label:"운영 방안 및 예상 문제 대응"},{id:"sec-8",label:"기대 효과 및 성과 평가 지표"},{id:"sec-9",label:"참고 자료 및 출처"},{id:"takeaways",label:"회고와 결론"}],a="assignment-03.css",i=`<section class="learning-growth-card" id="growth">\r
        <span class="growth-header-label">BEFORE / AFTER</span>\r
        <h2 class="growth-title">경험 평가와 배운 점</h2>\r
\r
        <div class="before-after-grid">\r
          <!-- Before Box -->\r
          <div class="before-box">\r
            <span class="ba-label">수행 전 문제점 (BEFORE)</span>\r
            <ul class="ba-list">\r
              <li>단순 출석·반복 숙제 위주의 이벤트는 유저 피로도와 조기 이탈을 키웠습니다.</li>\r
              <li>소비 트렌드('픽셀라이프')를 실제 인게임 규칙으로 번역하는 연결 근거가 약했습니다.</li>\r
              <li>보상 중복 수령이나 네트워크 단절 같은 라이브 운영 예외 대응이 빠져 있었습니다.</li>\r
            </ul>\r
          </div>\r
\r
          <!-- After Box -->\r
          <div class="after-box">\r
            <span class="ba-label">개선 성과 (AFTER)</span>\r
            <ul class="ba-list">\r
              <li><strong>트렌드 기반 시스템 설계:</strong> 픽셀라이프 개념을 '5분 내외 선택형 에피소드 12종' 구조로 구체화했습니다.</li>\r
              <li><strong>8대 정량 KPI 수립:</strong> 첫 참여 전환율, 8종 완주율, 실제 소요 시간 등 검증 지표를 정의했습니다.</li>\r
              <li><strong>11개 예외 대응 정리:</strong> 중도 이탈 저장, 중복 지급 차단, 접속 오류 복구 기준을 명문화했습니다.</li>\r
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
          <span class="badge-tag">ASSIGNMENT 03</span>\r
          <span class="badge-tag">게임 이벤트 시스템 기획</span>\r
          <span class="badge-tag">상세 스펙북 완료</span>\r
          <span class="badge-tag">2026.09.17</span>\r
        </div>\r
\r
\r
\r
\r
        <p class="detail-lead-summary">\r
          <strong>탐색·이야기·놀이 12개 짧은 에피소드 중 원하는 활동을 직접 고르는</strong> 선택형 이벤트 기획서입니다.\r
          반복 숙제 부담을 덜고, 짧은 접속 시간 안에서도 하나의 이야기가 완결되는 경험을 목표로 설계했습니다.\r
        </p>\r
\r
        <div class="meta-spec-grid">\r
          <div class="meta-spec-item">\r
            <span>과목명 / 프로젝트</span>\r
            <strong>전공 포트폴리오 · 게임 이벤트 기획</strong>\r
          </div>\r
          <div class="meta-spec-item">\r
            <span>분석 대상 게임</span>\r
            <strong>마비노기 모바일 (넥슨 / 데브캣)</strong>\r
          </div>\r
          <div class="meta-spec-item">\r
            <span>핵심 트렌드 키워드</span>\r
            <strong>트렌드 코리아 2026 『픽셀라이프』</strong>\r
          </div>\r
          <div class="meta-spec-item">\r
            <span>기획 산출물</span>\r
            <strong>원페이저 &amp; 9개 챕터 상세 스펙북</strong>\r
          </div>\r
        </div>\r
      </section>\r
\r
      <!-- 02. CORE LEARNING OUTCOMES & GROWTH ASSESSMENT (Prioritized at Top) -->\r
\r
\r
    <!-- SECTION 0: ONE PAGER -->\r
    <section class="content-section" id="one-pager">\r
      <div class="section-num-label">PART 00</div>\r
      <h2>이벤트 기획서 원페이저 (One-Pager)</h2>\r
\r
      <!-- Event Banner Image -->\r
      <figure class="proposal-image-wrapper">\r
        <img src="./assets/erins-fragments/event-banner-v2-nao.png" alt="에린의 조각들 이벤트 메인 배너 — 공식 나오 외형을 참고한 비공식 3D 표현 시안" class="proposal-img" loading="lazy">\r
        <figcaption class="image-caption">▲ 에린의 조각들 이벤트 메인 배너 — 공식 나오 외형을 참고한 비공식 3D 표현 시안</figcaption>\r
      </figure>\r
\r
      <div class="callout callout-green">\r
        <strong>한 문장 기획</strong>\r
        <p>탐색·이야기·놀이로 나뉜 <strong>12개 짧은 에피소드 중 원하는 활동을 골라</strong>, 나만의 에린 기록을 모으는 선택형 이벤트.</p>\r
      </div>\r
\r
      <div class="content-card">\r
        <h3 style="margin-top:0;">기획 배경 및 핵심 차별점</h3>\r
        <p>\r
          <strong>핵심은 '반복 참여'가 아니라 '서로 다른 경험의 누적'입니다.</strong> 픽셀라이프 트렌드가 강조하는 작고 세분화된 선택권을 에피소드 구조로 옮겨, 짧은 플레이에도 하나의 결말이 앨범에 남도록 설계했습니다.\r
        </p>\r
\r
        <div class="table-container">\r
          <div class="table-scroll" tabindex="0" role="region" aria-label="표 가로 스크롤"><table>\r
            <thead>\r
              <tr>\r
                <th style="width: 25%;">핵심 항목</th>\r
                <th>계획안</th>\r
              </tr>\r
            </thead>\r
            <tbody>\r
              <tr>\r
                <td><strong>대상·목적</strong></td>\r
                <td>짧은 접속에서 세계관과 전투 외 활동을 경험하고 싶은 이용자에게 완결감·선택권 제공</td>\r
              </tr>\r
              <tr>\r
                <td><strong>참여 흐름</strong></td>\r
                <td>메뉴 → 이벤트 → 활동 선택 → 짧은 행동·선택 → 조각·결말 기록 → 앨범</td>\r
              </tr>\r
              <tr>\r
                <td><strong>콘텐츠 구성</strong></td>\r
                <td>탐색 4개 / 이야기 4개 / 놀이 4개 (총 12개). 각 에피소드 3~5분 소요 목표</td>\r
              </tr>\r
              <tr>\r
                <td><strong>일정</strong></td>\r
                <td>21일간 12개 전체 공개, 종료 후 7일간 보상 수령 (총 28일)</td>\r
              </tr>\r
              <tr>\r
                <td><strong>핵심 규칙</strong></td>\r
                <td>선행 활동·출석·일일 조각 제한 없음. 첫 완료 시에만 조각 1장 지급, 최대 12장</td>\r
              </tr>\r
              <tr>\r
                <td><strong>보상 체계</strong></td>\r
                <td>1개: 기본 표지 / 4개: 표지 꾸미기 / 8개: 기념 칭호 ‘조각을 모은 여행자’. 12개는 앨범 완성 표시</td>\r
              </tr>\r
              <tr>\r
                <td><strong>운영 방안</strong></td>\r
                <td>중간 단계 저장(체크포인트), 서버별 진행 공유, 반복·중복 지급 방지, 미수령 보상 자동 지급</td>\r
              </tr>\r
              <tr>\r
                <td><strong>평가 지표</strong></td>\r
                <td>첫 참여 전환·8종 달성·활동별 중단·활동 시간·체감 부담을 종합적으로 확인</td>\r
              </tr>\r
            </tbody>\r
          </table></div>\r
        </div>\r
\r
        <div class="callout callout-gold">\r
          <strong>핵심 차별 포인트</strong>\r
          <p>모든 활동을 끝내지 않아도(12종 중 8종 완료 시) 핵심 보상을 획득합니다. 하루 분량 제한이 없어 원하는 순서대로 부담 없이 참여할 수 있습니다.</p>\r
        </div>\r
      </div>\r
    </section>\r
\r
    <!-- SECTION 1: TREND ANALYSIS -->\r
    <section class="content-section" id="sec-1">\r
      <div class="section-num-label">PART 01</div>\r
      <h2>1. 트렌드 분석 (Trend Analysis)</h2>\r
      <div class="content-card">\r
        <h3>1.1 주요 키워드: 픽셀라이프 (Pixel Life)</h3>\r
        <p>\r
          『트렌드 코리아 2026』의 <strong>픽셀라이프</strong>를 주요 키워드로 선정했습니다. 하나의 거대한 단일 유행보다 세분화된 마이크로 트렌드가 나타나는 변화를 설명하며, 본 기획에서는 이를 <strong>‘이용자가 작고 다양한 경험을 자신의 관심에 따라 선택하는 소비 양상’</strong>으로 해석했습니다.\r
        </p>\r
\r
        <div class="table-container">\r
          <div class="table-scroll" tabindex="0" role="region" aria-label="표 가로 스크롤"><table>\r
            <thead>\r
              <tr>\r
                <th>적용 요소</th>\r
                <th>설계에 반영할 내용</th>\r
              </tr>\r
            </thead>\r
            <tbody>\r
              <tr>\r
                <td><strong>작은 경험 단위</strong></td>\r
                <td>에피소드 하나에서도 시작·행동·결말을 경험할 수 있는 마이크로 루프</td>\r
              </tr>\r
              <tr>\r
                <td><strong>다양한 관심</strong></td>\r
                <td>탐색·인물 이야기·가벼운 놀이 중 자신의 취향에 따라 선택</td>\r
              </tr>\r
              <tr>\r
                <td><strong>빠른 전환과 자율성</strong></td>\r
                <td>활동 순서와 참여 시점을 이용자가 자율적으로 결정 (선행 퀘스트 제거)</td>\r
              </tr>\r
            </tbody>\r
          </table></div>\r
        </div>\r
\r
        <h3>1.2 다른 후보 키워드와의 비교</h3>\r
        <div class="table-container">\r
          <div class="table-scroll" tabindex="0" role="region" aria-label="표 가로 스크롤"><table>\r
            <thead>\r
              <tr>\r
                <th>후보 키워드</th>\r
                <th>게임 적용 가능성</th>\r
                <th>이번 기획에서의 판단</th>\r
              </tr>\r
            </thead>\r
            <tbody>\r
              <tr>\r
                <td><strong>픽셀라이프</strong></td>\r
                <td>짧고 다양한 활동, 선택형 참여 구조</td>\r
                <td><strong>주요 근거로 선정</strong> (참여 구조의 핵심 논리)</td>\r
              </tr>\r
              <tr>\r
                <td><strong>필코노미</strong></td>\r
                <td>기분 전환과 캐릭터 애착을 주는 경험</td>\r
                <td>따뜻한 이야기의 표현 방향으로 보조 참고</td>\r
              </tr>\r
              <tr>\r
                <td><strong>근본이즘</strong></td>\r
                <td>원작 고유의 지역·활동을 재발견</td>\r
                <td>배경 설정(티르코네일) 및 비교 후보로 유지</td>\r
              </tr>\r
            </tbody>\r
          </table></div>\r
        </div>\r
      </div>\r
    </section>\r
\r
    <!-- SECTION 2: MARKET & EVENT ANALYSIS -->\r
    <section class="content-section" id="sec-2">\r
      <div class="section-num-label">PART 02</div>\r
      <h2>2. 관련 현황 및 기존 공식 이벤트 분석</h2>\r
      <div class="content-card">\r
        <h3>2.1 시장 흐름 및 강연 분석</h3>\r
        <div class="table-container">\r
          <div class="table-scroll" tabindex="0" role="region" aria-label="표 가로 스크롤"><table>\r
            <thead>\r
              <tr>\r
                <th>자료</th>\r
                <th>확인한 내용</th>\r
                <th>기획에 적용할 해석</th>\r
              </tr>\r
            </thead>\r
            <tbody>\r
              <tr>\r
                <td><strong>GDC 강연 보도 (2026)</strong></td>\r
                <td>숏폼과 경쟁하는 환경에서 짧고 밀도 있는 경험의 가능성 제시</td>\r
                <td>이벤트 한 활동 단위에도 완결감 제공</td>\r
              </tr>\r
              <tr>\r
                <td><strong>마비노기 모바일 NDC 강연</strong></td>\r
                <td>이야기를 실제 플레이로 전달하고 몰입과 템포를 조정하는 제작 사례</td>\r
                <td>텍스트를 읽는 데 그치지 않고 선택·행동으로 체감하도록 구성</td>\r
              </tr>\r
              <tr>\r
                <td><strong>네오위즈 실적발표 보도</strong></td>\r
                <td>팬덤 중심 운영과 경험 확장 전략</td>\r
                <td>단순 수치 보상 외에 기억할 만한 아카이브 경험 제공</td>\r
              </tr>\r
              <tr>\r
                <td><strong>대만 시장 리포트</strong></td>\r
                <td>클래식 IP 및 원작 감성을 다루는 사례</td>\r
                <td>익숙한 세계(에린)를 새로운 작은 경험들로 재발견</td>\r
              </tr>\r
            </tbody>\r
          </table></div>\r
        </div>\r
\r
        <h3>2.2 공식 이벤트와의 비교 대조표</h3>\r
        <div class="table-container">\r
          <div class="table-scroll" tabindex="0" role="region" aria-label="표 가로 스크롤"><table>\r
            <thead>\r
              <tr>\r
                <th>항목</th>\r
                <th>추석맞이 매일매일 출석</th>\r
                <th>다함께 팽이치기</th>\r
                <th>본 제안: 에린의 조각들</th>\r
              </tr>\r
            </thead>\r
            <tbody>\r
              <tr>\r
                <td><strong>주요 참여</strong></td>\r
                <td>접속에 따른 일일 출석</td>\r
                <td>특정 사이드 게임 반복 플레이</td>\r
                <td><strong>서로 다른 12개 에피소드 선택·완료</strong></td>\r
              </tr>\r
              <tr>\r
                <td><strong>누적 기준</strong></td>\r
                <td>출석 일수 (1~14일)</td>\r
                <td>해당 활동의 누적 플레이 횟수</td>\r
                <td><strong>처음 완료한 에피소드 종류 수</strong></td>\r
              </tr>\r
              <tr>\r
                <td><strong>보상 구조</strong></td>\r
                <td>일차별 소모품 선물</td>\r
                <td>1·2·3회 횟수 미션 선물</td>\r
                <td><strong>1·4·8종 완료 시 기록·꾸미기 보상</strong></td>\r
              </tr>\r
              <tr>\r
                <td><strong>재진입성</strong></td>\r
                <td>다음 날 오전 6시 초기화</td>\r
                <td>활동 횟수 단순 추가</td>\r
                <td><strong>원하는 미완료 에피소드/이어하기 선택</strong></td>\r
              </tr>\r
            </tbody>\r
          </table></div>\r
        </div>\r
      </div>\r
    </section>\r
\r
    <!-- SECTION 3: GAME SELECTION -->\r
    <section class="content-section" id="sec-3">\r
      <div class="section-num-label">PART 03</div>\r
      <h2>3. 게임 선정 및 선정 이유</h2>\r
      <div class="content-card">\r
        <h3>3.1 선정 게임: 마비노기 모바일 (넥슨 / 데브캣)</h3>\r
        <ul>\r
          <li><strong>플레이 경험과 트렌드의 연계</strong>: 퀘스트 기반 이야기 전달 구조가 뛰어나 짧은 에피소드와 픽셀라이프 트렌드를 가장 자연스럽게 녹여낼 수 있음.</li>\r
          <li><strong>익숙한 진입 동선</strong>: 메뉴 내 이벤트 탭 및 사이드 게임 진입 UI가 검증되어 있어 신규 이벤트 진입 장벽이 낮음.</li>\r
          <li><strong>풍부한 일상 세계관</strong>: 티르코네일·던바튼 등 원작 특유의 따뜻한 일상 요소(캠프파이어, 마을 NPC, 소포, 악기 연주)를 이벤트로 확장하기에 최적.</li>\r
        </ul>\r
\r
        <h3>3.2 기존 요소와 신규 제안 요소 비교</h3>\r
        <div class="table-container">\r
          <div class="table-scroll" tabindex="0" role="region" aria-label="표 가로 스크롤"><table>\r
            <thead>\r
              <tr>\r
                <th>구분</th>\r
                <th>내용</th>\r
              </tr>\r
            </thead>\r
            <tbody>\r
              <tr>\r
                <td><strong>자료로 확인한 기존 요소</strong></td>\r
                <td>퀘스트 기반 대화 전달, 이벤트 탭 진입 체계, 사이드 미니게임, 에린 지역 인프라</td>\r
              </tr>\r
              <tr>\r
                <td><strong>신규 제안 요소</strong></td>\r
                <td>12개 선택형 에피소드, 활동 선택판, 에피소드 체크포인트, 조각 수집 앨범, 비전투 기념 꾸미기 보상</td>\r
              </tr>\r
            </tbody>\r
          </table></div>\r
        </div>\r
      </div>\r
    </section>\r
\r
    <!-- SECTION 4: BACKGROUND & PURPOSE -->\r
    <section class="content-section" id="sec-4">\r
      <div class="section-num-label">PART 04</div>\r
      <h2>4. 기획 배경 및 대상별 제공 경험</h2>\r
      <div class="content-card">\r
        <div class="table-container">\r
          <div class="table-scroll" tabindex="0" role="region" aria-label="표 가로 스크롤"><table>\r
            <thead>\r
              <tr>\r
                <th>대상 이용자</th>\r
                <th>제공하려는 경험</th>\r
              </tr>\r
            </thead>\r
            <tbody>\r
              <tr>\r
                <td><strong>짧은 접속 중 한 활동을 즐기고 싶은 이용자</strong></td>\r
                <td>에피소드 하나만 완료(3~5분)해도 기록과 결말을 획득하는 완결감</td>\r
              </tr>\r
              <tr>\r
                <td><strong>세계관·인물의 이야기를 즐기는 이용자</strong></td>\r
                <td>단순 텍스트 나열이 아닌 직접적인 행동과 선택으로 일상을 경험</td>\r
              </tr>\r
              <tr>\r
                <td><strong>전투 외의 활동을 살펴보고 싶은 이용자</strong></td>\r
                <td>스펙 부담 없이 탐색·대화·놀이 중 취향에 맞는 활동 선택</td>\r
              </tr>\r
            </tbody>\r
          </table></div>\r
        </div>\r
      </div>\r
    </section>\r
\r
    <!-- SECTION 5: CONCEPT -->\r
    <section class="content-section" id="sec-5">\r
      <div class="section-num-label">PART 05</div>\r
      <h2>5. 이벤트 콘셉트</h2>\r
      <div class="content-card">\r
        <div class="callout">\r
          <strong>이벤트명: 에린의 조각들</strong>\r
          <p>슬로건: <em>"오늘은 어떤 이야기를 고를까요?"</em></p>\r
        </div>\r
\r
        <p>\r
          에린의 소소한 일상을 12장의 에피소드로 나눕니다. 이용자는 탐색·인물 이야기·놀이 중 원하는 에피소드를 골라 짧은 사건을 해결하고, 기념 조각 한 장을 앨범에 남깁니다.\r
        </p>\r
\r
        <div class="table-container">\r
          <div class="table-scroll" tabindex="0" role="region" aria-label="표 가로 스크롤"><table>\r
            <thead>\r
              <tr>\r
                <th>트렌드 해석</th>\r
                <th>대응 규칙</th>\r
                <th>기획 의도</th>\r
              </tr>\r
            </thead>\r
            <tbody>\r
              <tr>\r
                <td>작고 다양한 경험</td>\r
                <td>3개 유형, 총 12개 에피소드 제공</td>\r
                <td>취향에 맞는 활동을 직접 선택</td>\r
              </tr>\r
              <tr>\r
                <td>활동 사이의 빠른 전환</td>\r
                <td>선행 에피소드 제한 없이 전체 개방</td>\r
                <td>정해진 순서에 묶이지 않는 자유도</td>\r
              </tr>\r
              <tr>\r
                <td>개인화된 경험</td>\r
                <td>선택에 따라 짧은 결말 기록 변화</td>\r
                <td>나만의 플레이 경험으로 기억</td>\r
              </tr>\r
              <tr>\r
                <td>작은 단위의 만족</td>\r
                <td>매 에피소드 완료 시 즉시 조각 지급</td>\r
                <td>전체 완주 전에도 즉각적인 성취감 확인</td>\r
              </tr>\r
            </tbody>\r
          </table></div>\r
        </div>\r
      </div>\r
    </section>\r
\r
    <!-- SECTION 6: DETAILED SPEC -->\r
    <section class="content-section" id="sec-6">\r
      <div class="section-num-label">PART 06</div>\r
      <h2>6. 이벤트 상세 기획 (Detailed Specification)</h2>\r
\r
      <!-- 6.1 Operation Specs -->\r
      <div class="content-card">\r
        <h3>6.1 핵심 운영 규칙 및 수치 (기획 제안값)</h3>\r
        <div class="table-container">\r
          <div class="table-scroll" tabindex="0" role="region" aria-label="표 가로 스크롤"><table>\r
            <thead>\r
              <tr>\r
                <th>항목</th>\r
                <th>기획 제안값</th>\r
              </tr>\r
            </thead>\r
            <tbody>\r
              <tr>\r
                <td><strong>플레이 기간</strong></td>\r
                <td>시작일 오전 6시부터 21일간 진행</td>\r
              </tr>\r
              <tr>\r
                <td><strong>보상 정리 기간</strong></td>\r
                <td>플레이 종료 후 7일간 앨범 조회 및 달성 보상 수령 가능</td>\r
              </tr>\r
              <tr>\r
                <td><strong>참여 조건</strong></td>\r
                <td>기본 조작 튜토리얼을 마친 캐릭터 (전투력/레벨 무관)</td>\r
              </tr>\r
              <tr>\r
                <td><strong>진행·보상 단위</strong></td>\r
                <td>계정의 서버별 1회 진행도 (같은 서버 내 캐릭터 간 진행도 공유)</td>\r
              </tr>\r
              <tr>\r
                <td><strong>공개 방식</strong></td>\r
                <td>시작일부터 12개 에피소드 전체 동시 공개 (순서 무관)</td>\r
              </tr>\r
              <tr>\r
                <td><strong>일일 제한</strong></td>\r
                <td>일일 획득 제한 없음, 출석 강제 조건 없음</td>\r
              </tr>\r
              <tr>\r
                <td><strong>소요 시간</strong></td>\r
                <td>에피소드당 3~5분 소요 목표 (전체 완료 시 36~60분)</td>\r
              </tr>\r
              <tr>\r
                <td><strong>핵심 보상 기준</strong></td>\r
                <td><strong>서로 다른 8개 에피소드 완료</strong> (12개 전수 수집 불필요)</td>\r
              </tr>\r
            </tbody>\r
          </table></div>\r
        </div>\r
\r
        <!-- 6.2 Episode List -->\r
        <h3>6.2 12개 에피소드 상세 목록</h3>\r
        <p>모든 에피소드는 전투력·확률 드롭·재화 지출·타인 매칭 없이 1인으로 진행할 수 있습니다.</p>\r
\r
        <div class="table-container">\r
          <div class="table-scroll" tabindex="0" role="region" aria-label="표 가로 스크롤"><table>\r
            <thead>\r
              <tr>\r
                <th style="width: 10%;">ID</th>\r
                <th style="width: 12%;">유형</th>\r
                <th style="width: 28%;">제목</th>\r
                <th>플레이 방식 및 완료 조건</th>\r
              </tr>\r
            </thead>\r
            <tbody>\r
              <tr>\r
                <td><code>A1</code></td>\r
                <td><strong>탐색</strong></td>\r
                <td>길 잃은 안내판</td>\r
                <td>세 표식을 확인하고 목적지 안내판의 방향을 바로잡음</td>\r
              </tr>\r
              <tr>\r
                <td><code>A2</code></td>\r
                <td><strong>탐색</strong></td>\r
                <td>바람에 날린 쪽지</td>\r
                <td>순서와 무관하게 쪽지 세 장을 발견해 게시판에 부착</td>\r
              </tr>\r
              <tr>\r
                <td><code>A3</code></td>\r
                <td><strong>탐색</strong></td>\r
                <td>마을의 작은 소리</td>\r
                <td>세 관찰 지점을 확인하고 마음에 드는 소리의 장소를 기록</td>\r
              </tr>\r
              <tr>\r
                <td><code>A4</code></td>\r
                <td><strong>탐색</strong></td>\r
                <td>돌아가는 두 갈래 길</td>\r
                <td>두 경로 중 하나로 이동하며 표식을 확인하고 도착</td>\r
              </tr>\r
              <tr>\r
                <td><code>B1</code></td>\r
                <td><strong>이야기</strong></td>\r
                <td>전하지 못한 인사</td>\r
                <td>대화 2회와 선택지 1회로 따뜻한 인사 전달</td>\r
              </tr>\r
              <tr>\r
                <td><code>B2</code></td>\r
                <td><strong>이야기</strong></td>\r
                <td>오늘의 작은 부탁</td>\r
                <td>부탁 2가지 중 하나를 선택해 전용 소품 전달</td>\r
              </tr>\r
              <tr>\r
                <td><code>B3</code></td>\r
                <td><strong>이야기</strong></td>\r
                <td>비어 있는 한 자리</td>\r
                <td>마을 인물의 이야기를 듣고 어울리는 메모 선택</td>\r
              </tr>\r
              <tr>\r
                <td><code>B4</code></td>\r
                <td><strong>이야기</strong></td>\r
                <td>내일의 약속</td>\r
                <td>대화의 답을 고르고 다음 만남의 약속 기록</td>\r
              </tr>\r
              <tr>\r
                <td><code>C1</code></td>\r
                <td><strong>놀이</strong></td>\r
                <td>뒤섞인 조각 맞추기</td>\r
                <td>세 그림 조각을 제자리에 배치 (퍼즐)</td>\r
              </tr>\r
              <tr>\r
                <td><code>C2</code></td>\r
                <td><strong>놀이</strong></td>\r
                <td>색깔을 기억해요</td>\r
                <td>색깔 순서 맞추기 (오답 시 힌트와 함께 재시도)</td>\r
              </tr>\r
              <tr>\r
                <td><code>C3</code></td>\r
                <td><strong>놀이</strong></td>\r
                <td>작은 소포 정리</td>\r
                <td>소포 세 개를 표시에 따라 올바른 상자에 분류</td>\r
              </tr>\r
              <tr>\r
                <td><code>C4</code></td>\r
                <td><strong>놀이</strong></td>\r
                <td>마을의 리듬</td>\r
                <td>시간 제한 없이 표시되는 세 가지 입력을 완료 (QTE 없음)</td>\r
              </tr>\r
            </tbody>\r
          </table></div>\r
        </div>\r
\r
        <!-- 6.3 Flow -->\r
        <h3>6.3 공통 진행 흐름 5단계</h3>\r
        <div class="flow-steps">\r
          <div class="step-card">\r
            <div class="step-num">STEP 01</div>\r
            <strong>선택판 확인</strong>\r
            <p>유형 필터, 예상 길이, 조각 획득 여부를 확인하고 에피소드 선택</p>\r
          </div>\r
          <div class="step-card">\r
            <div class="step-num">STEP 02</div>\r
            <strong>상황 안내</strong>\r
            <p>짧은 인트로 연출과 행동 목표 인지</p>\r
          </div>\r
          <div class="step-card">\r
            <div class="step-num">STEP 03</div>\r
            <strong>행동과 선택</strong>\r
            <p>2~3회의 조작이나 대화 선택으로 사건 해결 (체크포인트 자동 저장)</p>\r
          </div>\r
          <div class="step-card">\r
            <div class="step-num">STEP 04</div>\r
            <strong>결말 &amp; 조각 획득</strong>\r
            <p>사건 결말 확인 후 기념 조각 1장이 앨범에 자동 기록</p>\r
          </div>\r
          <div class="step-card">\r
            <div class="step-num">STEP 05</div>\r
            <strong>앨범 조회 / 복귀</strong>\r
            <p>앨범을 보거나 선택판으로 복귀 (다음 활동 강제 시작 없음)</p>\r
          </div>\r
        </div>\r
\r
        <!-- 6.5 Rewards -->\r
        <h3>6.4 달성 조건 및 보상 명세</h3>\r
        <p>게임 내 경제 인플레이션을 유발하는 골드·강화 재료·확률형 상자 대신, 순수 비전투/외형 기념 보상으로 구성했습니다.</p>\r
\r
        <div class="table-container">\r
          <div class="table-scroll" tabindex="0" role="region" aria-label="표 가로 스크롤"><table>\r
            <thead>\r
              <tr>\r
                <th>달성 조건</th>\r
                <th>신규 제안 보상</th>\r
                <th>지급 방식</th>\r
              </tr>\r
            </thead>\r
            <tbody>\r
              <tr>\r
                <td><strong>각 에피소드 첫 완료</strong></td>\r
                <td>해당 기념 조각 및 결말 기록 1개</td>\r
                <td>완료 시 앨범에 즉시 자동 반영</td>\r
              </tr>\r
              <tr>\r
                <td><strong>1종 완료</strong></td>\r
                <td>기본 조각 앨범 표지</td>\r
                <td>자동 적용</td>\r
              </tr>\r
              <tr>\r
                <td><strong>4종 완료</strong></td>\r
                <td>앨범 표지 꾸미기 1종</td>\r
                <td>이벤트 탭에서 1회 수령 (서버 공유)</td>\r
              </tr>\r
              <tr>\r
                <td><strong>8종 완료 (핵심 목표)</strong></td>\r
                <td><strong>기념 칭호 ‘조각을 모은 여행자’</strong></td>\r
                <td>이벤트 탭 수령 (선택 캐릭터 귀속)</td>\r
              </tr>\r
              <tr>\r
                <td><strong>12종 완료</strong></td>\r
                <td>앨범 전체 수집 완료 엠블럼</td>\r
                <td>자동 표시 (스펙/아이템 추가 없음)</td>\r
              </tr>\r
            </tbody>\r
          </table></div>\r
        </div>\r
\r
        <!-- Activity Selection & Fragment Album UI Image -->\r
        <figure class="proposal-image-wrapper">\r
          <img src="./assets/erins-fragments/event-selection-album-v1.png" alt="활동 선택판과 조각 앨범 — 비공식 UI 기획 시안" class="proposal-img" loading="lazy">\r
          <figcaption class="image-caption">▲ 활동 선택판과 조각 앨범 — 비공식 UI 기획 시안 (좌측: 12개 활동 선택판 / 우측: 조각 수집 앨범)</figcaption>\r
        </figure>\r
      </div>\r
    </section>\r
\r
    <!-- SECTION 7: OPERATIONS & RISK MANAGEMENT -->\r
    <section class="content-section" id="sec-7">\r
      <div class="section-num-label">PART 07</div>\r
      <h2>7. 운영 방안 및 예상 문제 대응 (Edge Cases &amp; Ops)</h2>\r
      <div class="content-card">\r
        <h3>7.1 11가지 예상 문제 및 대응 매트릭스</h3>\r
        <div class="table-container">\r
          <div class="table-scroll" tabindex="0" role="region" aria-label="표 가로 스크롤"><table>\r
            <thead>\r
              <tr>\r
                <th style="width: 35%;">발생 가능한 상황</th>\r
                <th>대응 규칙 및 시스템 설계</th>\r
              </tr>\r
            </thead>\r
            <tbody>\r
              <tr>\r
                <td><strong>일일 숙제로 받아들임</strong></td>\r
                <td>출석·일일 조각 제한 없이 전체 공개, 8종만으로 핵심 보상 달성</td>\r
              </tr>\r
              <tr>\r
                <td><strong>선택지가 많아 진입이 망설여짐</strong></td>\r
                <td>유형별 태그·예상 길이 명시, 미완료 1종을 기본 추천하되 자유 변경 허용</td>\r
              </tr>\r
              <tr>\r
                <td><strong>신규 유저의 지역·장비 진입 장벽</strong></td>\r
                <td>튜토리얼 완료 후 공용 이벤트 진입로 개방, 전투력 판정 완전 배제</td>\r
              </tr>\r
              <tr>\r
                <td><strong>진행 중 강제 종료 / 캐릭터 전환</strong></td>\r
                <td>서버별 행동 단계(체크포인트) 자동 저장, 획득 조각은 서버 단위 공유</td>\r
              </tr>\r
              <tr>\r
                <td><strong>다른 기기 동시 접속</strong></td>\r
                <td>서버별 진행 세션 1개만 허용, 중복 진입 시 이어하기 팝업 노출</td>\r
              </tr>\r
              <tr>\r
                <td><strong>보상 중복 수령 시도</strong></td>\r
                <td>에피소드별 첫 완료만 조각 인정, 달성 보상은 계정/서버별 1회 제한</td>\r
              </tr>\r
              <tr>\r
                <td><strong>통신 끊김 직전 완료 처리</strong></td>\r
                <td>서버에 기록된 트랜잭션 기준으로 복구, 재접속 시 누락 보상 재조회 지급</td>\r
              </tr>\r
              <tr>\r
                <td><strong>칭호 수령 캐릭터 오선택</strong></td>\r
                <td>수령 팝업에서 최종 귀속 캐릭터 재확인 창 제공, 기본 캐릭터 규칙 명시</td>\r
              </tr>\r
              <tr>\r
                <td><strong>이벤트 종료 직전 진행 중</strong></td>\r
                <td>종료 10분 전 카운트다운 경고, 종료 시점 미완료는 지급하지 않음</td>\r
              </tr>\r
              <tr>\r
                <td><strong>특정 에피소드 버그로 8종 미달</strong></td>\r
                <td>정상 활동 수 확인 후 기한 연장 또는 대체 완료 경로 긴급 공지</td>\r
              </tr>\r
              <tr>\r
                <td><strong>기록을 위해 모든 결말 무한 반복</strong></td>\r
                <td>추가 재화 보상 미지급, 이미 확인한 결말 플래그 표시</td>\r
              </tr>\r
            </tbody>\r
          </table></div>\r
        </div>\r
      </div>\r
    </section>\r
\r
    <!-- SECTION 8: EVALUATION METRICS -->\r
    <section class="content-section" id="sec-8">\r
      <div class="section-num-label">PART 08</div>\r
      <h2>8. 기대 효과 및 성과 평가 지표</h2>\r
      <div class="content-card">\r
        <h3>8.1 핵심 8대 평가 지표 정의</h3>\r
        <div class="table-container">\r
          <div class="table-scroll" tabindex="0" role="region" aria-label="표 가로 스크롤"><table>\r
            <thead>\r
              <tr>\r
                <th>지표명</th>\r
                <th>계산 및 관찰 방법</th>\r
                <th>판단 목적</th>\r
              </tr>\r
            </thead>\r
            <tbody>\r
              <tr>\r
                <td><strong>첫 참여 전환율</strong></td>\r
                <td>1종 이상 완료 단위 ÷ 선택판을 오픈한 자격 단위</td>\r
                <td>선택판이 실제 첫 플레이로 자연스럽게 연결되는가</td>\r
              </tr>\r
              <tr>\r
                <td><strong>핵심 보상 달성률</strong></td>\r
                <td>8종 이상 완료 단위 ÷ 1종 이상 완료 단위</td>\r
                <td>목표한 핵심 경험(8종)에 얼마나 안착하는가</td>\r
              </tr>\r
              <tr>\r
                <td><strong>유형 다양성 비율</strong></td>\r
                <td>2개 이상 유형 완료 단위 ÷ 1종 이상 완료 단위</td>\r
                <td>탐색/이야기/놀이 간 교차 관심이 형성되는가</td>\r
              </tr>\r
              <tr>\r
                <td><strong>활동별 완료율</strong></td>\r
                <td>특정 활동 완료 수 ÷ 해당 활동 첫 시작 수</td>\r
                <td>특정 에피소드에서 비정상적인 이탈이 발생하는가</td>\r
              </tr>\r
              <tr>\r
                <td><strong>실제 활동 시간</strong></td>\r
                <td>시작부터 완료까지 소요 시간 중앙값 (오프라인 제외)</td>\r
                <td>3~5분 기획 목표가 이용자에게 적절했는가</td>\r
              </tr>\r
              <tr>\r
                <td><strong>기간 내 재참여율</strong></td>\r
                <td>첫 완료 후 타 날짜에 추가 완료가 있는 단위 비율</td>\r
                <td>일일 강제 없이도 자율적으로 재방문하는가</td>\r
              </tr>\r
              <tr>\r
                <td><strong>보상 미수령률</strong></td>\r
                <td>정리 기간 종료 직전 미수령 수 ÷ 달성 수</td>\r
                <td>보상 수령 안내 동선이 직관적이었는가</td>\r
              </tr>\r
              <tr>\r
                <td><strong>체감 부담 및 기억 (정성)</strong></td>\r
                <td>자율 인게임 설문조사</td>\r
                <td>숙제 느낌 여부, 자율성 만족도, 인상 깊었던 이야기</td>\r
              </tr>\r
            </tbody>\r
          </table></div>\r
        </div>\r
      </div>\r
    </section>\r
\r
    <!-- SECTION 9: REFERENCES -->\r
    <section class="content-section" id="sec-9">\r
      <div class="section-num-label">PART 09</div>\r
      <h2>9. 참고 자료 및 출처 (References)</h2>\r
      <div class="content-card">\r
        <div class="table-container">\r
          <div class="table-scroll" tabindex="0" role="region" aria-label="표 가로 스크롤"><table>\r
            <thead>\r
              <tr>\r
                <th style="width: 10%;">ID</th>\r
                <th style="width: 45%;">출처 및 자료명</th>\r
                <th>기획서 반영 범위</th>\r
              </tr>\r
            </thead>\r
            <tbody>\r
              <tr>\r
                <td><code>S1</code></td>\r
                <td><a href="https://m.yes24.com/goods/detail/153064968" target="_blank" rel="noopener noreferrer">『트렌드 코리아 2026』 도서 소개 및 공개 발췌</a></td>\r
                <td>키워드 ‘픽셀라이프’ 정의 및 의미 도출 (p.268 발췌)</td>\r
              </tr>\r
              <tr>\r
                <td><code>S2</code></td>\r
                <td><a href="https://www.inven.co.kr/webzine/news/?news=314255" target="_blank" rel="noopener noreferrer">인벤 GDC26: 숏폼 맞선 게임, 단기 플레이로 재편</a></td>\r
                <td>단기 밀도 높은 플레이 경험의 시장 가능성</td>\r
              </tr>\r
              <tr>\r
                <td><code>S3</code></td>\r
                <td><a href="https://www.inven.co.kr/webzine/news/?news=317541" target="_blank" rel="noopener noreferrer">인벤 NDC26: 경험하는 이야기를 위한 마비노기 모바일의 고민</a></td>\r
                <td>퀘스트 제작 사례, 이야기와 플레이 템포 조율</td>\r
              </tr>\r
              <tr>\r
                <td><code>S4</code></td>\r
                <td><a href="https://www.inven.co.kr/webzine/news/?news=316289" target="_blank" rel="noopener noreferrer">인벤 네오위즈 실적발표 보도</a></td>\r
                <td>팬덤 중심 운영 및 경험 확장 전략</td>\r
              </tr>\r
              <tr>\r
                <td><code>S5</code></td>\r
                <td><a href="https://www.inven.co.kr/webzine/news/?news=319842" target="_blank" rel="noopener noreferrer">인벤 대만 7월 게임 시장 리포트</a></td>\r
                <td>클래식 IP의 원작 감성 활용 사례</td>\r
              </tr>\r
              <tr>\r
                <td><code>S6</code></td>\r
                <td><a href="https://mabinogimobile.nexon.com/News/Events/3545044" target="_blank" rel="noopener noreferrer">마비노기 모바일 추석맞이 출석 이벤트 공지</a></td>\r
                <td>공식 출석 일수 및 보상 초기화 규칙 대조</td>\r
              </tr>\r
              <tr>\r
                <td><code>S7</code></td>\r
                <td><a href="https://mabinogimobile.nexon.com/News/Events/3545040" target="_blank" rel="noopener noreferrer">마비노기 모바일 다함께 팽이치기 이벤트 공지</a></td>\r
                <td>사이드 미니게임 진입 및 누적 횟수 미션 대조</td>\r
              </tr>\r
              <tr>\r
                <td><code>S8</code></td>\r
                <td><a href="https://mabinogimobile.nexon.com/Info/World" target="_blank" rel="noopener noreferrer">마비노기 모바일 공식 세계관 에린의 지역 소개</a></td>\r
                <td>티르코네일·던바튼 등 배경 설정 활용</td>\r
              </tr>\r
            </tbody>\r
          </table></div>\r
        </div>\r
      </div>\r
    </section>\r
\r
    <!-- 07. 최종 분석 결과 & 결론 (Peer Feedback Requirement) -->\r
    <section class="key-takeaway-box" id="takeaways">\r
      <h3>최종 결론</h3>\r
      <p>\r
        <strong>『에린의 조각들』은 숙제 피로도를 줄이고 유저의 시간 선택권을 존중한 이벤트 기획안입니다.</strong><br>\r
        『트렌드 코리아 2026』의 픽셀라이프 키워드를 12개 선택형 에피소드로 구체화했고, 8대 KPI와 11개 운영 예외 대응 규칙까지 한 세트로 정리했습니다.\r
      </p>\r
    </section>\r
\r
    <!-- Footer Navigation Bar -->`,l={slug:r,title:n,description:t,eyebrow:d,heading:s,subtitle:e,toc:o,pageCss:a,bodyHtml:i};export{i as bodyHtml,l as default,t as description,d as eyebrow,s as heading,a as pageCss,r as slug,e as subtitle,n as title,o as toc};
