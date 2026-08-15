
(function(){
  const qs = s => document.querySelector(s);
  const escapeHTML = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  async function loadJSON(path){
    const r = await fetch(path);
    if(!r.ok) throw new Error(path + ' ' + r.status);
    return r.json();
  }

  function eventCard(e){
    return `<article class="content-card">
      <a href="${escapeHTML(e.detail)}">
        <img loading="lazy" src="${escapeHTML(e.image)}" alt="${escapeHTML(e.title)}">
        <div class="content-card-body">
          <div class="content-meta">${escapeHTML(e.number)} · ${escapeHTML(e.category)} · ${escapeHTML(e.status)}</div>
          <h3>${escapeHTML(e.title)}</h3>
          <p>${escapeHTML(e.summary)}</p>
        </div>
      </a>
    </article>`;
  }

  function newsCard(n){
    return `<article class="content-card">
      <a href="${escapeHTML(n.link)}">
        <div class="content-card-body">
          <div class="content-meta">${escapeHTML(n.tag)} · ${escapeHTML(n.date)}</div>
          <h3>${escapeHTML(n.title)}</h3>
          <p>${escapeHTML(n.summary)}</p>
        </div>
      </a>
    </article>`;
  }

  async function renderEvents(){
    const root = qs('#event-content-system');
    if(!root) return;
    try{
      const events = await loadJSON('data/events.json');
      const grid = qs('#event-grid');
      const count = qs('#event-count');
      const search = qs('#event-search');
      const buttons = [...document.querySelectorAll('[data-event-filter]')];
      let active = '全部';

      function paint(){
        const q = (search?.value || '').trim().toLowerCase();
        const filtered = events.filter(e =>
          (active === '全部' || e.category === active) &&
          (!q || `${e.title} ${e.subtitle} ${e.place} ${e.summary}`.toLowerCase().includes(q))
        );
        grid.innerHTML = filtered.length ? filtered.map(eventCard).join('') :
          '<div class="content-empty">暂时没有符合条件的活动记录。</div>';
        count.textContent = `共 ${filtered.length} 个活动`;
      }
      buttons.forEach(b => b.addEventListener('click', () => {
        active = b.dataset.eventFilter;
        buttons.forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        paint();
      }));
      search?.addEventListener('input', paint);
      paint();
    }catch(err){
      root.innerHTML = '<div class="content-empty">活动资料暂时无法加载，请检查 data/events.json。</div>';
      console.error(err);
    }
  }

  async function renderHomeFeed(){
    const root = qs('#home-event-feed');
    if(!root) return;
    try{
      const events = await loadJSON('data/events.json');
      root.innerHTML = events.slice().reverse().map(eventCard).join('');
    }catch(err){ console.error(err); }
  }

  async function renderNews(){
    const root = qs('#news-content-system');
    if(!root) return;
    try{
      const news = await loadJSON('data/news.json');
      root.innerHTML = news.map(newsCard).join('');
    }catch(err){
      root.innerHTML = '<div class="content-empty">新闻资料暂时无法加载。</div>';
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderEvents();
    renderHomeFeed();
    renderNews();
  });
})();
