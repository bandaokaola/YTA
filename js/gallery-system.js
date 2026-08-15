
(function(){
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  async function loadGallery(){
    const r = await fetch('data/gallery.json');
    if(!r.ok) throw new Error('gallery.json '+r.status);
    return r.json();
  }

  document.addEventListener('DOMContentLoaded', async ()=>{
    const root = $('#gallery-system');
    if(!root) return;
    try{
      const items = await loadGallery();
      const grid = $('#gallery-grid');
      const count = $('#gallery-count');
      const search = $('#gallery-search');
      const filters = [...document.querySelectorAll('[data-gallery-filter]')];
      const urlEvent = new URLSearchParams(location.search).get('event');
      let active = urlEvent || '全部';
      let current = 0;
      let visible = [];

      function paint(){
        const q = (search?.value || '').trim().toLowerCase();
        visible = items.filter(x =>
          (active === '全部' || x.category === active || x.eventNumber === active || x.eventId === active) &&
          (!q || `${x.title} ${x.caption} ${x.eventNumber} ${x.category}`.toLowerCase().includes(q))
        );
        grid.innerHTML = visible.length ? visible.map((x,i)=>`
          <article class="gallery-item" data-index="${i}" tabindex="0" role="button" aria-label="${esc(x.title)}">
            <img loading="lazy" src="${esc(x.image)}" alt="${esc(x.title)}">
            <div class="gallery-caption"><small>${esc(x.eventNumber || x.category)}</small><p>${esc(x.caption)}</p></div>
          </article>`).join('') :
          '<div class="content-empty">暂时没有符合条件的照片。</div>';
        count.textContent = `共 ${visible.length} 张照片`;
        grid.querySelectorAll('.gallery-item').forEach(el=>{
          el.addEventListener('click',()=>open(+el.dataset.index));
          el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open(+el.dataset.index)}})
        });
      }

      const lb = $('#gallery-lightbox'), lbImg = $('#lightbox-img'), lbCap = $('#lightbox-caption');
      function open(i){ if(!visible[i]) return; current=i; lbImg.src=visible[i].image; lbImg.alt=visible[i].title; lbCap.textContent=`${visible[i].eventNumber ? visible[i].eventNumber+' · ' : ''}${visible[i].caption}`; lb.classList.add('open'); document.body.style.overflow='hidden';}
      function close(){lb.classList.remove('open');document.body.style.overflow='';}
      function move(d){current=(current+d+visible.length)%visible.length;open(current)}
      $('#lightbox-close').addEventListener('click',close);
      $('#lightbox-prev').addEventListener('click',()=>move(-1));
      $('#lightbox-next').addEventListener('click',()=>move(1));
      lb.addEventListener('click',e=>{if(e.target===lb)close()});
      document.addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)});
      filters.forEach(b=>b.addEventListener('click',()=>{active=b.dataset.galleryFilter;filters.forEach(x=>x.classList.remove('active'));b.classList.add('active');paint()}));
      search?.addEventListener('input',paint);
      if(urlEvent){
        filters.forEach(x=>x.classList.remove('active'));
        const target = filters.find(x=>x.dataset.galleryFilter === urlEvent);
        if(target) target.classList.add('active');
      }
      paint();
    }catch(e){root.innerHTML='<div class="content-empty">相册资料暂时无法加载，请检查 data/gallery.json。</div>';console.error(e)}
  });
})();
