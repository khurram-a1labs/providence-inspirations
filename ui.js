/* Providence Equipment, shared pieces: helpers, icons, fields, dropdowns, search panel, walk-around, gallery, motion.
   Carried over from the final design; page templates are in pages.js, events and routing in app.js. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const usd=n=>'$'+Math.round(n).toLocaleString('en-US'),num=n=>n.toLocaleString('en-US');
const pmt=(P,apr,n,per=12)=>{const r=apr/100/per;return r?P*r/(1-(1+r)**(-n)):P/n};
const APR=9,TERM=60,est=p=>pmt(p,APR,TERM);
const I={
 phone:"<path d=\"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z\"/>",
 search:"<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-4-4\"/>",
 down:"<path d=\"m6 9 6 6 6-6\"/>",
 x:"<path d=\"M6 6l12 12M18 6 6 18\"/>",
 check:"<path d=\"m5 12.500 4.500 4.500L19 7.500\"/>",
 heart:"<path d=\"M12 20s-8-4.700-8-10.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8 2.500C20 15.300 12 20 12 20Z\"/>",
 left:"<path d=\"M19 12H5m6-6-6 6 6 6\"/>",
 right:"<path d=\"M5 12h14m-6-6 6 6-6 6\"/>",
 sliders:"<path d=\"M4 7h9m4 0h3M4 17h3m4 0h9\"/><circle cx=\"15\" cy=\"7\" r=\"2\"/><circle cx=\"9\" cy=\"17\" r=\"2\"/>",
 up:"<path d=\"M12 16V4m-5 5 5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3\"/>",
 turn:"<path d=\"M20 12a8 8 0 1 1-2.600-5.900M20 3v4h-4\"/>",
 cmp:"<path d=\"M12 4v16M5 8h3M5 12h3M5 16h3M16 8h3M16 12h3M16 16h3\"/>",
 shield:"<path d=\"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z\"/><path d=\"m9 12 2 2 4-4\"/>",
 truck:"<path d=\"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2M15 18H9M19 18h2a1 1 0 0 0 1-1v-3.6a1 1 0 0 0-.2-.6l-3.5-4.4A1 1 0 0 0 17.5 8H14\"/><circle cx=\"17\" cy=\"18\" r=\"2\"/><circle cx=\"7\" cy=\"18\" r=\"2\"/>",
 card:"<rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"2\"/><path d=\"M2 10h20\"/>",
 globe:"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20Z\"/>",
 pin:"<path d=\"M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>",
 clock:"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l4 2\"/>",
 cal:"<rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M16 2v4M8 2v4M3 10h18\"/>",
 key:"<circle cx=\"7.5\" cy=\"15.5\" r=\"5.5\"/><path d=\"m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3\"/>",
 tag:"<path d=\"M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4Z\"/><circle cx=\"7.5\" cy=\"7.5\" r=\"1\"/>",
 gavel:"<path d=\"m14 13-8.4 8.4a2 2 0 0 1-2.8-2.8L11 10M16 16l6-6M8 8l6-6M9 7l8 8M21 11l-8-8\"/>",
 star:"<path d=\"m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1Z\"/>",
 msg:"<path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z\"/>",
 wrench:"<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9Z\"/>",
 user:"<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21a8 8 0 0 1 16 0\"/>",
 bell:"<path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\"/><path d=\"M10.3 21a1.9 1.9 0 0 0 3.4 0\"/>",
 play:"<path d=\"M7 4.5v15l12-7.5Z\"/>",
 pause:"<path d=\"M8 5v14M16 5v14\"/>",
 image:"<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/><path d=\"m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21\"/>",
 video:"<rect x=\"2\" y=\"6\" width=\"14\" height=\"12\" rx=\"2\"/><path d=\"m16 10 6-3v10l-6-3\"/>",
 repeat:"<path d=\"m17 2 4 4-4 4\"/><path d=\"M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4\"/><path d=\"M21 13v1a4 4 0 0 1-4 4H3\"/>",
 layers:"<path d=\"m12 2 10 5-10 5L2 7Z\"/><path d=\"m2 12 10 5 10-5M2 17l10 5 10-5\"/>",
 receipt:"<path d=\"M4 2v20l3-2 3 2 2-2 2 2 3-2 3 2V2l-3 2-3-2-2 2-2-2-3 2Z\"/><path d=\"M8 8h8M8 12h8M8 16h5\"/>",
 rot:"<path d=\"M21 12a9 9 0 1 1-3-6.7L21 8\"/><path d=\"M21 3v5h-5\"/>",
 info:"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 16v-4M12 8h.01\"/>",
 eye:"<path d=\"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",
 copy:"<rect x=\"9\" y=\"9\" width=\"13\" height=\"13\" rx=\"2\"/><path d=\"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1\"/>"
};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const main=$('#main');
const quote=r=>`<figure class="q"><div class="stars" role="img" aria-label="5 out of 5 stars">${'<i>★</i>'.repeat(5)}</div><blockquote>${r[2]}</blockquote><figcaption><b>${r[0]}</b>${r[1]}</figcaption></figure>`;
const searchBox=(id,ph)=>`<form class="search" data-search role="search">${ic('search')}<input id="${id}" class="sq" type="search" autocomplete="off" aria-label="Search equipment in your own words" role="combobox" aria-haspopup="dialog" aria-expanded="false" aria-controls="${id}-p" placeholder="${ph}"><button type="button" class="clr" data-wipe aria-label="Clear search">${ic('x')}</button><button class="btn pri" aria-label="Search">${ic('search')}<span>Search</span></button></form><div class="sp" id="${id}-p" hidden></div>`;
const steps=(a,c='')=>`<ol class="steps ${c}">${a.map(s=>`<li><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join('')}</ol>`;
const faq=a=>a.map(q=>`<details class="faq"><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('');
/* fields: [label, type, options/extra]. '*' in a label means required. A leading '+' is full width, '~' is one third. */
const lab=(id,l)=>`<label class="l" id="${id}-l" for="${id}">${l.replace(/ \*$/,' <i aria-hidden="true">*</i>').replace(/(\(.*\))/,'<small>$1</small>')}</label>`;
const fld=(k,a)=>{const w=a[0][0],l=a[0].replace(/^[+~]/,''),id=k+'-'+l.toLowerCase().replace(/[^a-z]+/g,'-').replace(/-$/,''),req=l.includes('*')?'required':'',v=S.form[id]??a[3]??'',c=w==='+'?' wide':w==='~'?' third':'';
 if(a[1]==='pick')return `<fieldset class="fld${c}"><legend class="l">${l.replace(/ \*$/,' <i aria-hidden="true">*</i>')}</legend><div class="pk" style="--n:${a[2].length}">${a[2].map((o,i)=>`<label><input type="radio" name="${id}" id="${id}-${i}" value="${o}" ${o===v?'checked':''} ${req}><span>${o}</span></label>`).join('')}</div></fieldset>`;
 const inp=a[1]==='select'?`<select id="${id}" ${req}><option value="">Please select</option>${a[2].map(o=>`<option ${o===v?'selected':''}>${o}</option>`).join('')}</select>`:a[1]==='area'?`<textarea class="inp" id="${id}" rows="4">${esc(v)}</textarea>`:a[1]==='file'?`<div class="drop"><input id="${id}" type="file" multiple>${ic('up')}<span><b>Choose files</b> or drop them here</span></div>`:`<input class="inp" id="${id}" type="${a[1]||'text'}" ${a[2]||''} value="${esc(v)}" ${req}>`;
 return `<div class="fld${c}">${lab(id,l)}${inp}</div>`};
/* Open or closed right now, in Trinidad, Texas time */
const openNow=()=>{const at=d=>Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',weekday:'short',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',hourCycle:'h23'}).formatToParts(d).map(x=>[x.type,x.value]));
 const till=p=>['2026-12-24','2026-12-25'].includes(`${p.year}-${p.month}-${p.day}`)||p.weekday==='Sun'?0:p.weekday==='Sat'?12:17,n=at(new Date()),h=+n.hour,t=till(n);
 if(t&&h>=8&&h<t)return [1,`Open now until ${t===12?'12 PM':'5 PM'}`];if(t&&h<8)return [0,'Closed now, opens today at 8 AM'];
 for(let i=1;i<9;i++){const p=at(new Date(Date.now()+i*864e5));if(till(p))return [0,`Closed now, opens ${i===1?'tomorrow':({Mon:'Monday',Tue:'Tuesday',Wed:'Wednesday',Thu:'Thursday',Fri:'Friday',Sat:'Saturday'})[p.weekday]} at 8 AM`]}return [0,'Closed now']};
const status=()=>{const [o,t]=openNow();return `<p class="open${o?' yes':''}"><i></i>${t}</p>`};
/* Walkaround: real photos of one machine, one every 45 degrees. The yellow point on the dial is where you are standing. */
const WALK=['Right side','Front right','Front','Front left','Left side','Rear left','Rear','Rear right'];
const frames=m=>{const F=m.id==='jd250'?[]:m.ph.map(p=>[p[0],WALK.indexOf(p[1])]).filter(p=>p[1]>=0);return F.length>5?F:[]};
const walkUI=(m,id,lazy)=>{const F=frames(m);return {stage:`<div class="ws" id="${id}-s">${F.map((f,i)=>`<img ${lazy?'data-src':'src'}="${PKI(f[0])}" alt="" draggable="false" class="${i?'':'on'}">`).join('')}</div>`,
 dial:`<div class="dial" id="${id}-d" tabindex="0" role="slider" aria-label="Walk around the ${m.y} ${m.n}" aria-valuemin="1" aria-valuemax="${F.length}" aria-valuenow="1"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="ring" cx="60" cy="60" r="46"/>${F.map(f=>{const a=f[1]*Math.PI/4;return `<circle class="stop" cx="${60+46*Math.cos(a)}" cy="${60-46*Math.sin(a)}" r="3"/>`}).join('')}<g class="cam"><path d="M106 60 60 42v36z"/><circle cx="106" cy="60" r="8"/></g><g class="mach"><rect x="43" y="46" width="8" height="32" rx="2.5"/><rect x="69" y="46" width="8" height="32" rx="2.5"/><rect x="48" y="51" width="24" height="27" rx="4"/><rect x="41" y="34" width="38" height="8" rx="2"/><path d="M50 42v10M70 42v10"/></g></svg></div>`}};
function walker(m,id,nameEl,start){const st=$('#'+id+'-s'),di=$('#'+id+'-d'),F=frames(m),I=$$('img',st);let i=0,turn=0,x=null,timer;
 const load=()=>I.forEach(e=>{if(e.dataset.src){e.src=e.dataset.src;delete e.dataset.src}});
 const set=n=>{n=(n+F.length)%F.length;let d=F[n][1]-F[i][1];if(d>4)d-=8;if(d<-4)d+=8;turn+=d;i=n;I.forEach((e,k)=>e.classList.toggle('on',k===n));$('.cam',di).style.transform=`rotate(${-45*turn}deg)`;const t=WALK[F[n][1]];nameEl.textContent=t;di.setAttribute('aria-valuenow',n+1);di.setAttribute('aria-valuetext',t)};
 const stop=()=>clearInterval(timer),spin=()=>{load();if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;stop();let k=0;Promise.all(I.map(e=>e.decode().catch(()=>{}))).then(()=>{if(!st.isConnected||x!==null)return;timer=setInterval(()=>{if(++k>F.length||!st.isConnected)return stop();set(i+1)},170)})};
 const at=e=>{const b=di.getBoundingClientRect(),a=Math.atan2(b.top+b.height/2-e.clientY,e.clientX-b.left-b.width/2)/(Math.PI/4);let best=0,bd=9;F.forEach((f,k)=>{let d=Math.abs(((a-f[1])%8+12)%8-4);if(d<bd){bd=d;best=k}});set(best)};
 st.onpointerdown=e=>{stop();load();x=e.clientX;st.setPointerCapture(e.pointerId)};st.onpointermove=e=>{if(x===null)return;const d=e.clientX-x;if(Math.abs(d)>Math.max(24,st.clientWidth/14)){set(i+(d<0?1:-1));x=e.clientX}};st.onpointerup=st.onpointercancel=()=>x=null;
 di.onpointerdown=e=>{stop();load();di.setPointerCapture(e.pointerId);at(e)};di.onpointermove=e=>{if(di.hasPointerCapture(e.pointerId))at(e)};
 di.onkeydown=e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(d){e.preventDefault();e.stopPropagation();stop();load();set(i+d)}};
 set(start||0);return {spin,stop,load}}
const fill=e=>{const p=(e.value-e.min)/(e.max-e.min)*100;e.style.setProperty('--p',p+'%')};
/* ---- dropdowns: every <select> gets the same styled button and list; the select itself keeps the value ---- */
const CK=ic('check');let pop;
function sync(s){const b=s.previousElementSibling;if(!b?.matches('.inp'))return;const o=s.selectedOptions[0];b.firstChild.textContent=o?.textContent||'';b.classList.toggle('ph',!o?.value&&o?.textContent==='Please select')}
function dress(){$$('select:not(.nat)').forEach(s=>{s.classList.add('nat');s.tabIndex=-1;s.setAttribute('aria-hidden',true);const w=document.createElement('div');w.className='sel'+(s.id==='sort'?' srt':'');s.before(w);w.innerHTML=`<button type="button" class="inp" role="combobox" aria-haspopup="listbox" aria-expanded="false" id="${s.id}-b"><span class="val"></span>${ic('down')}</button>`;w.append(s);const b=w.firstChild,l=document.getElementById(s.id+'-l');l?b.setAttribute('aria-labelledby',l.id):b.setAttribute('aria-label',s.getAttribute('aria-label')||'');if(s.required)b.setAttribute('aria-required',true);sync(s)})}
new MutationObserver(dress).observe(main,{childList:true,subtree:true});
function shut(){if(!pop)return;const {b,l}=pop;pop=null;b.setAttribute('aria-expanded',false);b.removeAttribute('aria-activedescendant');l.remove()}
function openSel(b){shut();closePanel();const s=b.nextElementSibling,l=document.createElement('div');let n=0;const row=o=>{const i=[...s.options].indexOf(o);return `<div role="option" id="opt-${i}" data-o="${i}" aria-selected="${o.selected}"><span>${esc(o.textContent)}</span>${CK}</div>`};
 l.className='opts';l.id='opts';l.setAttribute('role','listbox');l.setAttribute('aria-label',b.getAttribute('aria-label')||document.getElementById(s.id+'-l')?.textContent||'');
 l.innerHTML=[...s.children].map(c=>c.tagName==='OPTGROUP'?(c.children.length?`<div role="group" aria-label="${c.label}"><p>${c.label}</p>${[...c.children].map(row).join('')}</div>`:''):row(c)).join('');
 b.parentNode.append(l);if(l.showPopover){l.popover='manual';l.showPopover()}
 const r=b.getBoundingClientRect(),w=Math.max(r.width,Math.min(l.scrollWidth,innerWidth-24)),below=innerHeight-r.bottom-20,up=below<Math.min(240,l.scrollHeight)&&r.top>below;
 l.style.cssText=`left:${Math.max(12,Math.min(r.left,innerWidth-w-12))}px;width:${w}px;max-height:${Math.min(340,up?r.top-20:below)}px;${up?`bottom:${innerHeight-r.top+6}px;top:auto`:`top:${r.bottom+6}px`}`;if(up)l.classList.add('up');
 b.setAttribute('aria-expanded',true);b.setAttribute('aria-controls','opts');pop={b,s,l,at:performance.now(),y:r.top,i:-1,t:'',tm:0};hover(Math.max(0,s.selectedIndex))}
function hover(i){const o=$$('[data-o]',pop.l),k=Math.max(0,Math.min(o.length-1,i));o.forEach((e,j)=>e.classList.toggle('at',j===k));pop.i=k;pop.b.setAttribute('aria-activedescendant','opt-'+k);const e=o[k],l=pop.l;if(e.offsetTop<l.scrollTop)l.scrollTop=e.offsetTop-40;else if(e.offsetTop+e.offsetHeight>l.scrollTop+l.clientHeight)l.scrollTop=e.offsetTop+e.offsetHeight-l.clientHeight+6}
function choose(i){const {s,b}=pop;shut();s.selectedIndex=i;sync(s);b.focus();s.dispatchEvent(new Event('input',{bubbles:true}));s.dispatchEvent(new Event('change',{bubbles:true}))}
document.addEventListener('pointerdown',e=>{if(!pop)return;if(e.target.closest('.opts'))e.preventDefault();else if(!pop.b.contains(e.target))shut()});
document.addEventListener('mousedown',e=>{if(e.target.closest?.('.opts'))e.preventDefault()});
document.addEventListener('pointermove',e=>{const o=pop&&e.target.closest?.('[data-o]');if(o&&+o.dataset.o!==pop.i){$$('.at',pop.l).forEach(x=>x.classList.remove('at'));o.classList.add('at');pop.i=+o.dataset.o}});
document.addEventListener('click',e=>{const o=e.target.closest('.opts [data-o]'),b=e.target.closest('.sel>button');if(o&&pop)choose(+o.dataset.o);else if(b)pop?.b===b?shut():openSel(b)});
document.addEventListener('focusin',e=>{if(e.target.matches('.nat'))e.target.previousElementSibling.focus()});
document.addEventListener('focusout',e=>{if(pop&&e.target===pop.b)setTimeout(()=>{if(pop&&document.activeElement!==pop.b&&document.hasFocus())shut()})});
addEventListener('scroll',e=>{if(!pop||e.target===pop.l)return;if(performance.now()-pop.at<350)pop.l.style.translate=`0 ${pop.b.getBoundingClientRect().top-pop.y}px`;else shut()},{passive:true,capture:true});addEventListener('resize',shut);
document.addEventListener('keydown',e=>{const b=e.target.closest?.('.sel>button');if(!b||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key,open=pop?.b===b,go=i=>{e.preventDefault();hover(i)};
 if(!open){if(k==='ArrowDown'||k==='ArrowUp'||k==='Enter'||k===' '){e.preventDefault();openSel(b)}return}
 const n=pop.s.options.length;
 if(k==='ArrowDown')go(pop.i+1);else if(k==='ArrowUp')go(pop.i-1);else if(k==='Home')go(0);else if(k==='End')go(n-1);
 else if(k==='Enter'||k===' '&&!pop.t){e.preventDefault();choose(pop.i)}else if(k==='Escape'){e.preventDefault();e.stopPropagation();shut()}else if(k==='Tab')shut();
 else if(k.length===1){e.preventDefault();clearTimeout(pop.tm);pop.t+=k.toLowerCase();const P=pop;P.tm=setTimeout(()=>P.t='',700);const i=[...pop.s.options].findIndex(o=>o.textContent.toLowerCase().startsWith(pop.t));if(i>=0)hover(i)}},true);
/* messages under a field instead of the browser's own bubbles */
const say=e=>{const l=(e.type==='radio'?e.closest('fieldset').querySelector('legend'):document.getElementById(e.id+'-l')).textContent.replace(/\s*\*$/,'').trim(),t=/^[A-Z][a-z]/.test(l)?l[0].toLowerCase()+l.slice(1):l;return e.validity.typeMismatch?'Enter an email like name@company.com':e.type==='radio'||e.matches('select,[type=date]')?`Choose a ${t}`:`Enter your ${t}`.replace('your machine or','a machine or')};
let bad;
document.addEventListener('invalid',e=>{const t=e.target,w=t.closest('.fld');if(!w)return;e.preventDefault();const c=t.matches('select')?t.previousElementSibling:t;if(!$('.err',w)){w.insertAdjacentHTML('beforeend',`<p class="err" id="${t.id}-e">${say(t)}</p>`);w.classList.add('bad')}else $('.err',w).textContent=say(t);c.setAttribute('aria-invalid',true);c.setAttribute('aria-describedby',t.id+'-e');if(!bad){bad=c;requestAnimationFrame(()=>{bad.focus({preventScroll:true});bad.closest('.fld').scrollIntoView({block:'center',behavior:calm()});bad=null})}},true);
const fine=e=>{const w=e.target.closest?.('.fld.bad');if(w&&e.target.validity?.valid){w.classList.remove('bad');$('.err',w)?.remove();$$('[aria-invalid]',w).forEach(x=>{x.removeAttribute('aria-invalid');x.removeAttribute('aria-describedby')})}};
document.addEventListener('input',fine);document.addEventListener('change',e=>{fine(e);const t=e.target;if(t.type==='file'){const n=t.files.length,s=$('span',t.parentNode);s.innerHTML=n?`<b>${n===1?esc(t.files[0].name):n+' files chosen'}</b> Change`:'<b>Choose files</b> or drop them here';t.parentNode.classList.toggle('has',!!n)}});
document.addEventListener('click',e=>{if(e.target.matches('input[type=date]'))try{e.target.showPicker()}catch{}});
/* ---- machine page ---- */
const thumbs=(m,k)=>`<div class="ths" data-ths="${k}">${m.ph.map((p,i)=>`<button data-go="${k}" data-i="${i}" aria-label="Photo ${i+1}: ${p[1]}" ${i?'':'aria-current="true"'}><img loading="lazy" src="${PKI(p[0])}" alt=""></button>`).join('')}</div>`;
let caps=[];
const show={};
function galleries(){const lb=$('#lb');if(!lb)return;caps=$$('#g2 img').map(i=>i.alt.split(', ').pop());
 ['g1','g2'].forEach(k=>{const r=document.getElementById(k);let was=-1;const u=()=>{if(!r.clientWidth)return;const i=Math.round(r.scrollLeft/r.clientWidth);if(i===was)return;was=i;
  $$(`[data-go=${k}]`).forEach((b,n)=>{n===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current');if(n===i){const t=b.parentNode;t.scrollTo({left:b.offsetLeft-t.clientWidth/2+b.offsetWidth/2})}});
  if(k==='g1'){if($('#gn'))$('#gn').textContent=i+1;show.tick?.()}if(k==='g2')$('#lc').textContent=`${i+1} of ${caps.length}: ${caps[i][0].toUpperCase()+caps[i].slice(1)}`};
  r.addEventListener('scroll',u,{passive:true});r._u=()=>{was=-1;u()};u()});
 $('#g2').addEventListener('scroll',e=>{const r=e.target;if(r.clientWidth)lb._i=Math.round(r.scrollLeft/r.clientWidth)},{passive:true});
 lb.addEventListener('close',()=>{document.body.style.overflow=$('#media')?.open?'hidden':'';const g=$('#g1');g.scrollLeft=lb._i*g.clientWidth});
 lb.addEventListener('click',e=>{if(e.target===lb||e.target.matches('.stage,#g2,#g2 li'))lb.close()})}
const openAt=i=>{const lb=$('#lb'),r=$('#g2');lb.showModal();document.body.style.overflow='hidden';r.scrollLeft=i*r.clientWidth;r._u();r.dispatchEvent(new Event('scroll'));r.focus({preventScroll:true})};
const dl=a=>`<dl class="spec">${a.map(s=>`<div><dt>${s[0]}</dt><dd>${s[1]}</dd></div>`).join('')}</dl>`;
/* Sticky section bar. Scrolling, up or down, marks the section that sits under the bar.
   A click marks its tab at once and holds it until that scroll ends, so tabs in between never flash. */
let held=null,holdT;
const headH=()=>innerWidth>1180?80:$('header.top').offsetHeight+($('header.top').classList.contains('msearch')?60:0);
const barLine=()=>headH()+($('.tabs')?.offsetHeight||0);
const mark=id=>{const bar=$('.tabs');$$('.tabs button').forEach(b=>{const on=b.dataset.sec===id;if(on===b.hasAttribute('aria-current'))return;on?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current');if(on)bar.scrollTo({left:b.offsetLeft-(bar.clientWidth-b.offsetWidth)/2,behavior:calm()})})};
const spy=()=>{const S=$$('.tp');if(!S.length||held)return;const cur=$('.tabs [aria-current]')?.dataset.sec,y=barLine()+48,ci=S.findIndex(s=>s.id==='s-'+cur);let n=0;
 S.forEach((s,i)=>{if(s.getBoundingClientRect().top<=y+(i<=ci?24:0))n=i});mark(S[n].id.slice(2))};
const release=()=>{if(!held)return;held=null;clearTimeout(holdT);spy()};
const goSec=id=>{held=id;mark(id);clearTimeout(holdT);holdT=setTimeout(release,1600);const y=scrollY+$('#s-'+id).getBoundingClientRect().top-barLine();if(Math.abs(y-scrollY)<2)return release();scrollTo({top:y,behavior:calm()})};
addEventListener('scroll',spy,{passive:true});addEventListener('scrollend',()=>{if(held&&(Math.abs($('#s-'+held).getBoundingClientRect().top-barLine())<4||innerHeight+scrollY>=document.documentElement.scrollHeight-2))release()});
for(const t of['wheel','touchmove'])addEventListener(t,release,{passive:true});
function rail(r){const b=$$(`[data-rail=${r.id}]`);if(!b.length)return;const u=()=>{b[0].disabled=r.scrollLeft<8;b[1].disabled=r.scrollLeft+r.clientWidth>r.scrollWidth-8};r.addEventListener('scroll',u,{passive:true});u()}
/* ---- motion: each home section arrives in its own way, once, as it comes on screen ---- */
let eyes,shown=new Set(),road;
const still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver' in window);
function stage(on){eyes?.disconnect();road=null;if(still())return;document.documentElement.classList.add('anim');$('.hero')?.classList.add('ready');
 const A=$$('[data-a]');A.forEach(a=>{$$('.head h2,.rail.cats>li,.homeg>.card,.tiles>li,.catg>li,.steps>li,.quotes>*',a).forEach((e,i,l)=>e.style.setProperty('--i',[...e.parentNode.children].indexOf(e)));if(shown.has(a.dataset.a))a.classList.add('in','was')});
 eyes=new IntersectionObserver(es=>es.forEach(e=>{const a=e.target;if(!e.isIntersecting&&e.boundingClientRect.top>0)return;eyes.unobserve(a);a.classList.add('in');shown.add(a.dataset.a);if(a.dataset.a==='band')fillBudget()}),{rootMargin:'0px 0px -18% 0px'});
 A.filter(a=>(on||!main.contains(a))&&!a.classList.contains('in')).forEach(a=>eyes.observe(a));road=on&&$('.road');drive(true)}
/* the payment slider runs up to its value, counting as it goes */
function fillBudget(){const e=$('#budget'),to=S.budget,end=toPos(to),t0=performance.now();if(!e)return;(function f(t){if(!e.isConnected||e.matches(':active,:focus'))return;const k=Math.max(0,Math.min(1,(t-t0)/1700)),q=1-(1-k)**3;e.value=k<1?end*q:end;runBudget();if(k<1)requestAnimationFrame(f)})(t0)}
/* a skid steer drives through the four buying steps as you scroll */
/* it follows the scroll with a little weight: leans back as it speeds up, forward as it slows, and rolls to a stop */
let pos=0,vel=0,raf=0;
const roadAt=()=>{const r=road.getBoundingClientRect();return Math.max(0,Math.min(1,(innerHeight*.86-r.bottom)/(innerHeight*.5)))};
function roll(){raf=0;if(!road?.isConnected)return;const step=(roadAt()-pos)*.11,acc=step-vel;vel=step;pos+=step;if(Math.abs(step)<.0004){pos=roadAt();vel=0}
 road.style.setProperty('--p',pos.toFixed(4));road.style.setProperty('--tilt',Math.max(-5,Math.min(5,-vel*170-acc*220)).toFixed(2)+'deg');$$('.steps>li',road.parentNode).forEach((l,i)=>l.classList.toggle('on',pos>=i/4+.02));if(vel)raf=requestAnimationFrame(roll)}
function drive(jump){if(!road?.isConnected)return;if(jump===true){pos=roadAt();vel=0}if(!raf)raf=requestAnimationFrame(roll)}
addEventListener('scroll',drive,{passive:true});addEventListener('resize',drive);
/* the call to action above the footer: the machine in the headline changes, and its photo drives in */
{const N=[['telehandlers','telehandler'],['trucks','dump truck'],['skid-steers','skid steer'],['atvs-utvs','UTV']],box=$('.need'),im=$('.need .rig'),w=$('.need .kind');let k=0,on=false,busy=false;
 const next=async()=>{if(busy||!on||document.hidden||document.activeElement===$('#need'))return;busy=true;k=(k+1)%N.length;const n=new Image();n.src=`img/t/${N[k][0]}.webp`;const load=n.decode().catch(()=>{}),wait=t=>new Promise(r=>setTimeout(r,t));
  im.animate([{transform:'none'},{transform:'translateX(-14px)',offset:.2},{transform:'translateX(130%)'}],{duration:620,easing:'cubic-bezier(.6,0,.8,.4)',fill:'forwards'});w.animate([{transform:'none'},{transform:'translateY(-110%)'}],{duration:300,delay:300,easing:'ease-in',fill:'forwards'});
  await Promise.all([wait(640),load]);im.src=n.src;w.textContent=N[k][1];$('#need').placeholder=`e.g. ${N[k][1]}`;[...im.getAnimations(),...w.getAnimations()].forEach(a=>a.cancel());
  im.animate([{transform:'translateX(-130%)'},{transform:'translateX(3%) rotate(1.2deg)',offset:.75},{transform:'none'}],{duration:900,easing:'cubic-bezier(.15,.75,.25,1)'});w.animate([{transform:'translateY(110%)'},{transform:'none'}],{duration:450,easing:'cubic-bezier(.2,.8,.2,1)'});busy=false};
 /* runs round and round while it is on screen; it only waits while someone types */
 if(!still()){new IntersectionObserver(e=>{on=e[0].isIntersecting},{threshold:.3}).observe(box);setInterval(next,3600)}
 $('.need form').addEventListener('submit',()=>{const v=$('#need').value.trim();S.form['con-how-can-we-help-you']=v?`I am looking for: ${v}`:'';$('#need').value='';if(location.hash==='#contact--find')go();else location.hash='contact--find'})}
