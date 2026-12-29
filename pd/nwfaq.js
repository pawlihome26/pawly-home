(function(){
var css=`
#v-faq{background:#F7F3EE;color:#2C2A28}
#v-faq .fq-eb{display:block;font-style:italic;font-size:15px;letter-spacing:.04em;color:#C87A4B;margin:18px 0 6px}
#v-faq .fqw{max-width:860px}
#v-faq .fq-tabs{display:flex;gap:6px;margin:26px 0 10px;padding:0;overflow-x:auto;border-bottom:1px solid #E6DED4;scrollbar-width:none;-webkit-overflow-scrolling:touch}
#v-faq .fq-tabs::-webkit-scrollbar{display:none}
#v-faq .fq-tab{flex:0 0 auto;min-height:0;height:auto;margin:0 0 -1px;padding:12px 16px;border:0;border-bottom:2px solid transparent;border-radius:8px 8px 0 0;background:transparent;color:#6F6760;font:inherit;font-size:15px;font-weight:600;cursor:pointer;white-space:nowrap;transition:color .22s ease-out,background .22s ease-out,border-color .22s ease-out}
#v-faq .fq-tab:hover{color:#C87A4B;background:rgba(200,122,75,.06)}
#v-faq .fq-tab.on{color:#C87A4B;border-bottom-color:#C87A4B;background:rgba(200,122,75,.08)}
#v-faq .fq-tab:focus-visible,#v-faq .fq-q:focus-visible{outline:2px solid rgba(200,122,75,.6);outline-offset:2px}
#v-faq .fq-list{margin:0;padding:0;list-style:none}
@keyframes fqin{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
#v-faq .fq-item{border-bottom:1px solid #E6DED4;animation:fqin .3s ease-out both}
#v-faq .fq-item[hidden]{display:none}
#v-faq .fq-q{display:grid;grid-template-columns:44px minmax(0,1fr) 28px;align-items:center;gap:6px;width:100%;min-height:0;height:auto;margin:0;padding:clamp(20px,2.6vw,28px) 4px;border:0;background:transparent;color:#2C2A28;font:inherit;text-align:left;cursor:pointer}
#v-faq .fq-n{font-size:15px;font-weight:300;letter-spacing:.08em;color:#A39A90;font-variant-numeric:tabular-nums;transition:color .22s ease-out}
#v-faq .fq-t{font-size:clamp(16px,1.7vw,19px);font-weight:600;line-height:1.55;transition:color .22s ease-out}
#v-faq .fq-q:hover .fq-t,#v-faq .fq-item.open .fq-t{color:#C87A4B}
#v-faq .fq-item.open .fq-n{color:#C87A4B}
#v-faq .fq-ic{display:flex;align-items:center;justify-content:center;width:28px;height:28px;color:#C87A4B;transition:transform .22s ease-out}
#v-faq .fq-ic svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}
#v-faq .fq-item.open .fq-ic{transform:rotate(45deg)}
#v-faq .fq-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .22s ease-out}
#v-faq .fq-a>div{overflow:hidden;min-height:0}
#v-faq .fq-item.open .fq-a{grid-template-rows:1fr}
#v-faq .fq-a p{margin:0;padding:0 40px 26px 50px;color:#6F6760;line-height:1.9;font-size:15.5px;opacity:0;transform:translateY(-4px);transition:opacity .22s ease-out,transform .22s ease-out}
#v-faq .fq-item.open .fq-a p{opacity:1;transform:none}
#v-faq .fq-end{display:flex;align-items:center;justify-content:space-between;gap:12px 24px;flex-wrap:wrap;margin-top:28px;padding:20px 4px}
#v-faq .fq-end span{color:#6F6760;font-size:15px}
#v-faq .fq-end a{display:inline-flex;align-items:center;gap:6px;color:#B2653A;font-weight:700;font-size:15px;text-decoration:none;border-bottom:1px solid rgba(200,122,75,.5);padding-bottom:2px;transition:color .22s ease-out,gap .22s ease-out}
#v-faq .fq-end a:hover{color:#C87A4B;gap:10px}
@media(max-width:560px){
#v-faq .fq-q{grid-template-columns:34px minmax(0,1fr) 26px}
#v-faq .fq-a p{padding:0 8px 22px 40px}
#v-faq .fq-tab{padding:11px 13px;font-size:14px}
}
@media(prefers-reduced-motion:reduce){#v-faq *{transition:none!important;animation:none!important}}
`;
var st=document.createElement('style');st.id='fq-css';st.textContent=css;document.head.appendChild(st);
function setOpen(it,on){it.classList.toggle('open',on);it.querySelector('.fq-q').setAttribute('aria-expanded',on?'true':'false')}
document.addEventListener('click',function(e){
 var q=e.target.closest&&e.target.closest('#v-faq .fq-q');
 if(q){var it=q.parentNode;setOpen(it,!it.classList.contains('open'));return}
 var t=e.target.closest&&e.target.closest('#v-faq .fq-tab');
 if(t){var c=t.getAttribute('data-c');
  document.querySelectorAll('#v-faq .fq-tab').forEach(function(x){var on=x===t;x.classList.toggle('on',on);x.setAttribute('aria-selected',on?'true':'false')});
  document.querySelectorAll('#v-faq .fq-item').forEach(function(it){var show=c==='all'||it.getAttribute('data-c')===c;it.hidden=!show;if(show){it.style.animation='none';void it.offsetWidth;it.style.animation=''}})}
});
})();
