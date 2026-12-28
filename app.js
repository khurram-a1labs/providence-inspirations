/* State, routing, search, filters and events */
let mode='sale';
let S={f:DEF(),hb:{...DEF(),rent:false},form:{},budget:1700};
let saved=[];try{saved=(JSON.parse(localStorage.getItem('pe-saved'))||[]).filter(getM)}catch{}
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth';

/* ---- plain-language search: "kubota skid steer under $85k with low hours" becomes filters; other words stay as keywords ---- */
const WT=[['wheel-loaders','wheel loaders?|front end loaders?|payloaders?'],['loader-backhoes','loader backhoes?|backhoe loaders?|back ?hoes?'],['skid-steers','(compact )?track loaders?|(track )?skid ?steers?( loaders?)?|skid loaders?|ctls?'],['excavators','excavators?|diggers?|track ?hoes?'],['dozers','(bull)?dozers?'],['tractors','tractors?'],['telehandlers','tele ?handlers?|fork ?lifts?'],['compactors','compactors?|rollers?'],['trucks','dump trucks?|trucks?'],['trailers','trailers?'],['atvs-utvs','atvs?|utvs?|side by sides?'],['lifts','scissor lifts?|lifts?'],['lawn-mowers','(lawn ?|zero turn )?mowers?'],['attachments','attachments?|grapples?|mulchers?']];
const WB=[['caterpillar','caterpillar|cat'],['john-deere','john deere|deere|jd'],['kubota','kubota'],['bobcat','bobcat'],['case','case'],['new-holland','new holland'],['takeuchi','takeuchi'],['asv','asv'],['komatsu','komatsu'],['jcb','jcb'],['genie','genie'],['jlg','jlg'],['peterbilt','peterbilt'],['trail-king','trail ?king']];
const parse=raw=>{const f=DEF();let q=' '+raw.toLowerCase().replace(/[“”"?!]/g,'').replace(/(\d),(\d)/g,'$1$2').replace(/\s+/g,' ')+' ',rent=false;
 const take=(re,fn)=>{q=q.replace(re,(...a)=>{fn(...a);return ' '})},n=(d,k)=>+d*(k?1000:1);
 take(/\b(for rent|to rent|rentals?|renting|rent)\b/g,()=>rent=true);
 take(/\b(?:under|below|less than|max(?:imum)?|up to|within|<) ?\$?([\d.]+) ?(k)? ?(?:(hours?|hrs?|h)\b|((?:\/|a |per )?(?:month|mo)\b))?/g,(_,d,k,h,m)=>{const v=n(d,k);if(h)f.hmax=v;else if(m)f.pay=v;else f.pmax=v});
 take(/\b(20\d\d)( ?\+| (?:or|and) (?:newer|later|up))/g,(_,y)=>f.ymin=+y);take(/\b(?:newer than|after) (20\d\d)/g,(_,y)=>f.ymin=+y+1);take(/\bsince (20\d\d)/g,(_,y)=>f.ymin=+y);
 take(/\blow(?:est)?[ -](?:hours?|hrs?)\b/g,()=>f.hmax=f.hmax||1000);take(/\b(cheap(?:est)?|lowest price|affordable)\b/g,()=>f.sort='lo');take(/\bnewest\b/g,()=>f.sort='yr');
 WT.forEach(([k,w])=>take(new RegExp(`\\b(?:${w})\\b`,'g'),()=>{if(!f.t.includes(k))f.t.push(k)}));
 WB.forEach(([k,w])=>take(new RegExp(`\\b(?:${w})\\b`,'g'),()=>{if(!f.b.includes(k))f.b.push(k)}));
 f.q=q.replace(/\b(a|an|the|with|and|or|in|on|of|for|to|me|my|i|we|need|want|show|find|get|looking|used|sale|buy|machines?|equipment|something|any|that|has|have|is|under|price|priced|dollars|please|good|stock|number)\b/g,' ').replace(/[^\w.\- ]/g,' ').replace(/\s+/g,' ').trim();
 return {f,rent}};
const says=(f,rent)=>[...(rent?['For rent']:[]),...f.t.map(tName),...f.b.map(bName),...(f.pmax?['Under '+usd(f.pmax)]:[]),...(f.pay?[`Up to ${usd(f.pay)}/mo`]:[]),...(f.rate?[`Up to ${usd(f.rate)}/day`]:[]),...(f.hmax?[`Under ${num(f.hmax)} hrs`]:[]),...(f.ymin?[f.ymin+' or newer']:[]),...(f.q?[`“${f.q}”`]:[])];
/* ---- search panel: machines show as soon as a search field is focused ---- */
const REC=['Skid steer under $75,000','Low hours','Kubota for rent','2024 or newer','Dozer','Enclosed cab, high flow'];
const boxOf=e=>e.closest('.sw');
/* what the visitor has asked for: the words typed, plus the banner's own choices */
const asked=w=>{const home=/^(sw|hs1)$/.test(w.id),r=parse($(home?'#hq':'.sq',home?document:w).value);if(home){const h=S.hb,f=r.f;if(h.t.length)f.t=h.t;if(h.b.length)f.b=h.b;if(h.pmax||h.pay||h.rate){f.pmax=h.pmax;f.pay=h.pay;f.rate=h.rate}r.rent=r.rent||h.rent}return r};
function panel(w){const inp=$('.sq',w),p=$('.sp',w),q=inp.value.trim(),{f,rent}=asked(w),r=(rent?RENT:SALE).filter(m=>hit(m,f));if(SORT[f.sort])r.sort(SORT[f.sort]);
 const li=m=>`<li><a href="#${rent?'rent':'machine'}--${m.id}"><img src="${pic(m)}" alt=""><b>${ttl(m)}</b></a></li>`;
 const tries=`<h2>Try searching for</h2><ul class="sr">${REC.map(c=>`<li><button type="button" data-try="${esc(c)}">${c}</button></li>`).join('')}</ul>`,got=says(f,rent);
 p.innerHTML=q?`${got.length?`<ul class="got" aria-label="Your search">${got.map(g=>`<li>${esc(g)}</li>`).join('')}</ul>`:''}${r.length?`<h2>${r.length} ${r.length===1?'match':'matches'} in the yard</h2><ul class="si">${r.slice(0,8).map(li).join('')}</ul><button class="btn out full" data-all>See ${r.length===1?'this machine':`all ${r.length} machines`}</button>`:`<p>Nothing in the yard matches that today. <a href="#contact--find">Ask us to find it for you</a>, or try one of these.</p>${tries}`}`
 :`<h2>In the yard now</h2><ul class="si top">${FEATURED.slice(0,6).map(li).join('')}</ul>${tries}`}
function openPanel(w){const p=$('.sp',w);if(!p.hidden)return;closePanel();panel(w);let y=0;if(w.id==='sw'){const r=w.getBoundingClientRect(),need=Math.min(400,innerHeight*.55);if(innerHeight-r.bottom<need){y=Math.max(0,Math.min(r.top-$('header.top').offsetHeight-16,need-(innerHeight-r.bottom)));if(y)scrollBy({top:y,behavior:calm()})}}
 p.hidden=false;p.scrollTop=0;p.style.maxHeight=Math.max(220,innerHeight-w.getBoundingClientRect().bottom+(w.id==='sw'?y:0)-26)+'px';document.body.classList.add('searching');w.classList.add('on');$('.sq',w).setAttribute('aria-expanded',true)}
function closePanel(){$$('.sw.on').forEach(w=>{$('.sp',w).hidden=true;w.classList.remove('on');$('.sq',w).setAttribute('aria-expanded',false)});document.body.classList.remove('searching')}
document.addEventListener('focusin',e=>{const w=boxOf(e.target);if(e.target.matches('.sq'))openPanel(w);else if(!e.target.closest('.sp,.clr,.search .btn'))closePanel()});
document.addEventListener('pointerdown',e=>{const w=boxOf(e.target);if(e.target.matches('.sq'))openPanel(w);else if(!e.target.closest('.sp,.clr'))closePanel()});
/* ---- filters and results ---- */
const val=m=>mode==='rent'?m.r[0]:m.p,far=m=>m.h??1e9;
const SORT={new:null,hi:(a,b)=>val(b)-val(a),lo:(a,b)=>val(a)-val(b),hr:(a,b)=>far(a)-far(b),yr:(a,b)=>b.y-a.y,yo:(a,b)=>a.y-b.y,mk:(a,b)=>a.n.localeCompare(b.n)};
const NUMS=['pmin','pmax','pay','rate','ymin','ymax','hmin','hmax','hpmin','hpmax','wmin','wmax'],LISTS=['t','sub','b','md','cond','dr','ft'];
const span=(a,b,f,u='')=>a&&b?`${f(a)} to ${f(b)}${u}`:a?`${f(a)}${u} or more`:`Up to ${f(b)}${u}`;
const active=f=>[...f.t.map(k=>['t',k,tName(k)]),...f.sub.map(k=>['sub',k,subName(...k.split('/'))]),...f.b.map(k=>['b',k,bName(k)]),...f.md.map(k=>['md',k,M.find(m=>m.b+'/'+m.ms===k)?.md||k]),...(f.q?[['q','',`“${f.q}”`]]:[]),...(f.pmin||f.pmax?[['pmin pmax','',span(f.pmin,f.pmax,usd)]]:[]),...(f.pay?[['pay','',`Up to ${usd(f.pay)}/mo`]]:[]),...(f.rate?[['rate','',`Up to ${usd(f.rate)} a day`]]:[]),...(f.ymin||f.ymax?[['ymin ymax','',f.ymin&&f.ymax?`${f.ymin} to ${f.ymax}`:f.ymin?f.ymin+' and newer':f.ymax+' and older']]:[]),...(f.hmin||f.hmax?[['hmin hmax','',span(f.hmin,f.hmax,num,' hrs')]]:[]),...(f.hpmin||f.hpmax?[['hpmin hpmax','',span(f.hpmin,f.hpmax,num,' hp')]]:[]),...(f.wmin||f.wmax?[['wmin wmax','',span(f.wmin,f.wmax,num,' lb')]]:[]),...f.dr.map(k=>['dr',k,k==='tracks'?'Tracks':'Wheels']),...f.cond.map(k=>['cond',k,k]),...f.ft.map(k=>['ft',k,FEATS.find(x=>x[0]===k)[1]])];
const near=f=>[...pool()].sort((a,b)=>f.t.includes(b.t)-f.t.includes(a.t)||f.b.includes(b.b)-f.b.includes(a.b)||a.listed-b.listed).slice(0,3);
function list(first){const el=$('#list');if(!el)return;const f=S.f,rent=mode==='rent',nm=names(f);let kw=f;
 if(f.q){const p=parse(f.q).f;kw={...f,q:p.q,pmax:f.pmax||p.pmax,pay:f.pay||p.pay,hmax:f.hmax||p.hmax,ymin:f.ymin||p.ymin,t:f.t.length?f.t:p.t,b:f.b.length?f.b:p.b}}
 const r=pool().filter(m=>hit(m,kw)).sort(SORT[f.sort]||((a,b)=>a.listed-b.listed)),A=active(f),n=r.length;
 $('#ih1').textContent=nm.h;$('#icr').innerHTML=crumb(nm.c);document.title=nm.h+' | Providence Equipment';
 $('#count').textContent=`${n} ${n===1?'machine':'machines'} for ${mode}`;$('#fshow').textContent=n===1?'Show 1 machine':`Show ${n} machines`;
 $('#pills').innerHTML=A.map(a=>`<button data-un="${a[0]}" data-v="${a[1]}" aria-label="Remove filter ${esc(a[2])}">${esc(a[2])}${ic('x')}</button>`).join('')+(A.length>1?'<button data-clear>Clear all</button>':'');
 const need=rent?'Rentals':f.t.length&&f.t.every(t=>cat(t).g==='Farm and ranch')?'Tractors and ag':'Construction',cards=r.map(m=>card(m,rent)),tileA=`<li class="alertc">${ic('bell')}<h3>First look at new ${nm.noun}</h3><p>We will email or text you when a match arrives. Unsubscribe anytime.</p><button class="btn" data-alerts="${need}">Create an alert</button></li>`;
 if(n)cards.splice(Math.min(5,n),0,tileA);
 el.innerHTML=n?`<ul class="grid">${cards.join('')}</ul>${rent?'':`<p class="fine" style="margin-top:24px">${FIN}</p>`}`:`<div class="empty"><h2>No matches in the yard today</h2><p>Tell us what you need and we will search our network for it, or get an alert when one arrives.</p><div class="row"><a class="btn pri" href="#contact--find">Find it for me</a><button class="btn out" data-alerts="${need}">Alert me</button><button class="btn out" data-clear>Clear filters</button></div></div><h2 class="alt-h">In the yard now</h2><ul class="grid">${near(kw).map(m=>card(m,rent)).join('')}</ul>`;
 /* models follow the chosen manufacturers */
 const mb=f.b.length?f.b:[];$('#f-md').innerHTML=mb.length?mb.map(b=>`<p class="mdh">${bName(b)}</p>`+[...new Map(pool().filter(m=>m.b===b&&(!f.t.length||f.t.includes(m.t))).map(m=>[m.ms,m])).values()].map(m=>ck('md',b+'/'+m.ms,m.md)).join('')).join(''):'<p>Choose a manufacturer to see its models.</p>';
 $$('#fil [data-f]').forEach(c=>{const k=c.dataset.f,v=c.value;c.checked=f[k].includes(v);const by={t:m=>m.t===v,sub:m=>m.t+'/'+m.sub===v,b:m=>m.b===v,md:m=>m.b+'/'+m.ms===v,cond:m=>m.cond===v,dr:m=>m.dr===v,ft:m=>m.ft.includes(v)}[k],q=pool().filter(m=>hit(m,kw,k==='sub'?'t':k)&&by(m)).length;c.parentNode.lastChild.textContent=q||0;c.parentNode.classList.toggle('z',!q&&!c.checked)});
 $$('#fil [data-sb]').forEach(d=>d.hidden=!f.t.includes(d.dataset.sb));
 $$('#fil [data-n]').forEach(s=>{const v=f[s.dataset.n];if(v&&![...s.options].some(o=>+o.value===v))s.insertAdjacentHTML('beforeend',op(v,/^(p|r)/.test(s.dataset.n)?usd(v):num(v)));s.value=v||'';sync(s)});
 const G2={t:['t','sub'],b:['b'],md:['md'],p:['pmin','pmax','pay'],y:['ymin','ymax'],h:['hmin','hmax'],hp:['hpmin','hpmax'],w:['wmin','wmax'],dr:['dr'],cond:['cond'],ft:['ft']};
 $$('#fil .fg').forEach(d=>{const c=G2[d.dataset.fg].reduce((s,k)=>s+(Array.isArray(f[k])?f[k].length:f[k]?1:0),0),e=$('em',d);e.hidden=!c;e.textContent=c;if(first===true&&c)d.open=true});if(first!==true&&f.b.length&&!list.md)$('[data-fg=md]').open=list.md=true;
 const q=$('#fb-q');if(document.activeElement!==q)q.value=f.q;$('.ft1 [data-clear]').hidden=!A.length;
 /* keep the address in step with category, type, manufacturer and model */
 if(first!==true){const u=nm.url;if(location.hash!==u)try{history.replaceState(null,'',u);last=lastInv=u.slice(1)}catch{}}}

/* ---- home: shop by monthly payment. Most machines sit between $1,400 and $1,700 a month, so that range gets half of the slider ---- */
const toPay=v=>v<=12?Math.round((400+v*83.4)/10)*10:v<=62?Math.round((1400+(v-12)*6)/10)*10:Math.round((1700+(v-62)*80.3)/50)*50;
const toPos=p=>Math.round(p<=1400?(p-400)/83.4:p<=1700?12+(p-1400)/6:62+(p-1700)/80.3);
let bwas=0;
function runBudget(){const e=$('#budget');if(!e)return;const v=+e.value,r=$('.ride'),fit=SALE.filter(m=>est(m.p)<=toPay(v)).sort((a,b)=>b.p-a.p),best=fit[0],n=fit.length,c=$('#bcar'),src=best&&cutOf(best.t);S.budget=toPay(v);fill(e);r.style.setProperty('--at',v/100);
 if(v!==bwas)c.classList.toggle('back',v<bwas);bwas=v;if(src&&c.getAttribute('src')!==src){c.src=src;c.style.animation='none';void c.offsetWidth;c.style.animation=''}r.classList.toggle('none',!best);
 e.setAttribute('aria-valuetext',`${usd(S.budget)} a month, ${n} machines fit`);$('#bval').textContent=usd(S.budget);$('#bfit').textContent=n;$$('.fits a').forEach(a=>{const off=+a.dataset.pay>S.budget;a.classList.toggle('off',off);a.classList.toggle('pick',!!best&&a.hash==='#machine--'+best.id)});
 $('#bbest').innerHTML=best?`Most machine for that: <a href="#machine--${best.id}">${ttl(best)}</a>`:'Slide up a little to reach the first machine.';
 $('#bgo').textContent=n===1?'See 1 machine':`See ${n} machines`;$('#bgo').disabled=!n}

/* ---- machine page: photos change every 5 seconds, wait while the visitor hovers, touches or reads, and can be paused ---- */
let slideT,slide=null;
function slideshow(){clearTimeout(slideT);slide=null;const p=$('#pic'),r=$('#g1');if(!p||r.children.length<2)return;const n=r.children.length;let paused=still(),hold=false;
 const at=()=>Math.round(r.scrollLeft/r.clientWidth),go2=i=>r.scrollTo({left:((i+n)%n)*r.clientWidth,behavior:calm()});
 const tick=()=>{clearTimeout(slideT);p.classList.remove('run');if(!p.isConnected||paused||hold||document.hidden||$('dialog[open]')||p.classList.contains('walking')||scrollY>p.offsetTop+p.offsetHeight)return;void p.offsetWidth;p.classList.add('run');slideT=setTimeout(()=>{if(p.isConnected)go2(at()+1)},5000)};
 const label=()=>{const b=$('#pp');b.innerHTML=ic(paused?'play':'pause');b.setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow')};
 slide={step:d=>go2(at()+d),toggle:()=>{paused=!paused;hold=false;label();tick()},at,tick};show.tick=tick;
 p.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hold=true;tick()}});p.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){hold=false;tick()}});p.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible')){hold=true;tick()}});p.addEventListener('focusout',()=>{hold=false;tick()});
 r.addEventListener('touchstart',()=>{hold=true;tick()},{passive:true});r.addEventListener('touchend',()=>setTimeout(()=>{hold=false;tick()},2500),{passive:true});$('#media').addEventListener('close',()=>{document.body.style.overflow='';tick()});label();tick()}
document.addEventListener('visibilitychange',()=>slide?.tick());

/* ---- router ---- */
let last,lastInv;
const SPECIAL={'under-75k':f=>f.pmax=75000,'low-hours':f=>f.hmax=1000,clearance:f=>f.ft=['clearance'],warranty:f=>f.ft=['warranty']};
/* #inventory--skid-steers--track--kubota--svl97-3 */
const readPath=a=>{const f=DEF();a.forEach(k=>{if(SPECIAL[k])SPECIAL[k](f);else if(cat(k))f.t=[k];else if(f.t[0]&&!f.b.length&&subName(f.t[0],k))f.sub=[f.t[0]+'/'+k];else if(MAKES[k])f.b=[k];else if(f.b[0]&&M.some(m=>m.b===f.b[0]&&m.ms===k))f.md=[f.b[0]+'/'+k]});return f};
function go(keep){const h=location.hash.slice(1)||'home',[a,...rest]=h.split('--'),b=rest[0]||'';let m,t='Providence Equipment',tgt='';
 closeMenus();closePanel();$('header.top').classList.remove('ask');$('#toast').classList.remove('on');clearTimeout(slideT);
 const cameFrom=/^(machine|rent)--(.*)/.exec(last||'');if(cameFrom&&/^(financing|shipping|trade)$/.test(a)&&!keep)setFrom(getM(cameFrom[2]));
 if((a==='machine'||a==='rent')&&(m=getM(b))){main.innerHTML=machine(m,a==='rent'&&!!m.r);t=ttl(m)}
 else if(a==='inventory'||a==='rentals'){mode=a==='rentals'?'rent':'sale';if(lastInv===h&&/^(machine|rent)--/.test(last||''))keep=2;lastInv=h;
  if(b==='quote'||b==='purchase')tgt=b;if(!keep&&b!=='search')S.f=readPath(rest);main.innerHTML=inventory();dress();list(true);t=''}
 else if(P[a]){if(b==='find')S.form['con-what-can-we-help-with']='Find a machine for me';main.innerHTML=P[a]();tgt=/^(apply|quote)$/.test(b)?b:'';t=$('h1',main).textContent}
 else main.innerHTML=home();
 if(t)document.title=t==='Providence Equipment'?t:t+' | Providence Equipment';
 const cur={inventory:'m-inv',machine:'m-inv',clearance:'m-inv',auctions:'m-inv',rentals:'m-rent',rent:'m-rent',about:'m-about',location:'m-about',careers:'m-about',reviews:'m-about',contact:'m-about'}[a]||'#'+a;$$('nav.main [data-k]').forEach(x=>x.classList.toggle('cur',x.dataset.k===cur));
 document.body.style.overflow='';runEst();runBudget();$$('.rail').forEach(rail);held=null;galleries();walk();slideshow();stage(h==='home');dress();stuck();
 if(keep){last=h;if(keep===2)scrollTo(0,lastY);stuck();return}if(last!==undefined)main.focus({preventScroll:true});last=h;
 const el=tgt&&document.getElementById(tgt);if(el&&!(tgt==='apply'&&innerWidth>960)){el.scrollIntoView();setTimeout(()=>el.scrollIntoView(),400)}else scrollTo(0,0)}
let lastY=0;
let MW,HW,GW,io;
function walk(){MW=HW=GW=null;io?.disconnect();const m=getM(location.hash.split('--')[1]);
 if($('#mw-s')){MW=walker(m,'mw',$('#mw-n'),1);GW=walker(m,'gw',$('#gw-n'),1)}
 if($('#hw-s')){HW=walker(getM('kx040'),'hw',$('#hw-n'),3);io=new IntersectionObserver(e=>{if(e[0].isIntersecting){io.disconnect();HW?.spin()}},{threshold:.6});io.observe($('#hw-s'))}}
let toastT;
function toast(t,link){const e=$('#toast');e.innerHTML=`<span>${t}</span>${link?`<a href="#saved">${link}</a>`:''}`;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),3600)}
function hearts(){$('.icb').hidden=!saved.length;$('.icb em').textContent=saved.length;$$('[data-save]').forEach(b=>b.setAttribute('aria-pressed',saved.includes(b.dataset.save)))}
const search=w=>{const {f,rent}=asked(w);closePanel();const to2=(rent?'rentals':'inventory')+'--search';S.f=f;const done=()=>{go(true);list();scrollTo(0,0)};if(location.hash==='#'+to2)return done();addEventListener('hashchange',e=>{e.stopImmediatePropagation();S.f=f;done()},{once:true,capture:true});location.hash=to2};

/* ---- header ---- */
$('#hsw').innerHTML=searchBox('hs','Search make or model');
$('.hr>.themes').innerHTML=THEME;$('#htel').innerHTML=ic('phone')+`<span>${PHONE}</span>`;$('.icb').innerHTML=ic('heart')+'<em></em>';$('#finder').innerHTML=ic('search');
$('nav.main').innerHTML=NAV.map(n=>n[0][0]==='#'?`<a href="${n[0]}" data-k="${n[0]}">${n[1]}</a>`:`<div class="${n[0]==='m-about'?'dd':''}"><button data-menu="${n[0]}" data-k="${n[0]}" aria-expanded="false" aria-controls="${n[0]}">${n[1]} ${ic('down')}</button>${n[0]==='m-about'?`<div class="pop" id="m-about" hidden>${[['about','Our company'],['location','Location'],['careers','Careers'],['reviews','Reviews'],['contact','Contact']].map(l=>`<a href="#${l[0]}">${l[1]}</a>`).join('')}</div>`:''}</div>`).join('');
$('#m-inv').innerHTML=invMenu();$('#m-rent').innerHTML=rentMenu();$('#drawer').innerHTML=drawer();$('#foot').innerHTML=footer();
const MENUS=['m-inv','m-rent','m-about'];
function openMenu(id){MENUS.forEach(k=>{const on=k===id;$('#'+k).hidden=!on;$(`[data-menu=${k}]`).setAttribute('aria-expanded',on)});if(id)closePanel()}
function closeMenus(){openMenu('');$('#drawer').hidden=true;$('#burger').setAttribute('aria-expanded',false);$('header.top').classList.remove('finding');$('#fil')?.classList.remove('show');document.body.style.overflow=''}
/* menus open on hover with a mouse, on click or keyboard for everyone */
let stuck;
{let t;const hd=$('header.top');
 hd.addEventListener('pointerover',e=>{if(e.pointerType!=='mouse')return;clearTimeout(t);const b=e.target.closest('[data-menu]');if(b){if(b.getAttribute('aria-expanded')!=='true')t=setTimeout(()=>openMenu(b.dataset.menu),120)}else if(e.target.closest('nav.main a:not(.pop a),.logo,.hr,#hsw'))t=setTimeout(()=>openMenu(''),220)
  const g=e.target.closest('[data-gk]'),i=e.target.closest('[data-gi]');if(g&&g.dataset.gk!==G.key)t=setTimeout(()=>{G.key=g.dataset.gk;G.in='';mega()},90);else if(i&&i.dataset.gi!==G.in)t=setTimeout(()=>{G.in=i.dataset.gi;mega()},90)});
 hd.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){clearTimeout(t);t=setTimeout(()=>openMenu(''),260)}});
 /* Logo left, menu in the middle, phone and financing on the right. On the home page the banner search does the work at first.
    Once it scrolls under the header, the menu slides to the left and the search rises into the header; it all goes back on the way up.
    Other pages do the same after a short scroll, or straight away with the search button. */
 stuck=()=>{const big=innerWidth>1180,B=document.body.classList,w=$('#sw'),h=$('#hsw'),nav=$('nav.main'),lg=$('.top .logo');let up;
  if(w){const k=$('.hbar>.btn',w).getBoundingClientRect(),b=$('.hbar',w).getBoundingClientRect();up=big?k.top+k.height/2>72:b.bottom>64;h.style.setProperty('--fy',Math.max(28,Math.min(120,k.top-20))+'px')}
  else up=big?!(scrollY>84||hd.classList.contains('ask')):scrollY<=120;
  hd.classList.toggle('stuck',scrollY>8);B.toggle('home',!!w);
  if(up!==B.contains('nohs')){const x=nav.getBoundingClientRect().left;B.toggle('nohs',up);
   if(big&&!still()&&document.readyState==='complete'){const d=x-nav.getBoundingClientRect().left;nav.animate([{transform:`translateX(${d}px)`},{transform:'none'}],{duration:560,easing:'cubic-bezier(.5,0,.1,1)'});lg.animate([{opacity:0},{opacity:1}],{duration:380,easing:'ease-out'})}
   if(up){hd.classList.remove('finding');if(h.classList.contains('on'))closePanel()}}
  hd.classList.toggle('msearch',!big&&!up);B.toggle('ms',!big&&!up);h.inert=big&&up};
 addEventListener('scroll',stuck,{passive:true});addEventListener('resize',stuck);stuck()}
/* redraw only the columns to the right, so the list under the pointer never moves */
function mega(all){const w=$('#m-inv .mg'),d=document.createElement('div');d.innerHTML=invMenu();const n=$('.mg',d);if(all)return w.replaceWith(n);$$('.l a',w).forEach(a=>a.classList.toggle('on',a.dataset.gk===G.key));
 const mid=w.children[1];if(mid.dataset.key!==G.by+G.key){mid.replaceWith(n.children[1]);w.children[1].dataset.key=G.by+G.key}else $$('[data-gi]',mid).forEach(a=>a.classList.toggle('on',a.dataset.gi===G.in));
 w.children[2].replaceWith(n.children[2]);w.children[3].replaceWith(n.children[n.children.length-1])}
document.addEventListener('focusin',e=>{const g=e.target.closest?.('[data-gk]'),i=e.target.closest?.('[data-gi]');if(g&&g.matches(':focus-visible')&&g.dataset.gk!==G.key){G.key=g.dataset.gk;G.in='';mega()}else if(i&&i.matches(':focus-visible')&&i.dataset.gi!==G.in){G.in=i.dataset.gi;mega()}});

/* ---- color preview ---- */
const tint=()=>{const r=document.documentElement;$('meta[name=theme-color]').content=r.dataset.theme==='dark'?'#0F141B':r.dataset.scheme==='gray'?'#24272C':'#00226A';$$('[data-theme-switch]').forEach(b=>b.setAttribute('aria-label',r.dataset.theme==='dark'?'Switch to light mode':'Switch to dark mode'))};
function theme(){const r=document.documentElement,dark=r.dataset.theme!=='dark';dark?r.dataset.theme='dark':delete r.dataset.theme;tint();try{localStorage.setItem('pe-theme',dark?'dark':'light')}catch{}}
function scheme(k,save){const g=k==='gray';g?document.documentElement.dataset.scheme='gray':delete document.documentElement.dataset.scheme;$$('.scheme button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.scheme===(g?'gray':'brand')));tint();if(save)try{localStorage.setItem('pe-scheme',g?'gray':'brand')}catch{}}
scheme(document.documentElement.dataset.scheme);

/* ---- sign-up: records what was agreed to, and posts to HubSpot once the IDs in data.js are filled in ---- */
const alerts=need=>{const d=$('#alerts');d.innerHTML=`<div><button class="lx" data-close aria-label="Close">${ic('x')}</button><h2 id="al-h">Get inventory alerts</h2><p>New machines, price drops and deals, by email, text or both.</p>${subForm('al',need,'Create my alert')}</div>`;d.showModal()};
async function signUp(f){const k=f.dataset.sub,g=i=>$('#'+k+'-'+i),em=g('email').value.trim(),mo=g('mobile').value.trim(),oe=g('okemail').checked,os=g('oksms').checked,er=$('.er',f),st=$('[role=status]',f),want=$$('.pks :checked',f).map(x=>x.value);st.innerHTML='';
 const bad=!oe&&!os?'Tick at least one box: email, texts, or both.':oe&&!/^\S+@\S+\.\S+$/.test(em)?'Enter an email like name@company.com.':os&&mo.replace(/\D/g,'').length<10?'Enter your mobile number to get texts.':'';er.textContent=bad;er.hidden=!bad;if(bad){g(!oe&&!os?'okemail':bad[6]==='a'?'email':'mobile').focus();return}
 const text=i=>g(i).nextElementSibling.textContent.trim();
 if(HUBSPOT.portalId&&HUBSPOT.formGuid){const hutk=(document.cookie.match(/hubspotutk=([^;]+)/)||[])[1],comms=[[oe,HUBSPOT.emailSubscriptionTypeId,'okemail'],[os,HUBSPOT.smsSubscriptionTypeId,'oksms']].filter(c=>c[1]).map(c=>({value:c[0],subscriptionTypeId:c[1],text:text(c[2])}));
  try{const r=await fetch(`https://api.hsforms.com/submissions/v3/integration/submit/${HUBSPOT.portalId}/${HUBSPOT.formGuid}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({fields:[['email',em],['mobilephone',mo],['inventory_interests',want.join(';')]].filter(x=>x[1]).map(([name,value])=>({objectTypeId:'0-1',name,value})),context:{pageUri:location.href,pageName:document.title,...(hutk?{hutk}:{})},legalConsentOptions:{consent:{consentToProcess:true,text:'I agree to allow Providence Equipment to store and process my personal data.',communications:comms}}})});if(!r.ok)throw r;f.reset();st.innerHTML='<p class="done"><b>You’re signed up.</b> We will send new machines and deals that match what you picked.</p>'}
  catch{er.textContent=`That did not go through. Please try again or call ${PHONE}.`;er.hidden=false}return}
 st.innerHTML=`<p class="done"><b>Design preview: nothing was sent.</b> On the live site HubSpot would save this contact with email marketing ${oe?'on':'off'}, text marketing ${os?'on':'off'}${want.length?`, and interests: ${esc(want.join(', '))}`:''}.</p>`}

/* ---- events ---- */
document.addEventListener('click',e=>{const b=e.target.closest('button,a'),x=e.target;
 if(!x.closest('header')&&MENUS.some(k=>!$('#'+k).hidden))openMenu('');
 if(x.matches('dialog'))return x.close();
 if(!b)return;const d=b.dataset;if(b.matches('.card a,.si a,.fits a'))lastY=scrollY;
 if(d.menu){const o=b.getAttribute('aria-expanded')==='true';openMenu(o&&e.detail===0||o&&!matchMedia('(hover:hover)').matches?'':d.menu)}
 else if(d.by){G.by=d.by;G.key=d.by==='t'?'skid-steers':'caterpillar';G.in='';mega(true);$(`[data-by=${d.by}]`).focus({preventScroll:true})}
 else if(b.id==='burger'){const o=$('#drawer').hidden;closeMenus();$('#drawer').hidden=!o;b.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''}
 else if(b.id==='finder'&&innerWidth>1180){$('header.top').classList.add('ask');stuck();$('#hs').focus({preventScroll:true})}
 else if(b.id==='finder'){const h=$('header.top'),o=!h.classList.contains('finding');closeMenus();h.classList.toggle('finding',o);b.setAttribute('aria-expanded',o);if(o)$('#hs').focus()}
 else if(b.id==='bgo'){const f={...DEF(),pay:S.budget};addEventListener('hashchange',v=>{v.stopImmediatePropagation();S.f=f;go(true);scrollTo(0,0)},{once:true,capture:true});location.hash='inventory--search'}
 else if('themeSwitch' in d)theme();
 else if(d.scheme)scheme(d.scheme,1);
 else if('alerts' in d)alerts(d.alerts);
 else if(d.copy){const ok=()=>toast('Copied');navigator.clipboard?.writeText(d.copy).then(ok,()=>toast('Copy is blocked here. Select the text instead.'))}
 else if(d.mode){const w=d.mode==='walk',p=b.closest('.pic');$$('.mode button',p).forEach(k=>k.setAttribute('aria-pressed',k===b));$('.wk',p).hidden=!w;p.classList.toggle('walking',w);w?MW?.spin():MW?.stop();slide?.tick()}
 else if('play' in d)slide?.toggle();
 else if(d.step)slide?.step(+d.step);
 else if('media' in d){$('#media').showModal();document.body.style.overflow='hidden';slide?.tick()}
 else if(d.md){$$('[data-md]').forEach(t=>t.setAttribute('aria-selected',t===b));$$('[data-mdp]').forEach(p=>p.hidden=p.dataset.mdp!==d.md);d.md==='w'?GW?.spin():GW?.stop()}
 else if('wipe' in d){const w=boxOf(b),i=$('.sq',w);i.value='';i.focus();panel(w)}
 else if('unfrom' in d){S.from='';(S.fromKeys||[]).forEach(k=>delete S.form[k]);const y=scrollY;go(true);scrollTo(0,y)}
 else if('all' in d)search(boxOf(b));
 else if(d.try){const i=$('.sq',boxOf(b));i.value=d.try;i.focus();panel(boxOf(b))}
 else if(d.sec)goSec(d.sec);
 else if('specs' in d){const x=$('#allspec');x.hidden=!x.hidden;b.setAttribute('aria-expanded',!x.hidden);b.textContent=x.hidden?'Show all specifications':'Show fewer specifications';if(x.hidden)goSec('specs')}
 else if('ask' in d){$$('dialog[open]').forEach(x=>x.close());const t=$('#ask-how-can-we-help-you');if(d.ask)t.value=S.form[t.id]=d.ask;$('#ask').scrollIntoView({behavior:calm()});$('#ask-first-name').focus({preventScroll:true})}
 else if('open' in d)openAt(d.open==='now'?slide?.at()||0:+d.open);
 else if('close' in d)b.closest('dialog').close();
 else if(d.go){if(d.go==='g1'&&$('.pic.walking'))$('[data-mode=photos]').click();const r=document.getElementById(d.go);r.scrollTo({left:d.i*r.clientWidth,behavior:calm()})}
 else if(d.rail){const r=document.getElementById(d.rail);r.scrollBy({left:d.d*r.clientWidth*(d.rail[0]==='g'?1:.8),behavior:calm()})}
 else if(d.save){const had=saved.includes(d.save);b.classList.remove('pop');void b.offsetWidth;if(!had)b.classList.add('pop');saved=had?saved.filter(x=>x!==d.save):[...saved,d.save];try{localStorage.setItem('pe-saved',JSON.stringify(saved))}catch{}if(location.hash==='#saved')go(true);hearts();toast(had?'Removed from saved':saved.length>1?`${saved.length} machines saved`:'Saved',had?'':saved.length>1?'Compare':'View')}
 else if('fopen' in d){$('#fil').classList.add('show');document.body.style.overflow='hidden'}
 else if('fclose' in d){$('#fil').classList.remove('show');document.body.style.overflow='';scrollTo(0,0)}
 else if('clear' in d){S.f={...DEF(),sort:S.f.sort};$('#fb-q').value='';list()}
 else if(d.un){d.un.split(' ').forEach(k=>{const f=S.f;if(Array.isArray(f[k])){f[k]=f[k].filter(v=>v!==d.v);if(k==='t')f.sub=f.sub.filter(s=>!s.startsWith(d.v+'/'));if(k==='b')f.md=f.md.filter(s=>!s.startsWith(d.v+'/'))}else f[k]=k==='q'?'':0});if(d.un==='q')$('#fb-q').value='';list()}
 else if('noq' in d){S.f.q='';$('#fb-q').value='';$('#fb-q').focus();list()}
 else if(d.to)document.getElementById(d.to).scrollIntoView({behavior:calm()});
 else if(d.about){S.form['con-how-can-we-help-you']=`Please send me more information about the ${d.about}.`;S.form['con-what-can-we-help-with']='Buying equipment'}
 else if(b.getAttribute('href')?.[0]==='#'&&b.hash===location.hash){e.preventDefault();go()}});
document.addEventListener('input',e=>{const t=e.target;if(t.matches('.sq')){const w=boxOf(t);openPanel(w);panel(w)}else if(t.id==='fb-q'){S.f.q=t.value.trim();list()}else if(t.id==='budget')runBudget();else if(t.closest('[data-est]'))runEst();else if(t.closest('[data-form]')&&t.type!=='file'&&!t.readOnly)S.form[t.type==='radio'?t.name:t.id]=t.type==='checkbox'?t.checked:t.value});
document.addEventListener('focusout',e=>{const t=e.target;if(t.matches?.('[data-est] .cash .inp'))t.value=num(+t.value.replace(/[^\d.]/g,'')||0)});
document.addEventListener('change',e=>{const t=e.target,v=t.value,f=S.f,h=S.hb,one=x=>x?[x]:[],d=t.dataset;
 if(d.f){f[d.f]=t.checked?[...f[d.f],v]:f[d.f].filter(x=>x!==v);if(d.f==='t'&&!t.checked)f.sub=f.sub.filter(s=>!s.startsWith(v+'/'));if(d.f==='b'&&!t.checked)f.md=f.md.filter(s=>!s.startsWith(v+'/'));list()}
 else if(d.n){f[d.n]=+v;list()}
 else if(t.id==='sort'){f.sort=v;list()}
 else if(t.id==='hb-t')h.t=one(v);else if(t.id==='hb-b')h.b=one(v);else if(t.id==='hb-p')setPrice(h,v);
 else if(t.name==='hb-m'){h.rent=v==='1';setPrice(h,'');$('#hb-p-l').textContent=h.rent?'Daily rate':'Price';[['hb-t',stockOpts('t',h,h.rent)],['hb-b',stockOpts('b',h,h.rent)],['hb-p',priceOpts(h,h.rent)]].forEach(([i,o])=>{$('#'+i).innerHTML=o;sync($('#'+i))})}});
const setPrice=(f,v)=>{f.pmax=f.pay=f.rate=0;if(v){const [k,n]=v.split(':');f[k]=+n}};
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target;if('search' in f.dataset){$('.sq',f)?.blur();search(boxOf(f))}else if(f.dataset.sub)signUp(f);else if('form' in f.dataset)$('[role=status]',f).innerHTML=`<p class="done"><b>Nothing was sent.</b> This is a design preview, so the form is not connected yet. To reach the team now, call ${PHONE}.</p>`});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closePanel();const k=MENUS.find(k=>!$('#'+k).hidden);if(k){openMenu('');$(`[data-menu=${k}]`).focus()}else if(!$('#drawer').hidden){closeMenus();$('#burger').focus()}else if($('#fil')?.classList.contains('show')){$('#fil').classList.remove('show');document.body.style.overflow=''}}
 const r=$('#lb')?.open?$('#g2'):e.target.closest?.('.rail');if(r&&/^Arrow(Left|Right)$/.test(e.key)){e.preventDefault();r.scrollBy({left:(e.key==='ArrowLeft'?-1:1)*(r.id[0]==='g'?r.clientWidth:300),behavior:calm()})}
 if(e.key==='/'&&!e.target.closest('input,textarea,select')){e.preventDefault();if($('#sw')&&document.body.classList.contains('nohs'))return $('#hq').focus();$('#hsw').inert?$('#finder').click():(innerWidth<1181&&!$('header.top').classList.contains('msearch')&&$('header.top').classList.add('finding'),$('#hs').focus({preventScroll:true}))}});
/* second angle on hover, loaded only when needed */
document.addEventListener('pointerover',e=>{const p=e.pointerType==='mouse'&&e.target.closest?.('.card')?.querySelector('[data-alt]');if(p){const i=new Image();i.className='alt';i.alt='';i.onload=()=>p.querySelector('.alt')||p.insertBefore(i,p.children[1]||null);const f=p.dataset.alt;PKN(f).then(()=>{i.src=PKU[f]},()=>{});p.removeAttribute('data-alt')}});
let grow=null;
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#machine--"],a[href^="#rent--"]');grow=a?(a.closest('.card')||a).querySelector('.ph>img,img'):null},true);
addEventListener('hashchange',()=>{const img=grow;grow=null;if(!img||!document.startViewTransition||calm()==='auto')return go();
 img.style.viewTransitionName='shot';document.startViewTransition(()=>{img.style.viewTransitionName='';go();const g=$('.pic li img');if(g){g.style.viewTransitionName='shot';return Promise.race([g.decode().catch(()=>{}),new Promise(r=>setTimeout(r,350))])}}).finished.finally(()=>{const g=$('.pic li img');if(g)g.style.viewTransitionName=''})});
const start=d=>{if(d&&d.f){S={...S,...d};last=location.hash.slice(1)||'home';go(true)}else go();hearts()};
window.claude?.hot?.snapshot?.(()=>S);
window.claude?.hot?.ready?window.claude.hot.ready(start):start();
