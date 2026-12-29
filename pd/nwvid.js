(function(){
var sec=document.getElementById('tech');if(!sec)return;
var v=sec.querySelector('video'),btn=sec.querySelector('.bgm');if(!v)return;
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,shown=false,tm=0;
function label(){if(!btn)return;btn.textContent=v.paused?'播放影片':(v.muted?'開啟聲音':'關閉聲音')}
function play(){var p=v.play();if(p&&p.catch)p.catch(function(){});label()}
v.addEventListener('play',label);v.addEventListener('pause',label);
if(btn)btn.addEventListener('click',function(){if(v.paused){play();return}v.muted=!v.muted;label()});
if(!('IntersectionObserver' in window)){sec.classList.add('show','von');if(!reduce)play();return}
new IntersectionObserver(function(es){es.forEach(function(e){
 if(e.isIntersecting){
  if(!shown){shown=true;sec.classList.add('show');tm=setTimeout(function(){sec.classList.add('von');if(!reduce)play()},1000)}
  else if(!reduce&&v.paused&&!v.dataset.user)play();
 }else{clearTimeout(tm);if(!v.paused){v.pause()}}
})},{threshold:.55}).observe(sec);
label();
})();
