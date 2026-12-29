(function(){
var IC={
bag:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
truck:'<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
box:'<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.3 7 8.7 5 8.7-5"/>',
clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
shield:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
wifi:'<path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.859a10 10 0 0 1 14 0"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/>',
batt:'<path d="m11 7-3 5h4l-3 5"/><path d="M14.856 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.935"/><path d="M22 14v-4"/><path d="M5.14 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.936"/>',
chev:'<path d="m6 9 6 6 6-6"/>'};
function svg(k,s){return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[k]+'</svg>'}
function css(){if(document.getElementById('nsh-css'))return;var s=document.createElement('style');s.id='nsh-css';
s.textContent='.nsh{margin-top:14px;--o:#D9824F;--b:#886F68;--d:#3D2C2E}'+
'.nsb{display:flex;flex-wrap:wrap;gap:10px 28px;align-items:center;padding:16px 22px;margin:0 0 26px;border-radius:16px;background:rgba(255,255,255,.5);border:1px solid rgba(136,111,104,.16);color:var(--d);font-size:15px;line-height:1.5}'+
'.nsb span{display:inline-flex;align-items:center;gap:9px}.nsb svg{color:var(--o);flex:none}.nsb em{font-style:normal;color:var(--b);font-size:13px}'+
'.nsf{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 20px}.nsf button{min-height:0;height:auto;font:inherit;font-size:14px;font-weight:600;padding:8px 18px;border-radius:999px;border:1px solid rgba(136,111,104,.28);background:transparent;color:var(--d);cursor:pointer;transition:background .22s ease-out,color .22s ease-out,border-color .22s ease-out}.nsf button:hover{background:rgba(136,111,104,.1)}.nsf button.on{background:var(--d);border-color:var(--d);color:#F3E9DC}'+
'#shipBody .tblw{border-radius:16px;overflow-x:auto;-webkit-overflow-scrolling:touch;border:1px solid rgba(136,111,104,.16);background:rgba(255,255,255,.4)}#shipBody .stbl{border:0;border-collapse:collapse;width:100%;min-width:520px}#shipBody .stbl th{background:rgba(136,111,104,.08)}#shipBody .stbl th,#shipBody .stbl td{border:0;border-bottom:1px solid rgba(136,111,104,.14)}#shipBody .stbl tr:last-child td{border-bottom:0}'+
'.nsg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;align-items:stretch}'+
'.nst{display:flex;flex-direction:column;box-sizing:border-box;min-width:0;padding:clamp(20px,2.4vw,28px);border-radius:16px;background:rgba(255,255,255,.55);border:1px solid rgba(136,111,104,.16);transition:opacity .25s ease-out,transform .25s ease-out,box-shadow .25s ease-out,border-color .25s ease-out}'+
'.nst:hover{box-shadow:0 12px 32px rgba(61,44,46,.1)}'+
'.nst .nh{display:flex;align-items:center;gap:14px;margin-bottom:6px}.nst .ni{display:grid;place-items:center;width:44px;height:44px;border-radius:13px;color:#fff;flex:none}'+
'.nst .nk{display:block;font-size:11px;letter-spacing:.24em;color:var(--b);font-weight:700}.nst h4{margin:2px 0 0;font-size:18px;color:var(--d);line-height:1.35}'+
'.nst .nc{display:flex;flex-direction:row;align-items:flex-start;align-content:flex-start;flex-wrap:wrap;gap:8px;margin:16px 0 18px}.nst .nc a{display:inline-block;font-size:14px;line-height:1.4;padding:6px 12px;border-radius:12px;background:#F3E9DC;color:var(--d);text-decoration:none;transition:background .2s ease-out}.nst .nc a:hover{background:#EADCC9;text-decoration:underline}'+
'.nst .nn{margin:auto 0 0;padding-top:14px;border-top:1px dashed rgba(136,111,104,.3);font-size:13px;line-height:1.7;color:var(--b)}'+
'.nsw[data-f=cvs] .nst:not(.A),.nsw[data-f=home] .nst.A{opacity:.38;transform:scale(.985)}.nsw[data-f=cvs] .nst.A,.nsw[data-f=home] .nst:not(.A){border-color:rgba(217,130,79,.7);box-shadow:0 12px 32px rgba(217,130,79,.18)}'+
'.ncg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;align-items:start}'+
'.ncc{box-sizing:border-box;min-width:0;border-radius:16px;background:rgba(255,255,255,.55);border:1px solid rgba(136,111,104,.16);padding:clamp(20px,2.4vw,28px);transition:box-shadow .22s ease-out,transform .22s ease-out}.ncc:hover{transform:translateY(-3px);box-shadow:0 14px 34px rgba(61,44,46,.1)}'+
'.ncc .ci{color:var(--o);display:block;margin-bottom:14px}.ncc .cd{font-family:Georgia,"Times New Roman",serif;font-weight:400;font-size:clamp(28px,3vw,36px);color:var(--d);line-height:1.1;margin:0}.ncc .cd:after{content:"";display:block;width:28px;height:2px;background:var(--o);margin-top:10px}'+
'.ncc b{display:block;margin:14px 0 4px;color:var(--d);font-size:16px}.ncc .cs{margin:0;color:var(--b);font-size:14px;line-height:1.7}'+
'.ncc button.ct{min-height:0;height:auto;margin-top:14px;font:inherit;font-size:13px;font-weight:700;color:var(--b);background:none;border:0;padding:4px 0;cursor:pointer;display:inline-flex;align-items:center;gap:6px}.ncc button.ct:hover{color:var(--d);text-decoration:underline}.ncc button.ct svg{transition:transform .22s ease-out}.ncc.open button.ct svg{transform:rotate(180deg)}'+
'.ncc .cx{display:grid;grid-template-rows:0fr;transition:grid-template-rows .22s ease-out}.ncc.open .cx{grid-template-rows:1fr}.ncc .cx>div{overflow:hidden;min-height:0}'+
'.ncc ul{margin:12px 0 0;padding:14px 0 0 18px;border-top:1px dashed rgba(136,111,104,.3);color:#5E4F4B;font-size:14px;line-height:1.75}.ncc ul li{margin-bottom:4px}.ncc .cm{display:inline-block;margin:10px 0 4px;font-size:13px;font-weight:700;color:var(--o);text-decoration:none}.ncc .cm:hover{text-decoration:underline}'+
'@media(max-width:860px){.nsg,.ncg{grid-template-columns:minmax(0,1fr)}}';
document.head.appendChild(s)}
var TI={A:{k:'TIER A',t:'超商取貨或宅配',ic:'bag',c:'#E0966A',n:'符合超商包裹尺寸與重量上限，可任選超商取貨或宅配到府。'},B:{k:'TIER B',t:'限黑貓宅急便（僅宅配）',ic:'truck',c:'#B5665A',n:'超過超商上限：最長邊 &gt; 45 cm 或三邊合計 &gt; 105 cm／10 kg。'},C:{k:'TIER C',t:'大型商品宅配・新竹物流',ic:'box',c:'#8C6F63',n:'三邊合計 &gt; 150 cm，改由新竹物流配送。'}};
var CERT=[{c:'ISTA',ic:'box',t:'摔落與震動測試',s:'出廠前一律通過 ISTA 3A／1A 測試，模擬長途運送中的碰撞與震動。',l:['模擬宅配與長途運送中的跌落、衝擊與振動','以實際出貨包裝進行測試，檢視產品與外盒是否完好','通過測試後才進入出貨流程']},
{c:'FCC',ic:'wifi',t:'無線規格認證',s:'已取得 FCC ID，符合美國對無線電子產品的規範。',l:['無線射頻與電磁干擾須符合美國 FCC 規範','已取得 FCC ID，涵蓋具無線連線功能的商品','連線穩定，不干擾家中其他設備']},
{c:'UN38.3',ic:'batt',t:'電池運輸認證',s:'電池通過 UN38.3 測試，確保海運與空運過程的安全。',l:['依聯合國《試驗和標準手冊》第 38.3 節檢測鋰電池','項目涵蓋高度模擬、溫度循環、振動、衝擊、外部短路、過充與強制放電等','海運、空運皆可合規運送']}];
function page(P,shipT,c,money){css();var g={s:[],m:[],b:[]};P.forEach(function(p){g[shipT(p.id)].push(p)});
function chips(a){return a.map(function(p){return '<a href="#p-'+p.id+'" title="'+p.name+'">'+p.name.replace(/^AI (智能)?/,'')+'</a>'}).join('')}
function tier(k,a){var x=TI[k];return '<div class="nst '+k+'"><div class="nh"><span class="ni" style="background:'+x.c+'">'+svg(x.ic,22)+'</span><div><span class="nk">'+x.k+'</span><h4>'+x.t+'</h4></div></div><div class="nc">'+chips(a)+'</div><p class="nn">'+x.n+'</p></div>'}
var bar='<div class="nsh"><div class="nsb"><span>'+svg('clock',18)+'1–2 個工作天出貨</span><span>'+svg('pin',18)+'目前僅配送臺灣本島 <em>（離島請聯繫客服）</em></span><span>'+svg('box',18)+'超商單箱上限 '+money(c.cvsMaxVal)+' <em>（多件自動判斷）</em></span></div></div>';
var tbl='<div class="tblw"><table class="stbl"><thead><tr><th>配送方式</th><th>運費</th><th>免運</th><th>到貨時間</th></tr></thead><tbody>'+
'<tr><td><b>超商取貨</b><br><small>7-11、全家</small></td><td>'+money(c.cvsFee)+'</td><td>滿 '+money(c.cvsFree)+'</td><td>寄出後約 2 天到店，7 天內取貨</td></tr>'+
'<tr><td><b>宅配到府</b><br><small>黑貓宅急便</small></td><td>'+money(c.homeFee)+'</td><td>滿 '+money(c.homeFree)+'</td><td>多數地區寄出隔天送達</td></tr>'+
'<tr><td><b>大型商品宅配</b><br><small>新竹物流</small></td><td>每台 '+money(c.bigFee)+'</td><td>不適用</td><td>寄出後 1–2 天，物流會先聯絡</td></tr></tbody></table></div>';
return bar+tbl+'<p class="sub2">哪些商品能用哪種方式</p><div class="nsh nsw" data-f="all"><div class="nsf" role="group" aria-label="快速篩選"><button type="button" class="on" data-nf="all" aria-pressed="true">全部</button><button type="button" data-nf="cvs" aria-pressed="false">超商可取</button><button type="button" data-nf="home" aria-pressed="false">僅限宅配</button></div><div class="nsg">'+tier('A',g.s)+tier('B',g.m)+tier('C',g.b)+'</div></div>'}
function cert(){css();var el=document.getElementById('shipCert');if(!el)return;el.innerHTML='<div class="nsh"><div class="ncg">'+CERT.map(function(x,i){return '<div class="ncc" id="ncc'+i+'"><span class="ci">'+svg(x.ic,28)+'</span><h4 class="cd">'+x.c+'</h4><b>'+x.t+'</b><p class="cs">'+x.s+'</p><button type="button" class="ct" aria-expanded="false" aria-controls="ncx'+i+'"><span>查看檢驗重點</span>'+svg('chev',16)+'</button><div class="cx" id="ncx'+i+'"><div><ul>'+x.l.map(function(l){return '<li>'+l+'</li>'}).join('')+'</ul><a class="cm" href="mailto:pawlyhome16@gmail.com?subject=%E7%B4%A2%E5%8F%96%E6%AA%A2%E9%A9%97%E6%91%98%E8%A6%81">向客服索取檢驗摘要 →</a></div></div></div>'}).join('')+'</div></div>'}
document.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;var f=t.closest('[data-nf]');if(f){var w=f.closest('.nsw');w.setAttribute('data-f',f.getAttribute('data-nf'));[].forEach.call(w.querySelectorAll('[data-nf]'),function(b){var on=b===f;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false')});return}
var c=t.closest('.ncc .ct');if(c){var k=c.closest('.ncc'),o=k.classList.toggle('open');c.setAttribute('aria-expanded',o?'true':'false')}});
window.nwShip={page:page,cert:cert};if(location.hash==='#shipping')setTimeout(function(){window.dispatchEvent(new Event('hashchange'))},0);
})();
