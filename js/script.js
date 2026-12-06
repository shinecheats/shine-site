const body=document.body, select=document.getElementById('themeSelect'), toast=document.getElementById('toast');
select.addEventListener('change',()=>{body.dataset.theme=select.value;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),1400);});
const menu=document.getElementById('menuBtn'), links=document.getElementById('navlinks');
menu.addEventListener('click',()=>links.classList.toggle('open'));
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const glow=document.getElementById('cursorGlow');window.addEventListener('pointermove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'});
