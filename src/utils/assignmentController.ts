export function revealSectionTarget(container: HTMLElement, target: HTMLElement) {
  const pane = target.closest<HTMLElement>('.tab-pane, .tab-content-panel');
  if (pane && !pane.classList.contains('active')) {
    const button = container.querySelector<HTMLButtonElement>(
      `button[data-tab="${pane.id}"], .tab-switch-btn[aria-controls="${pane.id}"]`
    );
    if (button) button.click();
    else {
      container.querySelectorAll('.tab-pane').forEach((item) => {
        item.classList.toggle('active', item === pane);
      });
    }
  }
  for (let parent = target.parentElement; parent; parent = parent.parentElement) {
    if (parent.tagName === 'DETAILS') {
      (parent as HTMLDetailsElement).open = true;
    }
  }
}

export function attachAssignmentInteractions(container: HTMLElement, slug: string): () => void {
  const cleanups: (() => void)[] = [];

  const listen = <K extends keyof HTMLElementEventMap>(
    el: EventTarget | null,
    type: K | string,
    fn: EventListenerOrEventListenerObject
  ) => {
    if (!el) return;
    el.addEventListener(type, fn);
    cleanups.push(() => el.removeEventListener(type, fn));
  };

  // 1. Generic .tab-btn / .tab-pane tabs with ARIA + keyboard support
  const tabButtons = [...container.querySelectorAll<HTMLButtonElement>('button[data-tab]')];
  tabButtons.forEach((button) => {
    button.setAttribute('role', 'tab');
    button.parentElement?.setAttribute('role', 'tablist');
    const pane = button.dataset.tab ? container.querySelector<HTMLElement>(`#${CSS.escape(button.dataset.tab)}`) : null;
    if (!pane) return;
    if (!button.id) button.id = `tab-control-${pane.id}`;
    button.setAttribute('aria-controls', pane.id);
    pane.setAttribute('role', 'tabpanel');
    pane.setAttribute('aria-labelledby', button.id);

    const activate = () => {
      tabButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-selected', String(active));
        item.tabIndex = active ? 0 : -1;
        if (item.dataset.tab) {
          container.querySelector(`#${CSS.escape(item.dataset.tab)}`)?.classList.toggle('active', active);
        }
      });
    };

    button.setAttribute('aria-selected', String(button.classList.contains('active')));
    button.tabIndex = button.classList.contains('active') ? 0 : -1;
    listen(button, 'click', activate);
    listen(button, 'keydown', (event) => {
      const ke = event as KeyboardEvent;
      const index = tabButtons.indexOf(button);
      let next: HTMLButtonElement | undefined;
      if (ke.key === 'ArrowRight') next = tabButtons[(index + 1) % tabButtons.length];
      else if (ke.key === 'ArrowLeft') next = tabButtons[(index - 1 + tabButtons.length) % tabButtons.length];
      else if (ke.key === 'Home') next = tabButtons[0];
      else if (ke.key === 'End') next = tabButtons[tabButtons.length - 1];
      if (next) {
        ke.preventDefault();
        next.click();
        next.focus();
      }
    });
  });

  // 2. .tab-switch-btn / .tab-content-panel (assignment-02)
  const switchBtns = [...container.querySelectorAll<HTMLButtonElement>('.tab-switch-btn')];
  const switchPanels = [...container.querySelectorAll<HTMLElement>('.tab-content-panel')];
  switchBtns.forEach((btn) => {
    listen(btn, 'click', () => {
      const targetId = btn.getAttribute('aria-controls');
      switchBtns.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      switchPanels.forEach((p) => {
        p.classList.remove('is-active');
        p.hidden = true;
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      if (targetId) {
        const target = container.querySelector<HTMLElement>(`#${CSS.escape(targetId)}`);
        if (target) {
          target.classList.add('is-active');
          target.hidden = false;
        }
      }
    });
  });

  // 3. [data-jump-tab] quick jumps (assignment-08)
  container.querySelectorAll<HTMLElement>('[data-jump-tab]').forEach((link) => {
    listen(link, 'click', (e) => {
      e.preventDefault();
      const tabId = link.getAttribute('data-jump-tab');
      if (!tabId) return;
      const tabBtn = container.querySelector<HTMLButtonElement>(`.tab-btn[data-tab="${tabId}"]`);
      const targetPane = container.querySelector<HTMLElement>(`#${CSS.escape(tabId)}`);
      tabBtn?.click();
      if (targetPane) {
        requestAnimationFrame(() => {
          const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          targetPane.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        });
      }
    });
  });

  // 4. Assignment 02 pagination & accordion controls
  if (slug === 'assignment-02') {
    const PAGE_SIZE = 10;
    let currentPage = 0;
    let currentFilter = 'all';
    const filterBtns = [...container.querySelectorAll<HTMLButtonElement>('.accordion-filter-btn')];
    const accordionItems = [...container.querySelectorAll<HTMLDetailsElement>('.rank-accordion-item')];
    const prevBtns = [...container.querySelectorAll<HTMLButtonElement>('.btn-page-prev')];
    const nextBtns = [...container.querySelectorAll<HTMLButtonElement>('.btn-page-next')];
    const pagePills = [...container.querySelectorAll<HTMLButtonElement>('.rank-page-pill')];
    const infoTexts = [...container.querySelectorAll<HTMLElement>('.rank-page-info-text')];

    const getFiltered = () =>
      currentFilter === 'all'
        ? accordionItems
        : accordionItems.filter((item) => item.getAttribute('data-status') === currentFilter);

    const updatePagination = (shouldScroll = false) => {
      const filtered = getFiltered();
      const totalItems = filtered.length;
      const totalPages = Math.ceil(totalItems / PAGE_SIZE) || 1;
      if (currentPage >= totalPages) currentPage = totalPages - 1;
      if (currentPage < 0) currentPage = 0;

      const startIdx = currentPage * PAGE_SIZE;
      const endIdx = startIdx + PAGE_SIZE;

      accordionItems.forEach((item) => {
        item.style.display = 'none';
      });
      filtered.slice(startIdx, endIdx).forEach((item) => {
        item.style.display = '';
      });

      prevBtns.forEach((b) => {
        b.disabled = currentPage === 0;
      });
      nextBtns.forEach((b) => {
        b.disabled = currentPage >= totalPages - 1;
      });

      const displayStart = totalItems === 0 ? 0 : startIdx + 1;
      const displayEnd = Math.min(endIdx, totalItems);
      infoTexts.forEach((el) => {
        if (currentFilter === 'all') {
          el.innerHTML = `<strong>${displayStart}~${displayEnd}위</strong> 표시 중 (페이지 ${currentPage + 1} / ${totalPages})`;
        } else {
          const label = currentFilter === 'completed' ? '플레이 완료' : '대기 중';
          el.innerHTML = `[${label}] <strong>${displayStart}~${displayEnd}</strong> / 총 ${totalItems}개 (페이지 ${currentPage + 1} / ${totalPages})`;
        }
      });

      pagePills.forEach((pill) => {
        const pVal = parseInt(pill.getAttribute('data-page') || '0', 10);
        pill.classList.toggle('is-active', pVal === currentPage);
        pill.style.display = pVal >= totalPages ? 'none' : '';
      });

      if (shouldScroll) {
        const topAnchor = container.querySelector('#rank-pagination-top');
        topAnchor?.scrollIntoView({
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
          block: 'start'
        });
      }
    };

    prevBtns.forEach((btn) =>
      listen(btn, 'click', () => {
        if (currentPage > 0) {
          currentPage--;
          updatePagination(true);
        }
      })
    );
    nextBtns.forEach((btn) =>
      listen(btn, 'click', () => {
        const totalPages = Math.ceil(getFiltered().length / PAGE_SIZE) || 1;
        if (currentPage < totalPages - 1) {
          currentPage++;
          updatePagination(true);
        }
      })
    );
    pagePills.forEach((pill) =>
      listen(pill, 'click', () => {
        const pVal = parseInt(pill.getAttribute('data-page') || '0', 10);
        if (pVal !== currentPage) {
          currentPage = pVal;
          updatePagination(true);
        }
      })
    );
    filterBtns.forEach((fBtn) =>
      listen(fBtn, 'click', () => {
        filterBtns.forEach((b) => b.classList.remove('is-active'));
        fBtn.classList.add('is-active');
        currentFilter = fBtn.getAttribute('data-filter') || 'all';
        currentPage = 0;
        updatePagination(false);
      })
    );

    listen(container.querySelector('#btn-expand-all'), 'click', () => {
      accordionItems.forEach((item) => {
        if (item.style.display !== 'none') item.open = true;
      });
    });
    listen(container.querySelector('#btn-collapse-all'), 'click', () => {
      accordionItems.forEach((item) => {
        item.open = false;
      });
    });

    updatePagination(false);
  }

  // 5. Assignment 04 interactive ranking table
  if (slug === 'assignment-04') {
    const tableData = [
      { name: '제우스: 오만의 신', pub: 'Com2uS', genre: 'MMORPG', gRank: 1, aRank: 4, cat: 'mmorpg' },
      { name: '리니지M', pub: 'NC Corporation', genre: 'MMORPG', gRank: 5, aRank: 2, cat: 'mmorpg' },
      { name: '이클립스: 더 어웨이크닝', pub: 'Smilegate', genre: 'MMORPG', gRank: 2, aRank: 9, cat: 'mmorpg' },
      { name: 'WOS: 화이트아웃 서바이벌', pub: 'Century Games', genre: 'SLG / 생존전략', gRank: 4, aRank: 8, cat: 'casual' },
      { name: '메이플 키우기', pub: 'NEXON', genre: '방치형 키우기 / RPG', gRank: 8, aRank: 5, cat: 'casual' },
      { name: '로블록스 (Roblox)', pub: 'Roblox Corporation', genre: '샌드박스 / 플랫폼', gRank: 3, aRank: 10, cat: 'casual' },
      { name: '운빨존많겜', pub: '111%', genre: '협동 타워디펜스', gRank: 10, aRank: 7, cat: 'casual' },
      { name: '명조:워더링 웨이브', pub: 'KURO GAMES', genre: '서브컬처 / 오픈월드 액션RPG', gRank: 22, aRank: 1, cat: 'subculture' },
      { name: '킹샷:Kingshot', pub: 'Century Games', genre: 'SLG / 캐주얼전략', gRank: 7, aRank: 16, cat: 'casual' },
      { name: '가십하버: 합성 & 스토리', pub: 'Microfun Limited', genre: '머지(합성) & 스토리', gRank: 11, aRank: 12, cat: 'casual' },
      { name: 'FC 모바일', pub: 'NEXON', genre: '스포츠 / 축구', gRank: 16, aRank: 11, cat: 'casual' },
      { name: '오딘: 발할라 라이징', pub: 'Kakao Games', genre: 'MMORPG', gRank: 13, aRank: 14, cat: 'mmorpg' },
      { name: '컴투스프로야구V26', pub: 'Com2uS', genre: '스포츠 / 야구', gRank: 25, aRank: 3, cat: 'casual' },
      { name: 'SOL: enchant', pub: 'Netmarble', genre: 'MMORPG', gRank: 9, aRank: 20, cat: 'mmorpg' },
      { name: '로얄 매치 Royal Match', pub: 'Dream Games', genre: '매치3 퍼즐', gRank: 12, aRank: 18, cat: 'casual' },
      { name: '테이스티 트레블: 합성', pub: 'Century Games', genre: '머지(합성) & 퍼즐', gRank: 21, aRank: 15, cat: 'casual' },
      { name: '쿠키런 키우기', pub: 'Devsisters', genre: '방치형 키우기 / RPG', gRank: 18, aRank: 25, cat: 'casual' },
      { name: '꿈의 정원 (Gardenscapes)', pub: 'Playrix', genre: '매치3 퍼즐 & 조경', gRank: 24, aRank: 21, cat: 'casual' },
      { name: '씨사이드 익스케이프', pub: 'Microfun Limited', genre: '머지(합성) & 스토리', gRank: 23, aRank: 24, cat: 'casual' },
      { name: '라스트 워: 서바이벌', pub: 'FUNFLY PTE. LTD.', genre: 'SLG / 하이브리드', gRank: 14, aRank: 32, cat: 'casual' },
      { name: '후더덕 서바이벌', pub: 'Joy Nice Games', genre: '방치형 / 로그라이크', gRank: 19, aRank: 28, cat: 'casual' },
      { name: '협타디: 협동 타워 디펜스', pub: 'Supermagic', genre: '협동 타워디펜스', gRank: 30, aRank: 26, cat: 'casual' },
      { name: '탑 로드', pub: 'GAME SPARK', genre: 'SLG / 전략', gRank: 29, aRank: 27, cat: 'casual' },
      { name: '승리의 여신: 니케', pub: 'Level Infinite', genre: '서브컬처 / 슈팅RPG', gRank: 15, aRank: 45, cat: 'subculture' },
      { name: '한게임포커 클래식', pub: 'NHN Corp.', genre: '웹보드 / 카지노', gRank: 31, aRank: 31, cat: 'casual' },
      { name: '마비노기 모바일', pub: 'NEXON', genre: 'MMORPG / 커뮤니티', gRank: 41, aRank: 34, cat: 'mmorpg' },
      { name: '할리우드 머지', pub: 'VoyagerOne', genre: '머지(합성) & 타이쿤', gRank: 37, aRank: 37, cat: 'casual' },
      { name: 'Pokémon GO', pub: 'Niantic / Scopely', genre: '위치기반 AR / 수집', gRank: 42, aRank: 33, cat: 'casual' }
    ];

    const tbody = container.querySelector('#rankTable tbody');
    const searchInput = container.querySelector<HTMLInputElement>('#gameSearch');
    const filterButtons = [...container.querySelectorAll<HTMLButtonElement>('.filter-btn')];
    let currentCat = 'all';

    const renderTable = (filter: string, keyword: string) => {
      if (!tbody) return;
      const kw = keyword.toLowerCase();
      const filtered = tableData.filter((item) => {
        const matchCat =
          filter === 'all' ||
          (filter === 'top10' && (item.gRank <= 10 || item.aRank <= 10)) ||
          filter === item.cat;
        const matchKey = item.name.toLowerCase().includes(kw) || item.pub.toLowerCase().includes(kw);
        return matchCat && matchKey;
      });

      tbody.replaceChildren(
        ...filtered.map((item, idx) => {
          const diff = item.gRank - item.aRank;
          const tr = document.createElement('tr');
          const diffText =
            diff > 0
              ? `<span class="diff-up">▲ App +${diff}</span>`
              : diff < 0
                ? `<span class="diff-down">▼ Google +${Math.abs(diff)}</span>`
                : `<span class="diff-same">- 동순위</span>`;
          tr.innerHTML = `
            <td><span class="rank-num">${idx + 1}</span></td>
            <td><strong>${item.name}</strong></td>
            <td>${item.pub}</td>
            <td><span class="rank-pill">${item.genre}</span></td>
            <td><strong style="color:${item.gRank <= 5 ? 'var(--accent-amber)' : 'inherit'}">${item.gRank}위</strong></td>
            <td><strong style="color:${item.aRank <= 5 ? 'var(--accent-amber)' : 'inherit'}">${item.aRank}위</strong></td>
            <td>${diffText}</td>
          `;
          return tr;
        })
      );
    };

    renderTable(currentCat, '');
    listen(searchInput, 'input', () => {
      renderTable(currentCat, searchInput?.value ?? '');
    });
    filterButtons.forEach((btn) =>
      listen(btn, 'click', () => {
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        currentCat = btn.getAttribute('data-filter') || 'all';
        renderTable(currentCat, searchInput?.value ?? '');
      })
    );
  }

  // 6. Assignment 08 Wish Pity & Cost Simulator
  if (slug === 'assignment-08') {
    const slider = container.querySelector<HTMLInputElement>('#simStackSlider');
    const readout = container.querySelector('#simStackReadout');
    const modeHalf = container.querySelector('#simModeHalf');
    const modeFull = container.querySelector('#simModeFull');
    const pkgLow = container.querySelector<HTMLInputElement>('#simPkgLow');
    const pkgMid = container.querySelector<HTMLInputElement>('#simPkgMid');
    const pkgHigh = container.querySelector<HTMLInputElement>('#simPkgHigh');

    if (slider && readout && modeHalf && modeFull && pkgLow && pkgMid && pkgHigh) {
      let targetMode: 'half' | 'full' = 'half';
      let wishPity = 0;
      let wishGuarantee = false;
      let wishHasC0 = false;
      let wishPrimo = 0;
      let wishLastMsg = '없음';

      const setText = (id: string, text: string) => {
        const el = container.querySelector(`#${id}`);
        if (el) el.textContent = text;
      };

      const updateSim = () => {
        const stack = parseInt(slider.value, 10) || 0;
        readout.textContent = `${stack} / 70회`;
        const asIsTarget = targetMode === 'half' ? 80 : 160;
        const toBeTarget = targetMode === 'half' ? 70 : 140;
        const remAsIs = Math.max(0, asIsTarget - stack);
        const remToBe = Math.max(0, toBeTarget - stack);
        const primoAsIs = remAsIs * 160;
        const primoToBe = remToBe * 120;
        const truckCostAsIs = Math.round((primoAsIs / 8080) * 119000);
        const trucksAsIs = (primoAsIs / 8080).toFixed(2);

        setText('simAsIsPulls', `${remAsIs}뽑 필요 (${primoAsIs.toLocaleString()}원석)`);
        setText('simAsIsCost', `₩${truckCostAsIs.toLocaleString()} (${trucksAsIs}트럭)`);
        setText('simToBePulls', `${remToBe}뽑 필요 (${primoToBe.toLocaleString()}원석)`);
        const savePct = primoAsIs > 0 ? (((primoAsIs - primoToBe) / primoAsIs) * 100).toFixed(1) : '0.0';
        setText('simToBeSave', `-${savePct}% (${(primoAsIs - primoToBe).toLocaleString()}원석 절약)`);

        let cost = 0;
        let crystals = 0;
        const items: string[] = [];
        if (pkgLow.checked) {
          cost += 12000;
          crystals += 980;
          items.push('하·중위');
        }
        if (pkgMid.checked) {
          cost += 37000;
          crystals += 3000;
          items.push('레진15');
        }
        if (pkgHigh.checked) {
          cost += 65000;
          crystals += 5300;
          items.push('왕관1');
        }

        const pulls = (crystals / 120).toFixed(1);
        setText('simPkgTotal', `₩${cost.toLocaleString()} (${crystals.toLocaleString()}결정 = ${pulls}뽑)`);
        const reachPct = primoToBe > 0 ? ((crystals / primoToBe) * 100).toFixed(1) : '100.0';
        const diff = ((crystals - primoToBe) / 120).toFixed(1);
        setText(
          'simPkgStatus',
          `${reachPct}% (${Number(diff) >= 0 ? `천장 확정 +${diff}뽑 여유` : `${Math.abs(Number(diff)).toFixed(1)}뽑 추가 필요`})`
        );
        setText('simPkgItems', items.length ? items.join(' + ') : '선택 안 함');
      };

      const renderWish = () => {
        setText('wishPityCount', `${wishPity} / 70회 ${wishGuarantee ? '[픽업 100% 확정]' : '[반천장 50%]'}`);
        const bar = container.querySelector<HTMLElement>('#wishPityBar');
        if (bar) bar.style.width = `${Math.min(100, (wishPity / 70) * 100)}%`;
        setText(
          'wishSoftTag',
          wishPity >= 60
            ? '소프트 천장(60~70회) 확률 급증 구간 진입 (70회 확정)'
            : '기본 구간 (60회부터 소프트 천장 확률 증가 · 70회 확정)'
        );
        setText('wishSpentPrimo', `${wishPrimo.toLocaleString()} 원석`);
        setText('wishResultText', wishLastMsg);
        setText(
          'wishBannerState',
          wishHasC0 ? '명함 획득 완료 · 돌파 구간 (일반 1,600원석 전환)' : '명함 우대 할인 적용 중 (-25%)'
        );
        setText('wishPull1Btn', `1회 기원 (${wishHasC0 ? '160' : '120'} 원석)`);
        setText('wishPull10Btn', `10회 기원 (${wishHasC0 ? '1,600' : '1,200'} 원석)`);
      };

      const pull = (count: number) => {
        const unit = wishHasC0 ? 160 : 120;
        for (let i = 0; i < count; i++) {
          wishPity++;
          wishPrimo += unit;
          const hit = wishPity >= 70 ? true : wishPity >= 60 ? Math.random() < 0.25 : Math.random() < 0.006;
          if (hit) {
            wishPity = 0;
            if (wishGuarantee || Math.random() < 0.5) {
              wishLastMsg = wishHasC0 ? '얼음 여왕 돌파 획득 (일반 단가)' : '얼음 여왕 명함(C0) 획득 완료';
              wishHasC0 = true;
              wishGuarantee = false;
            } else {
              wishGuarantee = true;
              wishLastMsg = '상시 5성 출현 → 다음 70천장 픽업 100% 확정';
            }
          }
        }
        renderWish();
      };

      listen(modeHalf, 'click', () => {
        targetMode = 'half';
        modeHalf.classList.add('active');
        modeFull.classList.remove('active');
        updateSim();
      });
      listen(modeFull, 'click', () => {
        targetMode = 'full';
        modeFull.classList.add('active');
        modeHalf.classList.remove('active');
        updateSim();
      });
      [slider, pkgLow, pkgMid, pkgHigh].forEach((el) => listen(el, 'input', updateSim));
      listen(container.querySelector('#wishPull1Btn'), 'click', () => pull(1));
      listen(container.querySelector('#wishPull10Btn'), 'click', () => pull(10));
      listen(container.querySelector('#simResetWishBtn'), 'click', () => {
        wishPity = 0;
        wishGuarantee = false;
        wishHasC0 = false;
        wishPrimo = 0;
        wishLastMsg = '없음';
        renderWish();
      });

      updateSim();
      renderWish();
    }
  }

  // 7. Assignment 10 embedded playable game viewport
  if (slug === 'assignment-10') {
    const toggleBtn = container.querySelector<HTMLButtonElement>('#ddTogglePlayBtn');
    const closeBtn = container.querySelector<HTMLButtonElement>('#ddClosePlayBtn');
    const fullscreenBtn = container.querySelector<HTMLButtonElement>('#ddFullscreenBtn');
    const viewport = container.querySelector<HTMLElement>('#ddPlayViewport');
    const shell = container.querySelector<HTMLElement>('#ddIframeShell');
    const iframe = container.querySelector<HTMLIFrameElement>('#ddGameIframe');

    if (toggleBtn && viewport && iframe) {
      const setPlayOpen = (open: boolean) => {
        viewport.hidden = !open;
        toggleBtn.setAttribute('aria-expanded', String(open));
        toggleBtn.textContent = open ? '이 페이지에서 바로 플레이 닫기' : '이 페이지에서 바로 플레이 열기';
        if (open) {
          const targetSrc = iframe.dataset.src;
          if (targetSrc && iframe.getAttribute('src') !== targetSrc) {
            iframe.setAttribute('src', targetSrc);
          }
          viewport.scrollIntoView({
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
            block: 'nearest'
          });
        } else {
          if (document.fullscreenElement && shell?.contains(document.fullscreenElement)) {
            document.exitFullscreen?.().catch(() => {});
          }
          iframe.setAttribute('src', 'about:blank');
        }
      };

      listen(toggleBtn, 'click', () => setPlayOpen(viewport.hidden));
      listen(closeBtn, 'click', () => {
        setPlayOpen(false);
        toggleBtn.focus({ preventScroll: true });
      });
      listen(fullscreenBtn, 'click', () => {
        if (!shell) return;
        if (document.fullscreenElement) {
          document.exitFullscreen?.().catch(() => {});
        } else {
          shell.requestFullscreen?.().catch(() => {});
        }
      });
    }
  }

  return () => {
    cleanups.forEach((fn) => fn());
  };
}
