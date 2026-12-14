/**
 * 義美食品安全研究室 ‧ 法定常態檢測項目互動目錄腳本
 * 功能：WAI-ARIA 分頁切換、跨類別即時中英文關鍵字搜尋與 DOM 安全高亮、展開全部切換、區塊 A 跳轉聯動。
 */
(function () {
  'use strict';

  var root = document.getElementById('services-directory');
  if (!root) return;

  var tabs = Array.prototype.slice.call(root.querySelectorAll('[data-dir-tab]'));
  var panels = Array.prototype.slice.call(root.querySelectorAll('[data-dir-panel]'));
  var searchInput = document.getElementById('directory-search');
  var clearBtn = document.getElementById('directory-clear-search');
  var toggleAllBtn = document.getElementById('directory-toggle-all');
  var statusBadge = document.getElementById('directory-status-badge');
  var emptyState = document.getElementById('directory-empty-state');
  var emptyResetBtn = document.getElementById('directory-empty-reset');
  var jumpButtons = Array.prototype.slice.call(document.querySelectorAll('[data-jump-cat]'));

  var activeCat = 'cat-micro';
  var isExpandedAll = false;
  var TOTAL_ITEMS = root.querySelectorAll('[data-dir-item]').length;

  // 儲存每個 text 元素的原始純文字以利安全高亮與還原（絕不使用 innerHTML 字串拼接）
  var textNodes = Array.prototype.slice.call(root.querySelectorAll('[data-dir-text]'));
  textNodes.forEach(function (el) {
    el.setAttribute('data-raw-text', el.textContent || '');
  });

  function setTextHighlighted(el, queryLower) {
    var raw = el.getAttribute('data-raw-text') || '';
    while (el.firstChild) {
      el.removeChild(el.firstChild);
    }
    if (!queryLower) {
      el.textContent = raw;
      return;
    }
    var rawLower = raw.toLowerCase();
    var cursor = 0;
    var qLen = queryLower.length;
    var idx = rawLower.indexOf(queryLower, cursor);
    if (idx === -1) {
      el.textContent = raw;
      return;
    }
    while (idx !== -1) {
      if (idx > cursor) {
        el.appendChild(document.createTextNode(raw.slice(cursor, idx)));
      }
      var mark = document.createElement('mark');
      mark.className = 'dir-hit';
      mark.textContent = raw.slice(idx, idx + qLen);
      el.appendChild(mark);
      cursor = idx + qLen;
      idx = rawLower.indexOf(queryLower, cursor);
    }
    if (cursor < raw.length) {
      el.appendChild(document.createTextNode(raw.slice(cursor)));
    }
  }

  function updateView() {
    var query = searchInput ? searchInput.value.trim() : '';
    var queryLower = query.toLowerCase();
    var hasQuery = queryLower.length > 0;

    if (clearBtn) {
      clearBtn.hidden = !hasQuery;
    }

    var totalMatched = 0;

    panels.forEach(function (panel) {
      var catId = panel.getAttribute('data-dir-panel');
      var items = Array.prototype.slice.call(panel.querySelectorAll('[data-dir-item]'));
      var panelMatched = 0;

      items.forEach(function (item) {
        var fields = Array.prototype.slice.call(item.querySelectorAll('[data-dir-text]'));
        var combined = fields
          .map(function (f) {
            return f.getAttribute('data-raw-text') || '';
          })
          .join(' ')
          .toLowerCase();

        var hit = !hasQuery || combined.indexOf(queryLower) !== -1;
        item.hidden = !hit;
        fields.forEach(function (f) {
          setTextHighlighted(f, hit && hasQuery ? queryLower : '');
        });

        if (hit) {
          panelMatched += 1;
        }
      });

      totalMatched += panelMatched;

      var countEl = panel.querySelector('[data-panel-count]');
      if (countEl) {
        countEl.textContent = hasQuery
          ? '符合 ' + panelMatched + ' / ' + items.length + ' 項'
          : items.length + ' 項';
      }

      if (hasQuery) {
        panel.hidden = panelMatched === 0;
      } else if (isExpandedAll) {
        panel.hidden = false;
      } else {
        panel.hidden = catId !== activeCat;
      }
    });

    tabs.forEach(function (tab) {
      var catId = tab.getAttribute('data-dir-tab');
      var selected = !hasQuery && !isExpandedAll && catId === activeCat;
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
    });

    if (toggleAllBtn) {
      toggleAllBtn.setAttribute('aria-pressed', isExpandedAll ? 'true' : 'false');
      toggleAllBtn.textContent = isExpandedAll ? '收合為分類檢視' : '展開全部 ' + TOTAL_ITEMS + ' 項';
      toggleAllBtn.disabled = hasQuery;
      toggleAllBtn.classList.toggle('opacity-50', hasQuery);
      toggleAllBtn.classList.toggle('cursor-not-allowed', hasQuery);
    }

    if (statusBadge) {
      if (hasQuery) {
        statusBadge.textContent = '搜尋符合 ' + totalMatched + ' / ' + TOTAL_ITEMS + ' 項';
      } else if (isExpandedAll) {
        statusBadge.textContent = '全覽展開 ‧ 共 ' + TOTAL_ITEMS + ' 項';
      } else {
        statusBadge.textContent = '5 大領域 ‧ 共 ' + TOTAL_ITEMS + ' 項';
      }
    }

    if (emptyState) {
      emptyState.hidden = !(hasQuery && totalMatched === 0);
    }
  }

  function selectCategory(catId) {
    if (!catId) return;
    activeCat = catId;
    isExpandedAll = false;
    if (searchInput && searchInput.value.trim() !== '') {
      searchInput.value = '';
    }
    updateView();
  }

  function expandAllCategories() {
    if (searchInput && searchInput.value.trim() !== '') {
      searchInput.value = '';
    }
    isExpandedAll = true;
    updateView();
  }

  // Tab 點擊與 WAI-ARIA 鍵盤導覽
  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () {
      selectCategory(tab.getAttribute('data-dir-tab'));
    });

    tab.addEventListener('keydown', function (ev) {
      var nextIndex = -1;
      if (ev.key === 'ArrowDown' || ev.key === 'ArrowRight') {
        nextIndex = (index + 1) % tabs.length;
      } else if (ev.key === 'ArrowUp' || ev.key === 'ArrowLeft') {
        nextIndex = (index - 1 + tabs.length) % tabs.length;
      } else if (ev.key === 'Home') {
        nextIndex = 0;
      } else if (ev.key === 'End') {
        nextIndex = tabs.length - 1;
      }
      if (nextIndex !== -1) {
        ev.preventDefault();
        tabs[nextIndex].focus();
        selectCategory(tabs[nextIndex].getAttribute('data-dir-tab'));
      }
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', updateView);
  }

  function clearSearch() {
    if (searchInput) {
      searchInput.value = '';
      searchInput.focus();
    }
    updateView();
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', clearSearch);
  }
  if (emptyResetBtn) {
    emptyResetBtn.addEventListener('click', clearSearch);
  }

  if (toggleAllBtn) {
    toggleAllBtn.addEventListener('click', function () {
      isExpandedAll = !isExpandedAll;
      updateView();
    });
  }

  // 區塊 A 範疇卡跳轉聯動
  jumpButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var targetCat = btn.getAttribute('data-jump-cat');
      selectCategory(targetCat);
      root.scrollIntoView({ behavior: 'smooth', block: 'start' });
      var targetTab = root.querySelector('[data-dir-tab="' + targetCat + '"]');
      if (targetTab) {
        setTimeout(function () {
          targetTab.focus({ preventScroll: true });
        }, 350);
      }
    });
  });

  // 標記 JS 就緒並初始化預設分頁
  root.classList.add('js-ready');
  updateView();

  // 對外暴露輔助方法（相容審核定位聯動）
  window.imeiDirectorySelectCategory = selectCategory;
  window.imeiDirectoryExpandAll = expandAllCategories;
})();
