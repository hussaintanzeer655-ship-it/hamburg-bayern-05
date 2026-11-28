(function(){ // simple anchor highlight
  const links=document.querySelectorAll('.nav-anchors a');
  function highlight(id){ document.querySelectorAll('.panel').forEach(p=>p.style.borderColor='#e5e5e5'); if(id){ const el=document.querySelector(id); if(el) el.style.borderColor='#0b6aff'; } }
  window.addEventListener('scroll', ()=>{ const ids=['#about','#events','#contact']; let active=''; for(const id of ids){ const el=document.querySelector(id); if(!el) continue; const rect=el.getBoundingClientRect(); if(rect.top<=160 && rect.bottom>=160) active=id; } highlight(active);});
  links.forEach(a=>a.addEventListener('click',e=>{e.preventDefault(); const id=a.getAttribute('href'); document.querySelector(id).scrollIntoView({behavior:'smooth'}); highlight(id); }));
})();