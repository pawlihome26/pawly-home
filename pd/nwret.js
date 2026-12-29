(function(){
var css=`
#v-returns{background:#F7F3EE;color:#2C2A28}
#v-returns .rtw{--ra:#C87A4B;--rb:#E6DED4;--rp:#F7F3EE;--g:clamp(20px,2.6vw,36px)}
#v-returns .rt-eb{display:block;font-style:italic;font-size:15px;letter-spacing:.04em;color:#C87A4B;margin:18px 0 6px}
#v-returns .rt-lead{color:#6F6760;max-width:40em;margin:14px 0 0;line-height:1.85}
#v-returns .rt-lab{margin:clamp(36px,5vw,60px) 0 22px;font-size:13px;font-weight:700;letter-spacing:.2em;color:#8A8178}
#v-returns .rt-flow{position:relative;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--g);align-items:start;margin:0;padding:0;list-style:none}
#v-returns .rt-flow::before,#v-returns .rt-flow::after{content:"";position:absolute;top:22px;left:calc((100% - 2*var(--g))/6);right:calc((100% - 2*var(--g))/6);height:2px;margin-top:-1px;border-radius:2px;background:rgba(200,122,75,.28)}
#v-returns .rt-flow::after{background:#C87A4B;transform-origin:left;animation:rtdraw 1.1s .15s ease-out both}
@keyframes rtdraw{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes rtup{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
#v-returns .rt-step{position:relative;z-index:1;outline:none;animation:rtup .6s ease-out both}
#v-returns .rt-step:nth-child(2){animation-delay:.1s}#v-returns .rt-step:nth-child(3){animation-delay:.2s}
#v-returns .rt-node{position:relative;display:flex;justify-content:center;height:44px;margin-bottom:18px}
#v-returns .rt-node:after{content:"";position:absolute;top:50%;right:calc(var(--g)/-2 - 5px);width:9px;height:9px;border:solid #C87A4B;border-width:2px 2px 0 0;transform:translateY(-50%) rotate(45deg)}
#v-returns .rt-step:last-child .rt-node:after{display:none}
#v-returns .rt-badge{display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;background:var(--rp);border:1.5px solid #C87A4B;color:#C87A4B;font-size:15px;font-weight:600;letter-spacing:.04em;transition:background .22s ease-out,color .22s ease-out,transform .22s ease-out}
#v-returns .rt-card{box-sizing:border-box;background:rgba(255,255,255,.72);border:1px solid var(--rb);border-radius:16px;padding:clamp(22px,2.4vw,30px);cursor:pointer;transition:transform .22s ease-out,box-shadow .22s ease-out,border-color .22s ease-out}
#v-returns .rt-card h3{margin:0 0 10px;font-size:clamp(18px,1.7vw,21px);line-height:1.4;font-weight:700;color:#2C2A28}
#v-returns .rt-card p{margin:0;color:#6F6760;line-height:1.85;font-size:15px}
#v-returns .rt-hint{display:inline-flex;align-items:center;gap:6px;margin-top:16px;font-size:13px;font-weight:600;color:#C87A4B}
#v-returns .rt-hint:after{content:"+";font-size:16px;line-height:1;transition:transform .22s ease-out}
#v-returns .rt-step.open .rt-hint:after{content:"−"}
#v-returns .rt-more{display:grid;grid-template-rows:0fr;transition:grid-template-rows .22s ease-out}
#v-returns .rt-more>div{overflow:hidden;min-height:0}
#v-returns .rt-more h4{margin:18px 0 10px;padding-top:16px;border-top:1px dashed var(--rb);font-size:12px;letter-spacing:.14em;color:#8A8178;font-weight:700}
#v-returns .rt-chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}
#v-returns .rt-chip{display:inline-block;padding:5px 12px;border-radius:999px;background:rgba(200,122,75,.1);color:#9A5A33;font-size:13px;font-weight:600;line-height:1.5}
#v-returns .rt-note{font-size:13.5px!important;color:#8A8178!important;line-height:1.7!important}
#v-returns .rt-step.open .rt-more{grid-template-rows:1fr}
#v-returns .rt-step.open .rt-card,#v-returns .rt-step:focus-visible .rt-card{transform:translateY(-5px);border-color:rgba(200,122,75,.55);box-shadow:0 14px 34px rgba(44,42,40,.09)}
#v-returns .rt-step.open .rt-badge,#v-returns .rt-step:focus-visible .rt-badge{background:#C87A4B;color:#fff;transform:scale(1.06)}
@media (hover:hover){
#v-returns .rt-step:hover .rt-more{grid-template-rows:1fr}
#v-returns .rt-step:hover .rt-card{transform:translateY(-5px);border-color:rgba(200,122,75,.55);box-shadow:0 14px 34px rgba(44,42,40,.09)}
#v-returns .rt-step:hover .rt-badge{background:#C87A4B;color:#fff;transform:scale(1.06)}
}
#v-returns .rt-banner{display:flex;align-items:center;justify-content:space-between;gap:20px 32px;flex-wrap:wrap;margin:clamp(40px,6vw,72px) 0 8px;padding:clamp(22px,3vw,34px) clamp(22px,3vw,40px);border-radius:14px;border-left:4px solid #C87A4B;background:linear-gradient(90deg,rgba(200,122,75,.12),rgba(200,122,75,.03))}
#v-returns .rt-banner p{flex:1 1 360px;margin:0;font-size:clamp(17px,1.9vw,23px);line-height:1.75;font-weight:500;color:#2C2A28}
#v-returns .rt-acts{display:flex;align-items:center;gap:18px;flex-wrap:wrap}
#v-returns .rt-btn{display:inline-block;padding:11px 22px;border-radius:999px;border:1px solid #C87A4B;color:#B2653A;font-weight:700;font-size:15px;text-decoration:none;transition:background .22s ease-out,color .22s ease-out}
#v-returns .rt-btn:hover{background:#C87A4B;color:#fff}
#v-returns .rt-lnk{font-size:14px;color:#6F6760;text-decoration:underline;text-underline-offset:4px;text-decoration-color:rgba(200,122,75,.5)}
#v-returns .rt-lnk:hover{color:#C87A4B}
@media(max-width:760px){
#v-returns .rt-flow{grid-template-columns:minmax(0,1fr);gap:18px}
#v-returns .rt-flow::before,#v-returns .rt-flow::after{display:none}
#v-returns .rt-step:not(:last-child):before{content:"";position:absolute;left:21px;top:44px;bottom:-18px;width:2px;background:#C87A4B}
#v-returns .rt-step{display:grid;grid-template-columns:44px minmax(0,1fr);gap:14px}
#v-returns .rt-node{height:44px;margin:0;justify-content:flex-start}
#v-returns .rt-node:after{display:none}
}
@media(prefers-reduced-motion:reduce){#v-returns .rt-flow::after,#v-returns .rt-step{animation:none}#v-returns .rtw *{transition:none!important}}
`;
var st=document.createElement('style');st.id='rt-css';st.textContent=css;document.head.appendChild(st);
function tog(el){var on=!el.classList.contains('open');
 document.querySelectorAll('#v-returns .rt-step.open').forEach(function(x){x.classList.remove('open');x.setAttribute('aria-expanded','false')});
 if(on){el.classList.add('open');el.setAttribute('aria-expanded','true')}}
document.addEventListener('click',function(e){var s=e.target.closest&&e.target.closest('#v-returns .rt-step');if(s&&!e.target.closest('a'))tog(s)});
document.addEventListener('keydown',function(e){if(e.key!=='Enter'&&e.key!==' ')return;var s=e.target.closest&&e.target.closest('#v-returns .rt-step');if(s&&e.target===s){e.preventDefault();tog(s)}});
})();
