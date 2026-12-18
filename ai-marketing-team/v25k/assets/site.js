/* AI Marketing Team — shared site behaviour v3. No dependencies, no network calls. */
(function(){
  var d=document, w=window;
  d.documentElement.classList.add('js');
  // header state
  var hdr=d.querySelector('.hdr');
  function onScroll(){ if(hdr) hdr.classList.toggle('scrolled', w.scrollY>12); }
  w.addEventListener('scroll', onScroll, {passive:true}); onScroll();
  // offers dropdown
  d.querySelectorAll('.dd').forEach(function(b){
    var m=d.getElementById(b.getAttribute('aria-controls'));
    function set(o){ b.setAttribute('aria-expanded', o); m.hidden=!o; }
    b.addEventListener('click', function(e){ e.stopPropagation(); set(b.getAttribute('aria-expanded')!=='true'); });
    d.addEventListener('click', function(e){ if(!m.contains(e.target)) set(false); });
    d.addEventListener('keydown', function(e){ if(e.key==='Escape' && b.getAttribute('aria-expanded')==='true'){ set(false); b.focus(); } });
  });
  // mobile drawer
  var burger=d.querySelector('.burger'), drawer=d.getElementById('drawer');
  if(burger && drawer){
    var closeBtn=drawer.querySelector('.drawer-close');
    function open(o){ drawer.hidden=!o; burger.setAttribute('aria-expanded',o); d.body.style.overflow=o?'hidden':''; if(o){ (drawer.querySelector('a')||closeBtn).focus(); } else burger.focus(); }
    burger.addEventListener('click', function(){ open(true); });
    closeBtn.addEventListener('click', function(){ open(false); });
    drawer.addEventListener('click', function(e){ if(e.target.closest('a')) { drawer.hidden=true; burger.setAttribute('aria-expanded',false); d.body.style.overflow=''; } });
    drawer.addEventListener('keydown', function(e){
      if(e.key==='Escape') open(false);
      if(e.key==='Tab'){ var f=drawer.querySelectorAll('a,button'); var a=f[0], z=f[f.length-1];
        if(e.shiftKey && d.activeElement===a){ e.preventDefault(); z.focus(); } else if(!e.shiftKey && d.activeElement===z){ e.preventDefault(); a.focus(); } }
    });
  }
  // reveal on scroll
  var rv=d.querySelectorAll('.rv');
  if('IntersectionObserver' in w && !w.matchMedia('(prefers-reduced-motion: reduce)').matches){
    var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }); }, {rootMargin:'0px 0px -8% 0px', threshold:.08});
    rv.forEach(function(el){ io.observe(el); });
  } else rv.forEach(function(el){ el.classList.add('in'); });
  // event times: <time data-utc="2027-01-20T22:00:00Z"> -> visitor's local time with zone. Melbourne is only the source.
  d.querySelectorAll('time[data-utc]').forEach(function(t){
    var iso=t.getAttribute('data-utc'); if(!iso) return;
    var dt=new Date(iso); if(isNaN(dt)) return;
    var tz; try{ tz=Intl.DateTimeFormat().resolvedOptions().timeZone; }catch(e){}
    var fmt=new Intl.DateTimeFormat(undefined,{weekday:'short',day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit',timeZoneName:'short'});
    t.textContent=fmt.format(dt)+(tz?' ('+tz.split('/').pop().replace(/_/g,' ')+')':'');
    t.setAttribute('datetime', iso); t.title='Shown in your local time zone';
  });
  // checkout buttons: set from the page's CHECKOUT_URL config
  var url=w.CHECKOUT_URL;
  d.querySelectorAll('a[data-checkout]').forEach(function(a){
    if(url) a.href=url;
    a.addEventListener('click', function(e){
      if((a.getAttribute('href')||'').indexOf('#checkout-pending')===0){
        e.preventDefault();
        var n=d.getElementById(a.getAttribute('data-note')||'checkout-note');
        if(n) n.textContent='Checkout opens soon. Questions first? Book a call.';
      }
    });
  });
  // sticky mobile buy bar: show after hero, hide near the price card
  var bar=d.querySelector('.buybar'), hero=d.querySelector('.hero'), price=d.getElementById('price');
  if(bar && hero && 'IntersectionObserver' in w){
    var heroVis=true, priceVis=false;
    function upd(){ bar.classList.toggle('show', !heroVis && !priceVis); }
    new IntersectionObserver(function(es){ heroVis=es[0].isIntersecting; upd(); }).observe(hero);
    if(price) new IntersectionObserver(function(es){ priceVis=es[0].isIntersecting; upd(); }).observe(price);
  }
  // footer year
  d.querySelectorAll('[data-year]').forEach(function(s){ s.textContent=new Date().getFullYear(); });
})();
