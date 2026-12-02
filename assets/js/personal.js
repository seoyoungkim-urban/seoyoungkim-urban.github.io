document.documentElement.classList.add('js');
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');
if(toggle && nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}
const portrait=document.querySelector('.portrait');
if(portrait){const fallback=()=>{portrait.hidden=true;const alt=document.querySelector('.portrait-fallback');if(alt)alt.hidden=false;};portrait.addEventListener('error',fallback);if(portrait.complete&&!portrait.naturalWidth)fallback();}
const radius=document.getElementById('radius');
const lines=document.getElementById('rail-lines');
if(radius && lines){const update=()=>{const r=Number(radius.value);const n=Number(lines.value);document.getElementById('catchment-circle').setAttribute('r',String(r/1000*70));document.getElementById('radius-value').textContent=(r/1000).toFixed(1)+' km';document.getElementById('area-value').textContent=(Math.PI*(r/1000)**2).toFixed(2)+' km²';document.getElementById('line-value').textContent=String(n);document.querySelectorAll('[data-line]').forEach(el=>el.setAttribute('visibility',Number(el.dataset.line)<=n?'visible':'hidden'));};radius.addEventListener('input',update);lines.addEventListener('input',update);update();}
