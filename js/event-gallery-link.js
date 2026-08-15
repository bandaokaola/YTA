
(function(){
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  async function getJSON(path){const r=await fetch(path);if(!r.ok)throw Error(path);return r.json();}
  document.addEventListener('DOMContentLoaded',async()=>{
    const root=document.querySelector('#event-gallery-link');
    if(!root) return;
    const eventId=root.dataset.eventId;
    try{
      const [events,gallery]=await Promise.all([getJSON('data/events.json'),getJSON('data/gallery.json')]);
      const event=events.find(x=>x.id===eventId);
      const photos=gallery.filter(x=>x.eventId===eventId);
      if(!event || !photos.length){
        root.innerHTML='';
        return;
      }
      root.innerHTML=`
        <div class="section-head">
          <div><span class="kicker">EVENT GALLERY</span><h2>${esc(event.galleryTitle)}</h2></div>
          <a class="text-link" href="gallery.html?event=${encodeURIComponent(eventId)}">查看本次活动全部照片 →</a>
        </div>
        <div class="event-gallery-strip">
          ${photos.slice(0,6).map((p,i)=>`
            <a class="event-gallery-thumb" href="gallery.html?event=${encodeURIComponent(eventId)}" aria-label="${esc(p.title)}">
              <img loading="lazy" src="${esc(p.image)}" alt="${esc(p.title)}">
            </a>`).join('')}
        </div>`;
    }catch(e){
      root.innerHTML='';
      console.error(e);
    }
  });
})();
