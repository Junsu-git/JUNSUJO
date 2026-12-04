const t="assignment-02",n="게임 플레이와 모바일 마켓 순위 추이 분석 | 조준수 포트폴리오",r="관측 시점의 플랫폼별 순위 자료와 모바일 마켓 분석",s="PROJECT / WORK RECORD",d="게임 플레이와 모바일 마켓 순위 추이 분석",a="관측 시점의 플랫폼별 순위 자료와 모바일 마켓 분석",e=[{id:"growth",label:"수집 시점과 기록"},{id:"overview",label:"분석 범위"},{id:"chapter-4",label:"순위 데이터베이스"},{id:"chapter-5",label:"마켓 트렌드 분석"},{id:"takeaways",label:"기록을 읽는 기준"}],l="assignment-02.css",i=`<section class="learning-growth-card editorial-body" id="growth"><h2>수집 시점과 분석 기준</h2><p>수집 시점이 명시된 모바일인덱스 매출 순위 데이터를 비교합니다. <strong>매출 순위는 상대 지표이므로, 실제 매출액이나 이용자 수 규모와는 별개로 해석합니다.</strong></p></section><section class="content-section editorial-body" id="overview"><h2>분석 범위 및 연계 기록</h2><p>플랫폼별 실시간 순위표와 장르 트렌드 요약을 수록했습니다. 모든 순위 수치는 표기된 관측 시점 기준입니다.</p><p><a href="#/assignments/assignment-02a">TOP50 1~50일차 최종 분석 기록</a> · <a href="#/assignments/assignment-09">도깨비의세계·카제나 실플레이 분석 일지</a> · <a href="#/game-experience">개인 게임 플레이 이력</a></p></section><section class="content-section" id="chapter-4">\r
        <div class="section-num-label">TAB 01 · PART B</div>\r
        <h2>모바일인덱스 실시간 순위 데이터베이스 (2026-09-03 기준)</h2>\r
        <p>\r
          출처: mobileindex.com 실시간 매출 순위 스크린샷 데이터 정리. 플레이 완료한 게임은 하이라이트로 구분되어 있습니다.\r
        </p>\r
\r
        <div class="table-container">\r
          <div class="table-scroll" tabindex="0" role="region" aria-label="표 가로 스크롤"><table>\r
            <thead>\r
              <tr>\r
                <th style="width: 8%; text-align: center;">순위</th>\r
                <th style="width: 28%;">앱 (게임명)</th>\r
                <th style="width: 14%;">마켓 구분</th>\r
                <th style="width: 20%;">퍼블리셔 / 개발사</th>\r
                <th style="width: 14%;">플레이 여부</th>\r
                <th style="width: 16%;">플레이타임 / 비고</th>\r
              </tr>\r
            </thead>\r
            <tbody>\r
              <tr class="highlight-row">\r
                <td style="text-align: center;"><span class="rank-num">1</span></td>\r
                <td><strong>제우스: 오만의 신</strong></td>\r
                <td>Google Play 1위</td>\r
                <td>Com2uS Corp.</td>\r
                <td><span class="played-badge">✓ 플레이 완료</span></td>\r
                <td><strong>40분 (Lv.7)</strong></td>\r
              </tr>\r
              <tr class="highlight-row">\r
                <td style="text-align: center;"><span class="rank-num">2</span></td>\r
                <td><strong>리니지M</strong></td>\r
                <td>App Store 1위</td>\r
                <td>NC Corp.</td>\r
                <td><span class="played-badge">✓ 플레이 완료</span></td>\r
                <td><strong>2시간 (Lv.31)</strong></td>\r
              </tr>\r
              <tr>\r
                <td style="text-align: center;"><span class="rank-num">3</span></td>\r
                <td>SOL: enchant</td>\r
                <td>Google Play 3위</td>\r
                <td>Netmarble Corporation</td>\r
                <td><span class="status-badge is-pending">미플레이</span></td>\r
                <td>순위 모니터링</td>\r
              </tr>\r
              <tr>\r
                <td style="text-align: center;"><span class="rank-num">4</span></td>\r
                <td>WOS: 화이트아웃 서바이벌</td>\r
                <td>양대 마켓 상위권</td>\r
                <td>Century Games Pte. Ltd.</td>\r
                <td><span class="status-badge is-pending">미플레이</span></td>\r
                <td>전략 서바이벌</td>\r
              </tr>\r
              <tr>\r
                <td style="text-align: center;"><span class="rank-num">5</span></td>\r
                <td>킹샷:Kingshot</td>\r
                <td>양대 마켓 상위권</td>\r
                <td>Century Games Pte. Ltd.</td>\r
                <td><span class="status-badge is-pending">미플레이</span></td>\r
                <td>캐주얼 슈팅</td>\r
              </tr>\r
              <tr>\r
                <td style="text-align: center;"><span class="rank-num">6</span></td>\r
                <td>오딘: 발할라 라이징</td>\r
                <td>Google Play 6위</td>\r
                <td>Kakao Games Corp.</td>\r
                <td><span class="status-badge is-pending">미플레이</span></td>\r
                <td>오픈월드 MMORPG</td>\r
              </tr>\r
              <tr>\r
                <td style="text-align: center;"><span class="rank-num">7</span></td>\r
                <td>메이플 키우기</td>\r
                <td>App Store 4위</td>\r
                <td>NEXON Company</td>\r
                <td><span class="status-badge is-pending">미플레이</span></td>\r
                <td>방치형 키우기</td>\r
              </tr>\r
              <tr>\r
                <td style="text-align: center;"><span class="rank-num">8</span></td>\r
                <td>로블록스 (Roblox)</td>\r
                <td>Google Play 8위</td>\r
                <td>Roblox Corporation</td>\r
                <td><span class="status-badge is-pending">미플레이</span></td>\r
                <td>샌드박스 메타버스</td>\r
              </tr>\r
              <tr>\r
                <td style="text-align: center;"><span class="rank-num">9</span></td>\r
                <td>로얄 매치 Royal Match</td>\r
                <td>Google Play 9위</td>\r
                <td>Dream Games</td>\r
                <td><span class="status-badge is-pending">미플레이</span></td>\r
                <td>매치3 퍼즐</td>\r
              </tr>\r
              <tr>\r
                <td style="text-align: center;"><span class="rank-num">10</span></td>\r
                <td>가십하버: 합성 &amp; 스토리 게임</td>\r
                <td>양대 마켓 10위권</td>\r
                <td>Microfun Limited</td>\r
                <td><span class="status-badge is-pending">미플레이</span></td>\r
                <td>머지(Merge) 스토리</td>\r
              </tr>\r
              <tr>\r
                <td style="text-align: center;"><span class="rank-num">15</span></td>\r
                <td>운빨존많겜</td>\r
                <td>Google Play 15위</td>\r
                <td>111%</td>\r
                <td><span class="status-badge is-pending">미플레이</span></td>\r
                <td>협동 타워디펜스</td>\r
              </tr>\r
              <tr>\r
                <td style="text-align: center;"><span class="rank-num">17</span></td>\r
                <td>마비노기 모바일</td>\r
                <td>Google Play 17위</td>\r
                <td>NEXON Company</td>\r
                <td><span class="status-badge is-pending">분석 대상</span></td>\r
                <td>과제 3 기획서 연계</td>\r
              </tr>\r
              <tr>\r
                <td style="text-align: center;"><span class="rank-num">22</span></td>\r
                <td>명조:워더링 웨이브</td>\r
                <td>Google Play 22위</td>\r
                <td>KURO GAMES</td>\r
                <td><span class="status-badge is-pending">미플레이</span></td>\r
                <td>오픈월드 액션 RPG</td>\r
              </tr>\r
              <tr>\r
                <td style="text-align: center;"><span class="rank-num">24</span></td>\r
                <td>배틀그라운드</td>\r
                <td>App Store 24위</td>\r
                <td>KRAFTON Inc</td>\r
                <td><span class="status-badge is-pending">미플레이</span></td>\r
                <td>배틀로얄 슈터</td>\r
              </tr>\r
            </tbody>\r
          </table></div>\r
        </div>\r
      </section>\r
<section class="content-section" id="chapter-5">\r
        <div class="section-num-label">TAB 01 · PART C</div>\r
        <h2>모바일 마켓 트렌드 종합 분석</h2>\r
        <div class="content-card">\r
          <div class="points-grid">\r
            <div class="point-box">\r
              <h4>양대 스토어 최상위 MMORPG 집중</h4>\r
              <p>『제우스: 오만의 신』과 『리니지M』이 1~2위를 양분했습니다. 전통·신규 하드코어 MMORPG의 높은 매출 비중을 확인했습니다.</p>\r
            </div>\r
            <div class="point-box">\r
              <h4>머지(Merge) · 방치형 장르 부상</h4>\r
              <p>『가십하버』·『씨사이드 익스케이프』 같은 머지 퍼즐과 『메이플 키우기』 등 방치형 게임이 TOP 10에 다수 진입했습니다.</p>\r
            </div>\r
            <div class="point-box">\r
              <h4>주요 퍼블리셔 다작 분포</h4>\r
              <p>넥슨(메이플 키우기·FC 시리즈 등 5종)과 센추리게임즈(WOS·킹샷)가 여러 장르에서 동시에 상위권을 점유했습니다.</p>\r
            </div>\r
          </div>\r
        </div>\r
      </section><section class="content-section editorial-body" id="takeaways"><h2>기록을 읽는 기준</h2><p>관측한 순위 변동과 원인 해석은 구분해 기록했습니다. 업데이트·이벤트 시점과의 대조는 추후 검증을 위한 참고 가설입니다.</p></section>`,o={slug:t,title:n,description:r,eyebrow:s,heading:d,subtitle:a,toc:e,pageCss:l,bodyHtml:i};export{i as bodyHtml,o as default,r as description,s as eyebrow,d as heading,l as pageCss,t as slug,a as subtitle,n as title,e as toc};
