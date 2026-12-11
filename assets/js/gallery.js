/* Achievement Gallery: static merged gallery (old + new), event cards + lightbox */
(function () {
  var grid = document.getElementById('achievementGrid');
  if (!grid) return;
  var events = [];
  var current = { photos: [], index: 0, title: '' };
  function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function render(list){
    events = list;
    grid.innerHTML = list.map(function(ev,i){
      var cover = (ev.photos && ev.photos[0]) || {};
      var meta = [ev.year, ev.venue].filter(Boolean).join(' · ');
      return '<button type="button" class="achievement-card reveal" data-event="'+i+'" aria-label="Open '+esc(ev.title)+' gallery, '+ev.photos.length+' photos">'
        + '<img src="'+esc(cover.src)+'" alt="'+esc(cover.caption||ev.title)+'" loading="lazy" decoding="async" />'
        + '<span class="achievement-count"><i class="bi bi-images"></i>'+ev.photos.length+'</span>'
        + '<span class="achievement-meta"><strong>'+esc(ev.title)+'</strong>'+(meta?'<span>'+esc(meta)+'</span>':'')+'</span>'
        + '</button>';
    }).join('');
    grid.querySelectorAll('.achievement-card').forEach(function(card){
      card.addEventListener('click',function(){ openEvent(parseInt(card.dataset.event,10),0); });
    });
  }
  function ensureNav(){
    var lb=document.getElementById('lightbox'); if(!lb||document.getElementById('lbPrev'))return;
    var prev=document.createElement('button'); prev.id='lbPrev'; prev.className='lightbox-nav prev'; prev.setAttribute('aria-label','Previous photo'); prev.innerHTML='<i class="bi bi-chevron-left"></i>';
    var next=document.createElement('button'); next.id='lbNext'; next.className='lightbox-nav next'; next.setAttribute('aria-label','Next photo'); next.innerHTML='<i class="bi bi-chevron-right"></i>';
    prev.addEventListener('click',function(e){e.stopPropagation();step(-1);});
    next.addEventListener('click',function(e){e.stopPropagation();step(1);});
    lb.appendChild(prev); lb.appendChild(next);
  }
  function show(){
    var p=current.photos[current.index]; if(!p)return;
    var lb=document.getElementById('lightbox'),img=document.getElementById('lightboxImg'),cap=document.getElementById('lightboxCaption');
    if(!lb||!img)return;
    ensureNav();
    img.src=p.src; img.alt=p.caption||current.title;
    if(cap)cap.textContent=(p.caption||current.title)+'  ('+(current.index+1)+' / '+current.photos.length+')';
    lb.classList.add('open'); document.body.style.overflow='hidden';
    var multi=current.photos.length>1;
    var prev=document.getElementById('lbPrev'),next=document.getElementById('lbNext');
    if(prev)prev.style.display=multi?'':'none';
    if(next)next.style.display=multi?'':'none';
  }
  function openEvent(i,idx){ var ev=events[i]; if(!ev)return; current={photos:ev.photos||[],index:idx||0,title:ev.title}; show(); }
  function step(d){ if(!current.photos.length)return; current.index=(current.index+d+current.photos.length)%current.photos.length; show(); }
  document.addEventListener('keydown',function(e){
    var lb=document.getElementById('lightbox'); if(!lb||!lb.classList.contains('open'))return;
    if(e.key==='ArrowRight')step(1); else if(e.key==='ArrowLeft')step(-1);
    else if(e.key==='Escape'&&typeof closeLightbox==='function')closeLightbox();
  });
  fetch('assets/data/gallery.json').then(function(r){return r.json();}).then(function(list){
    render(list);
    /* Merge any newer API photos not already present (dedupe by src) */
    if(window.api&&api.gallery){ api.gallery().then(function(remote){
      if(!Array.isArray(remote))return;
      var seen={}; list.forEach(function(ev){ev.photos.forEach(function(p){seen[p.src]=1;});});
      var changed=false;
      remote.forEach(function(rev){
        var target=list.filter(function(ev){return ev.title===rev.title;})[0];
        (rev.photos||[]).forEach(function(p){
          if(p.src&&!seen[p.src]&&p.src.indexOf('data:')!==0){
            if(!target){target={title:rev.title,year:rev.year||'',venue:'',photos:[]};list.push(target);}
            target.photos.push(p); seen[p.src]=1; changed=true;
          }
        });
      });
      if(changed)render(list);
    }).catch(function(){}); }
  }).catch(function(){ /* keep static HTML fallback */ });
})();
