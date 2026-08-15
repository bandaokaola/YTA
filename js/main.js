(function(){
  const menu=document.querySelector('.menu'), nav=document.querySelector('.nav');
  if(menu&&nav) menu.addEventListener('click',()=>nav.classList.toggle('open'));
  const current=location.pathname.split('/').pop()||'index.html';
  document.querySelectorAll('.nav a').forEach(a=>{if(a.getAttribute('href')===current)a.classList.add('active')});
  const lb=document.querySelector('.lightbox');
  if(lb){const img=lb.querySelector('img'), close=lb.querySelector('.close'); document.querySelectorAll('[data-lightbox]').forEach(x=>x.addEventListener('click',()=>{img.src=x.src;img.alt=x.alt||'';lb.classList.add('show')})); const hide=()=>lb.classList.remove('show'); close&&close.addEventListener('click',hide);lb.addEventListener('click',e=>{if(e.target===lb)hide()});document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()})}
  document.querySelectorAll('[data-year]').forEach(x=>x.textContent=new Date().getFullYear());
})();
