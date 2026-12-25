/* Look inside: opens a page-by-page sample. Images load only when the viewer opens. */
(function(){
  var d=document.getElementById('look');if(!d||!d.showModal)return;
  var strip=d.querySelector('.look-strip'),items=[].slice.call(strip.children),
      count=d.querySelector('.look-count'),prev=d.querySelector('.look-prev'),next=d.querySelector('.look-next'),
      tpl=count?count.getAttribute('data-tpl'):'{n} / {t}',i=0;
  function load(k){var im=items[k]&&items[k].querySelector('img[data-src]');if(im){im.src=im.getAttribute('data-src');im.removeAttribute('data-src');}}
  function go(k,smooth){i=Math.max(0,Math.min(items.length-1,k));load(i);load(i+1);
    strip.scrollTo({left:items[i].offsetLeft-strip.offsetLeft,behavior:smooth?'smooth':'auto'});
    if(count)count.textContent=tpl.replace('{n}',i+1).replace('{t}',items.length);
    prev.disabled=i===0;next.disabled=i===items.length-1;}
  [].forEach.call(document.querySelectorAll('[data-look-open]'),function(b){
    b.addEventListener('click',function(e){e.preventDefault();d.showModal();go(0,false);
      if(window.gtag)gtag('event','look_inside_open',{book:document.title});});});
  prev.addEventListener('click',function(){go(i-1,true)});next.addEventListener('click',function(){go(i+1,true)});
  d.querySelector('.look-close').addEventListener('click',function(){d.close()});
  d.addEventListener('click',function(e){if(e.target===d)d.close()});
  d.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){go(i+1,true);e.preventDefault()}if(e.key==='ArrowLeft'){go(i-1,true);e.preventDefault()}});
  var t;strip.addEventListener('scroll',function(){clearTimeout(t);t=setTimeout(function(){
    var w=items[0].offsetWidth||1,k=Math.round(strip.scrollLeft/w);if(k!==i){i=k;load(i);load(i+1);
    if(count)count.textContent=tpl.replace('{n}',i+1).replace('{t}',items.length);prev.disabled=i===0;next.disabled=i===items.length-1;}},80)},{passive:true});
})();
