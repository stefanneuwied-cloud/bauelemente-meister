const menuButton=document.querySelector('.menu-toggle');const nav=document.querySelector('.main-nav');if(menuButton&&nav){menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Menü schließen':'Menü öffnen')});nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false')}))}const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.service-card,.feature,.gallery-item,.about-copy,.intro-grid').forEach(el=>{el.classList.add('reveal');observer.observe(el)});const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();const form=document.getElementById('contact-form');if(form){form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const businessEmail='bauelemente.meister@web.de';const data=new FormData(form);const subject=encodeURIComponent('Projektanfrage – Bauelemente Meister');const body=encodeURIComponent('Name: '+data.get('name')+'\nE-Mail: '+data.get('email')+'\nThema: '+data.get('topic')+'\n\nNachricht:\n'+data.get('message'));document.querySelector('.form-status').textContent='Ihr E-Mail-Programm wird geöffnet. Bitte prüfen und senden Sie die vorbereitete Nachricht.';window.location.href='mailto:'+businessEmail+'?subject='+subject+'&body='+body})}
// Weihnachtsgruß: saisonal und einmal pro Browser-Sitzung anzeigen.
(function(){
  const overlay=document.getElementById('holiday-greeting');
  if(!overlay)return;
  const now=new Date(),month=now.getMonth(),day=now.getDate();
  const inSeason=(month===11 && day>=1) || (month===0 && day<=2);
  if(!inSeason)return;
  try{if(sessionStorage.getItem('bm-holiday-greeting-seen')==='1')return;}catch(e){}
  const close=()=>{
    overlay.classList.remove('is-visible');overlay.setAttribute('aria-hidden','true');
    document.body.classList.remove('holiday-open');
    try{sessionStorage.setItem('bm-holiday-greeting-seen','1');}catch(e){}
  };
  overlay.querySelector('.holiday-close').addEventListener('click',close);
  overlay.querySelector('.holiday-continue').addEventListener('click',close);
  overlay.addEventListener('click',e=>{if(e.target===overlay)close();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&overlay.classList.contains('is-visible'))close();});
  window.setTimeout(()=>{overlay.classList.add('is-visible');overlay.setAttribute('aria-hidden','false');document.body.classList.add('holiday-open');overlay.querySelector('.holiday-close').focus();},650);
})();
