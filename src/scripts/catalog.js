/**
 * 通用目录筛选：关键词 + 单选分组 + 下拉筛选。
 * 纯前端运行，URL 不发送任何查询内容。
 */
export function setupCatalog(config) {
  const search = config.searchId ? document.getElementById(config.searchId) : null;
  const count = config.countId ? document.getElementById(config.countId) : null;
  const empty = config.emptyId ? document.getElementById(config.emptyId) : null;
  const emptyTitle = config.emptyId ? document.getElementById('emptyTitle') : null;
  const more = config.moreId ? document.getElementById(config.moreId) : null;
  const requestedPageSize = config.pageSize || 0;
  // 手机端首屏少展开一些长书目，减少滚动距离；搜索与筛选仍作用于全部条目。
  const pageSize = requestedPageSize && window.matchMedia('(max-width: 700px)').matches
    ? Math.min(config.mobilePageSize || 24, requestedPageSize)
    : requestedPageSize;
  const items = Array.from(document.querySelectorAll(config.itemSelector));
  const chips = Array.from(document.querySelectorAll('[data-filter-group]'));
  const selects = (config.selects || []).map((item) => ({ element: document.getElementById(item.id), attr: item.attr }));
  const groups = {};
  const params = config.queryParam ? new URLSearchParams(window.location.search) : null;

  if (params && config.queryParam) {
    const initial = params.get(config.queryParam);
    if (initial) groups[config.queryParam] = initial;
  }
  chips.forEach((chip) => {
    const group = chip.dataset.filterGroup;
    const value = chip.dataset.filterValue;
    if (!(group in groups)) groups[group] = 'all';
    if (value === groups[group]) {
      chip.closest('.filter-chips')?.querySelectorAll('.chip').forEach((other) => other.classList.remove('is-active'));
      chip.classList.add('is-active');
    }
  });

  const queryText = () => (search ? search.value.trim().toLowerCase() : '');
  const matches = (item) => {
    const tokens = queryText().split(/\s+/).filter(Boolean);
    const haystack = (item.dataset.search || item.textContent || '').toLowerCase();
    if (!tokens.every((token) => haystack.includes(token))) return false;
    for (const [group, value] of Object.entries(groups)) {
      if (value === 'all') continue;
      // 馆藏机构支持多值（例如一条书格书目同时对应哈佛大学图书馆与台北国家图书馆）。
      const selectedValues = (item.dataset[group] || '').split('|');
      if (!selectedValues.includes(value)) return false;
    }
    for (const select of selects) {
      if (!select.element || select.element.value === 'all') continue;
      if ((item.dataset[select.attr] || '') !== select.element.value) return false;
    }
    return true;
  };
  let page = 1;
  const apply = () => {
    let visible = 0;
    let displayed = 0;
    items.forEach((item) => {
      const show = matches(item);
      item.classList.toggle('filter-hidden', !show);
      if (show) {
        visible += 1;
        const pageHidden = pageSize > 0 && visible > pageSize * page;
        item.classList.toggle('page-hidden', pageHidden);
        if (!pageHidden) displayed += 1;
      } else {
        item.classList.remove('page-hidden');
      }
    });
    if (count) {
      count.innerHTML = pageSize > 0
        ? `匹配 <strong>${visible}</strong> / ${items.length} 条${visible > displayed ? ` · 已展示 ${displayed} 条` : ''}`
        : `显示 <strong>${visible}</strong> / ${items.length} 条`;
    }
    if (more) {
      const remaining = pageSize > 0 ? Math.max(0, visible - pageSize * page) : 0;
      more.hidden = remaining === 0;
      more.textContent = remaining > 0 ? `加载更多（还有 ${remaining} 条）` : '';
    }
    if (empty) {
      empty.hidden = visible !== 0;
      if (emptyTitle && visible === 0) {
        emptyTitle.textContent = queryText() ? '没有找到匹配内容' : '这一分类还没有公开作品';
      }
    }
    if (empty) {
      const emptyCopy = document.getElementById('emptyCopy');
      if (emptyCopy && visible === 0) {
        emptyCopy.textContent = queryText()
          ? '试试更短的关键词，或切换到“全部”。'
          : config.emptyMessage || '内容正在持续整理，后续会陆续发布。';
      }
    }
  };

  search?.addEventListener('input', () => {
    page = 1;
    apply();
  });
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const group = chip.dataset.filterGroup;
      groups[group] = chip.dataset.filterValue;
      chip.closest('.filter-chips')?.querySelectorAll('.chip').forEach((other) => other.classList.remove('is-active'));
      chip.classList.add('is-active');
      if (params && config.queryParam === group) {
        params.delete(group);
        if (groups[group] !== 'all') params.set(group, groups[group]);
        const query = params.toString();
        window.history.replaceState(null, '', `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`);
      }
      page = 1;
      apply();
    });
  });
  selects.forEach(({ element }) => element?.addEventListener('change', () => {
    page = 1;
    apply();
  }));
  more?.addEventListener('click', () => {
    page += 1;
    apply();
  });
  apply();
}

export function debounceInput(input, delay = 120) {
  let timer;
  input?.addEventListener('input', () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => input.dispatchEvent(new CustomEvent('catalog-refresh')), delay);
  });
}
