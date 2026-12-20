(() => {
  const cards = Array.from(document.querySelectorAll('.task'));
  const searchInput = document.getElementById('task-search');
  const pills = Array.from(document.querySelectorAll('.pill'));
  const resultCount = document.getElementById('result-count');
  const emptyState = document.getElementById('empty-state');

  const normalize = (value) => value.toLowerCase().replace(/\s+/g, ' ').trim();
  const searchableText = (card) => {
    const parts = [card.dataset.keywords || '', card.querySelector('.task__trigger').textContent];
    card.querySelectorAll('.detail').forEach((detail) => parts.push(detail.textContent));
    return normalize(parts.join(' '));
  };
  const haystacks = new Map(cards.map((card) => [card, searchableText(card)]));

  let activeFilter = 'all';

  function applyFilters() {
    const terms = normalize(searchInput.value).split(' ').filter(Boolean);
    let shown = 0;

    cards.forEach((card) => {
      const statusMatch = activeFilter === 'all' || card.dataset.status === activeFilter;
      const textMatch = terms.every((term) => haystacks.get(card).includes(term));
      const visible = statusMatch && textMatch;

      card.classList.toggle('is-hidden', !visible);
      if (visible) shown += 1;
    });

    resultCount.textContent = `Showing ${shown} of ${cards.length} tasks`;
    emptyState.hidden = shown !== 0;
  }

  pills.forEach((pill) => {
    pill.setAttribute('aria-pressed', String(pill.classList.contains('is-active')));
    pill.addEventListener('click', () => {
      activeFilter = pill.dataset.filter;
      pills.forEach((item) => {
        const active = item === pill;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      applyFilters();
    });
  });

  searchInput.addEventListener('input', applyFilters);

  searchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      searchInput.value = '';
      applyFilters();
      searchInput.blur();
    }
  });

  document.addEventListener('keydown', (event) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
    if (event.key === '/' && !typing) {
      event.preventDefault();
      searchInput.focus();
    }
  });

  cards.forEach((card) => {
    const trigger = card.querySelector('.task__trigger');

    const toggle = () => {
      const open = card.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', String(open));
    };

    trigger.addEventListener('click', toggle);

    card.addEventListener('click', (event) => {
      if (card.classList.contains('is-open')) return;
      if (event.target.closest('button, a, .task__panel')) return;
      toggle();
    });
  });

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        /* fall through to legacy path */
      }
    }

    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();

    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    }
    area.remove();
    return copied;
  }

  document.querySelectorAll('.copy').forEach((button) => {
    button.addEventListener('click', async () => {
      const code = button.closest('.rubric').querySelector('code');
      const copied = await copyText(code.textContent.trim());

      clearTimeout(button.dataset.timer);
      button.textContent = copied ? 'Copied' : 'Failed';
      button.classList.toggle('is-copied', copied);

      button.dataset.timer = setTimeout(() => {
        button.textContent = 'Copy';
        button.classList.remove('is-copied');
      }, 1600);
    });
  });

  const fills = document.querySelectorAll('.bar__fill');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-filled');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    fills.forEach((fill) => observer.observe(fill));
  } else {
    fills.forEach((fill) => fill.classList.add('is-filled'));
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
