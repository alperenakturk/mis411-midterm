/* İlerlemeyi bir cihazdan ötekine taşıma: bütün mis411:* kayıtları linkin # kısmına konur (sunucuya gitmez). */
(function(){
const PRE='mis411:';
function dump(){const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith(PRE))o[k]=localStorage.getItem(k)}return o}
const b64=u8=>{let s='';u8.forEach(c=>s+=String.fromCharCode(c));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const unb64=t=>{t=t.replace(/-/g,'+').replace(/_/g,'/');const s=atob(t);return Uint8Array.from(s,c=>c.charCodeAt(0))};
async function pipe(u8,stream){return new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(stream)).arrayBuffer())}
async function encode(obj){const raw=new TextEncoder().encode(JSON.stringify(obj));
  if(window.CompressionStream){try{return 'z'+b64(await pipe(raw,new CompressionStream('deflate-raw')))}catch(e){}}return 'p'+b64(raw)}
async function decode(t){const u8=unb64(t.slice(1));const raw=t[0]==='z'?await pipe(u8,new DecompressionStream('deflate-raw')):u8;return JSON.parse(new TextDecoder().decode(raw))}
function merge(obj){let n=0;for(const k in obj){if(!k.startsWith(PRE))continue;let inc,cur;try{inc=JSON.parse(obj[k]);cur=JSON.parse(localStorage.getItem(k)||'null')}catch(e){continue}
  let out;
  if(Array.isArray(inc)){const a=Array.isArray(cur)?cur.slice():[];const seen=new Set(a.map(x=>x.t+'|'+x.body));inc.forEach(x=>{if(!seen.has(x.t+'|'+x.body)){a.push(x);seen.add(x.t+'|'+x.body)}});a.sort((x,y)=>x.t-y.t);out=a}
  else if(inc&&typeof inc==='object'){const c=cur&&typeof cur==='object'?cur:{};const ids=[...new Set([...(c.ids||[]),...(inc.ids||[])])];out=Object.assign({},c,inc,{ids,best:Math.max(c.best||0,inc.best||0,ids.length)})}
  else continue;
  localStorage.setItem(k,JSON.stringify(out));n++}return n}
/* gelen link */
function handle(){const m=location.hash.match(/^#al=([A-Za-z0-9_-]+)$/);
if(m){decode(m[1]).then(o=>{const n=merge(o);sessionStorage.setItem('mis411-imported',String(n));location.replace(location.pathname);setTimeout(()=>location.reload(),50)}).catch(()=>{alert('Bu ilerleme linki okunamadı. Linki eksiksiz kopyaladığından emin ol.');history.replaceState(null,'',location.pathname)})}}
handle();addEventListener('hashchange',handle);
/* düğme */
window.mis411Share=async function(btn,out){const o=dump();if(!Object.keys(o).length){out.textContent='Henüz kaydedilmiş ilerleme yok.';return}
  const url=location.href.split('#')[0].replace(/[^/]*$/,'')+'midterm.html#al='+(await encode(o));
  if(navigator.share){try{await navigator.share({title:'MIS411 ilerlemem',url});out.textContent='✓ Gönderildi. Linki diğer cihazda aç.';return}catch(e){if(e&&e.name==='AbortError')return}}
  try{await navigator.clipboard.writeText(url);out.textContent='✓ Link kopyalandı. Kendine WhatsApp\'tan at, diğer cihazda aç.'}catch(e){const ta=document.createElement('textarea');ta.value=url;ta.rows=3;ta.style.width='100%';out.innerHTML='Linki seçip kopyala:';out.appendChild(ta);ta.select()}};
})();
