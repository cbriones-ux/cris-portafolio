'use strict';
const menu = document.querySelector('#menu');
const panel = document.querySelector('#panel');
const viewer = document.querySelector('#visor');
const preview = document.querySelector('[data-preview]');
const slides = document.querySelector('.slides');
const motion = matchMedia('(prefers-reduced-motion: no-preference)');

function openDialog(dialog) {
  document.querySelectorAll('video').forEach(video=>video.pause());
  dialog.showModal();
}
for(const dialog of document.querySelectorAll('dialog')) {
  dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{
    if(event.target !== dialog) return;
    const bounds=dialog.getBoundingClientRect();
    if (event.clientX<bounds.left || event.clientX>bounds.right || dialog===viewer) dialog.close();
  });
  dialog.addEventListener('close',()=>updatePreview());
}
menu.addEventListener('click',()=>{
  menu.setAttribute('aria-expanded','true');
  openDialog(panel);
});
panel.addEventListener('close',()=>menu.setAttribute('aria-expanded','false'));
panel.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>panel.close()));

let visible=false;
function updatePreview(){
  if(!preview) return;
  if(!visible || !motion.matches || document.hidden || document.querySelector('dialog[open]')){
    preview.pause();
    return;
  }
  if(!preview.src) preview.src=preview.dataset.preview;
  preview.muted=true;
  preview.play().catch(()=>{ /* La portada se mantiene al bloquearse la reproducción. */ });
}
if(preview) {
  const observer=new IntersectionObserver(entries=>{
    visible=entries[0].isIntersecting;
    updatePreview();
  });
  observer.observe(preview);
  motion.addEventListener('change', updatePreview);
  document.addEventListener('visibilitychange',updatePreview);
}

if(slides){
  const frames=[...slides.querySelectorAll('.frame')];
  const dots=[...slides.querySelectorAll('.pips button')];
  let current=0;
  function display(index) {
    current=(index+frames.length)%frames.length;
    frames.forEach((el,i)=>{el.hidden=i!==current});
    dots.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===current)));
  }
  dots.forEach((b,i)=>b.addEventListener('click',()=>display(i)));
  slides.querySelectorAll('[data-step]').forEach(b=>b.addEventListener('click',()=>display(current+Number(b.dataset.step))));
  slides.addEventListener('keydown',event=>{
    if(!['ArrowRight','ArrowLeft'].includes(event.key))return;
    event.preventDefault();
    display(current+(event.key==='ArrowRight'?1:-1));
    dots[current].focus({preventScroll:true});
  });
  let start;
  slides.addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true});
  slides.addEventListener('touchend',e=>{
    if(!start) return;
    const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
    if(Math.abs(dx)>Math.max(45,Math.abs(dy)))display(current+(dx<0?1:-1));
    start=undefined;
  });
}

if(viewer) {
  const holder=viewer.querySelector('.zoom');
  const image=holder.querySelector('img');
  const caption=viewer.querySelector('p');
  const works=[...document.querySelectorAll('.enlarge')];
  let active=0;
  function showImage(i) {
    active=(i+works.length)%works.length;
    const link=works[active];
    holder.classList.remove('full');
    image.src=link.href;
    image.alt=link.querySelector('img').alt;
    caption.textContent=[...link.nextElementSibling.children].map(e=>e.textContent).join(' · ');
  }
  works.forEach((a,i)=>a.addEventListener('click',e=>{
    if(e.altKey||e.metaKey||e.shiftKey||e.ctrlKey||e.button!==0)return;
    e.preventDefault();
    showImage(i);
    openDialog(viewer);
  }));
  viewer.addEventListener('keydown',e=>{
    if(holder.classList.contains('full')) return;
    if(['ArrowLeft','ArrowRight'].includes(e.key)) {
      e.preventDefault();
      showImage(active+(e.key==='ArrowLeft'?-1:1));
    }
  });
  image.addEventListener('click',event=>{
    const r=image.getBoundingClientRect();
    const scale=Math.min(r.width/image.naturalWidth,r.height/image.naturalHeight);
    const x=.5+(event.clientX-r.left-r.width/2)/(image.naturalWidth*scale);
    const y=.5+(event.clientY-r.top-r.height/2)/(image.naturalHeight*scale);
    if(x<0||x>1||y<0||y>1){viewer.close();return}
    if(holder.classList.toggle('full')){
      holder.scrollLeft=x*image.clientWidth-holder.clientWidth/2;
      holder.scrollTop=y*image.clientHeight-holder.clientHeight/2;
    }
  });
  viewer.addEventListener('close',()=>{image.removeAttribute('src');holder.classList.remove('full')});
}

// Conserva marcadores de la página anterior.
const bookmarks={'#sobre-mi':'/sobre-mi/', '#contacto':'/contacto/', '#instagram':'/contacto/#instagram'};
if(document.body.classList.contains('inicio')&&Object.hasOwn(bookmarks,location.hash)) location.replace(bookmarks[location.hash]);
