const toggle=document.querySelector('.menu-toggle');
const menu=document.querySelector('#menu');
function closeMenu(){menu.hidden=true;toggle.setAttribute('aria-expanded','false');toggle.innerHTML='MENÜ <span aria-hidden="true">☰</span>';}
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')==='true';menu.hidden=open;toggle.setAttribute('aria-expanded',String(!open));toggle.innerHTML=open?'MENÜ <span aria-hidden="true">☰</span>':'SCHLIESSEN <span aria-hidden="true">×</span>';});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){closeMenu();toggle.focus();}});
menu.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
matchMedia('(min-width:601px)').addEventListener('change',e=>{if(e.matches)closeMenu();});
