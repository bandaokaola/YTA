
const menu=document.querySelector('.menu'),nav=document.querySelector('.nav');
if(menu) menu.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('[data-lightbox]').forEach(img=>img.addEventListener('click',()=>{
 const box=document.querySelector('.lightbox'), target=box.querySelector('img'); target.src=img.src; box.classList.add('open');
}));
const close=document.querySelector('.close'); if(close) close.addEventListener('click',()=>document.querySelector('.lightbox').classList.remove('open'));
