/* Machine photos are grouped into one file per machine or small set (photos/*.js) to keep the file count low.
   PKI(path) gives the image address; a group loads when the first of its photos comes near the screen. */
const PKU={},PKL={};
function PACK(o){for(const f in o){const b=atob(o[f]),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);PKU[f]=URL.createObjectURL(new Blob([a],{type:/webp$/.test(f)?'image/webp':/png$/.test(f)?'image/png':'image/jpeg'}))}}
const PKE='cat313 cat320 cat320b catd3 catd5 jd5065 jd550 kd51 l3302 pc88 pete389 rtvx tk40 tl943'.split(' ');
const PKG=f=>f[0]==='b'?'brands':f[0]==='p'?f.split('/')[1]:'set-'+((PKE.indexOf(f.slice(2).split('-')[0])>>1)+1);
const PKN=f=>PKL[PKG(f)]||(PKL[PKG(f)]=new Promise((ok,no)=>{const s=document.createElement('script');s.src='photos/'+PKG(f)+'.js';s.onload=ok;s.onerror=()=>{delete PKL[PKG(f)];s.remove();no()};document.head.append(s)}));
const PKI=f=>!/^(p\/\w+\/(?!0\.)|e\/\w+-[234]\.|b\/)/.test(f)?'img/'+f:PKU[f]||"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='900'/%3E#pk="+f;
document.addEventListener('load',e=>{const t=e.target,f=t.tagName==='IMG'&&(t.getAttribute('src')||'').split('#pk=')[1];if(f)PKN(f).then(()=>{if((t.getAttribute('src')||'').endsWith('#pk='+f))t.src=PKU[f]},()=>{})},true);
