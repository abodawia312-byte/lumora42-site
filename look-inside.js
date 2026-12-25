/* Look inside: page-by-page sample. Images load only when the viewer opens. */
(function(){
  var d=document.getElementById('look');
  if(!d||typeof d.showModal!=='function')return; // openers are real links: they fall back to the first sample page
  var strip=d.querySelector('.look-strip'),items=[].slice.call(strip.children),
      count=d.querySelector('.look-count'),prev=d.querySelector('.look-prev'),next=d.querySelector('.look-next'),
      tpl=count?count.getAttribute('data-tpl'):'{n} / {t}',i=0,opener=null,t,
      rm=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):null;
  function track(n,p){if(typeof window.gtag==='function')window.gtag('event',n,p||{book:document.title});}
  function load(k){var im=items[k]&&items[k].querySelector('img[data-src]');if(im){im.src=im.getAttribute('data-src');im.removeAttribute('data-src');}}
  function show(k){i=k;load(i);load(i+1);
    if(count)count.textContent=tpl.replace('{n}',i+1).replace('{t}',items.length);
    var f=document.activeElement;prev.disabled=i===0;next.disabled=i===items.length-1;
    if(f&&f.disabled)(f===prev?next:prev).focus();}           // keep focus inside the dialog
  function go(k,anim){k=Math.max(0,Math.min(items.length-1,k));show(k);
    strip.scrollTo({left:items[k].offsetLeft-items[0].offsetLeft,behavior:anim&&!(rm&&rm.matches)?'smooth':'auto'});}
  [].forEach.call(document.querySelectorAll('[data-look-open]'),function(b){
    b.addEventListener('pointerenter',function(){load(0)},{once:true});
    b.addEventListener('click',function(e){e.preventDefault();opener=b;d.showModal();go(0,false);track('look_inside_open');});});
  prev.addEventListener('click',function(){go(i-1,true)});
  next.addEventListener('click',function(){go(i+1,true)});
  d.querySelector('.look-close').addEventListener('click',function(){d.close()});
  d.addEventListener('click',function(e){if(e.target!==d)return;var r=d.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();});
  d.addEventListener('close',function(){if(opener&&document.contains(opener))opener.focus();});
  d.addEventListener('keydown',function(e){
    if(e.key==='ArrowRight'){go(i+1,true);e.preventDefault();}
    else if(e.key==='ArrowLeft'){go(i-1,true);e.preventDefault();}});
  [].forEach.call(d.querySelectorAll('[data-look-buy]'),function(a){a.addEventListener('click',function(){
    track('look_inside_buy',{book:document.title,format:a.getAttribute('data-look-buy'),page:i+1});});});
  strip.addEventListener('scroll',function(){clearTimeout(t);t=setTimeout(function(){
    var w=strip.clientWidth||1,k=Math.max(0,Math.min(items.length-1,Math.round(strip.scrollLeft/w)));
    if(k!==i)show(k);},80);},{passive:true});
})();
