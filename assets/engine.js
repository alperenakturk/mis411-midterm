/* MIS411 çalışma sitesi: ortak alıştırma motoru.
   API: mcq(el,[{q,o:[doğru,...],w,x:{i:açıklama}}]) · buckets(el,{id,buckets,items:[{t,b,h}],explain}) · order(el,{id,items,explain,hint})
   selects(el,{id,choices,rows:[{t,a,h}]}) · calc(el,{id,items:[{t,a,w,h}]}) · diagram(el,{id,w,h,nw,nodes:{id:{x,y,sub,label,term}},edges,explain})
   Yardımcılar: $, S(svg el), shuffle, reg(id), win(id). Sayfada #pn ve #pb olmalı; body data-page="dersN". */
/* ---------- ortak ---------- */
const all=new Set(), solved=new Set();
function reg(id){all.add(id);if(SAVED.has(id))solved.add(id);prog()}
function win(id){solved.add(id);prog()}
const PAGE=document.body.dataset.page||'x',KEY='mis411:'+PAGE;
let SAVED=new Set();try{SAVED=new Set((JSON.parse(localStorage.getItem(KEY)||'{}').ids)||[])}catch(e){}
function prog(){const n=[...all].filter(i=>solved.has(i)).length;try{localStorage.setItem(KEY,JSON.stringify({ids:[...solved],best:n,t:all.size}))}catch(e){}document.getElementById('pn').textContent=n+' / '+all.size+' tamam';document.getElementById('pb').style.width=(all.size?100*n/all.size:0)+'%'}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const $=id=>document.getElementById(id);
const NS='http://www.w3.org/2000/svg';
function S(t,a,txt){const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(txt!=null)e.textContent=txt;return e}

/* ---------- şıklı soru: doğru şık her zaman o[0] (ekranda karışır) ---------- */
let qn=0;
function mcq(el,list){list.forEach(it=>{const id='q'+(++qn);reg(id);
  const d=document.createElement('div');d.className='q';
  d.innerHTML='<div class="qt">'+it.q+'</div><div class="opts"></div><div class="why"></div>';
  const opts=d.querySelector('.opts'),why=d.querySelector('.why');let done=false;
  shuffle(it.o.map((t,i)=>({t,i}))).forEach(o=>{const b=document.createElement('button');b.className='opt';b.innerHTML=o.t;
    b.onclick=()=>{if(done)return;
      if(o.i===0){b.classList.add('ok');done=true;why.className='why show ok';why.innerHTML='✅ Doğru. '+(it.w||'');win(id);opts.querySelectorAll('button').forEach(x=>x.disabled=true)}
      else{b.classList.add('bad');b.disabled=true;why.className='why show bad';why.innerHTML='❌ '+((it.x&&it.x[o.i])||'Bu değil, tekrar dene.');mistake(why,'Soru: '+txt(it.q)+'\nBenim cevabım: '+txt(o.t)+'\nDoğru cevap: '+txt(it.o[0]))}};
    opts.appendChild(b)});
  el.appendChild(d)})}

/* ---------- kutulara yerleştirme ---------- */
function buckets(el,cfg){reg(cfg.id);
  el.innerHTML='<div class="pool"></div><div class="buckets">'+cfg.buckets.map((b,i)=>'<div class="bucket"><h4>'+b+'</h4><div class="drop" data-b="'+i+'"></div></div>').join('')+'</div><div class="row"><button class="btn primary chk">Kontrol et</button><button class="btn rst">Sıfırla</button></div><div class="msg"></div>';
  const pool=el.querySelector('.pool'),msg=el.querySelector('.msg');let sel=null;
  const bar=document.createElement('div');bar.className='pickbar';bar.innerHTML='<div class="pk-t">Seçtiğin kartı nereye koyalım?</div><div class="pk-b">'+cfg.buckets.map((b,i)=>'<button data-b="'+i+'">'+txt(b).replace(/\s*\(.*\)$/,'')+'</button>').join('')+'<button data-b="p" class="pk-x">↩ Geri al</button></div>';document.body.appendChild(bar);
  const showBar=()=>{if(sel)document.querySelectorAll('.pickbar.on').forEach(x=>{if(x!==bar)x.classList.remove('on')});bar.classList.toggle('on',!!sel)};
  bar.querySelectorAll('button').forEach(x=>x.onclick=()=>{if(!sel)return;const z=x.dataset.b==='p'?pool:el.querySelector('.drop[data-b="'+x.dataset.b+'"]');z.appendChild(sel);sel.classList.remove('sel','ok','bad');sel=null;showBar()});
  const chips=shuffle(cfg.items).map(it=>{const c=document.createElement('div');c.className='chip';c.draggable=true;c.textContent=it.t;c.dataset.b=it.b;c._h=it.h;
    c.onclick=e=>{e.stopPropagation();if(sel===c){c.classList.remove('sel');sel=null;showBar();return}if(sel)sel.classList.remove('sel');sel=c;c.classList.add('sel');showBar()};
    c.ondragstart=e=>{sel=c;e.dataTransfer.setData('text/plain','x')};
    pool.appendChild(c);return c});
  [pool,...el.querySelectorAll('.drop')].forEach(z=>{
    const put=()=>{if(sel){z.appendChild(sel);sel.classList.remove('sel','ok','bad');sel=null;showBar()}};
    z.onclick=put;z.ondragover=e=>{e.preventDefault();z.classList.add('hover')};z.ondragleave=()=>z.classList.remove('hover');
    z.ondrop=e=>{e.preventDefault();z.classList.remove('hover');put()}});
  el.querySelector('.chk').onclick=()=>{const wrong=[];const left=pool.children.length;
    const bn=i=>txt(cfg.buckets[i]);const wl=[];el.querySelectorAll('.drop').forEach(z=>[...z.children].forEach(c=>{const ok=c.dataset.b===z.dataset.b;c.classList.toggle('ok',ok);c.classList.toggle('bad',!ok);if(!ok){wrong.push(c);wl.push('“'+c.textContent+'” kartını “'+bn(z.dataset.b)+'” kutusuna koydum; doğrusu “'+bn(c.dataset.b)+'”')}}));
    if(!wrong.length&&!left){msg.className='msg ok';msg.innerHTML='✅ Hepsi doğru! '+(cfg.explain||'');win(cfg.id)}
    else{msg.className='msg bad';if(wl.length)mistake(msg,'Kutulara yerleştirme alıştırması (kutular: '+cfg.buckets.map((b,i)=>bn(i)).join(' / ')+')\n'+wl.join('\n'));msg.innerHTML=(wrong.length?wrong.length+' kart yanlış kutuda':'')+(wrong.length&&left?', ':'')+(left?left+' kart yerleştirilmedi':'')+'.'+(wrong.length?'<ul>'+wrong.map(c=>'<li><b>'+c.textContent+'</b>: '+c._h+'</li>').join('')+'</ul>':'')}};
  el.querySelector('.rst').onclick=()=>{chips.forEach(c=>{c.classList.remove('ok','bad','sel');pool.appendChild(c)});sel=null;showBar();msg.textContent=''}}

/* ---------- sıralama ---------- */
function order(el,cfg){reg(cfg.id);
  el.innerHTML='<ol class="order"></ol><div class="row"><button class="btn primary chk">Kontrol et</button></div><div class="msg"></div>';
  const ol=el.querySelector('ol'),msg=el.querySelector('.msg');
  let items;do{items=shuffle(cfg.items.map((t,i)=>({t,i})))}while(items.every((x,k)=>x.i===k));
  const mk=(t,f)=>{const b=document.createElement('button');b.className='mv';b.textContent=t;b.onclick=f;return b};
  function draw(){ol.innerHTML='';items.forEach((it,k)=>{const li=document.createElement('li');li.innerHTML='<span class="n">'+(k+1)+'</span><span class="t">'+it.t+'</span>';
    li.append(mk('↑',()=>{if(k>0){[items[k-1],items[k]]=[items[k],items[k-1]];draw()}}),mk('↓',()=>{if(k<items.length-1){[items[k+1],items[k]]=[items[k],items[k+1]];draw()}}));ol.appendChild(li)})}
  draw();
  el.querySelector('.chk').onclick=()=>{let bad=0;[...ol.children].forEach((li,k)=>{const ok=items[k].i===k;li.classList.toggle('ok',ok);li.classList.toggle('bad',!ok);if(!ok)bad++});
    if(!bad){msg.className='msg ok';msg.innerHTML='✅ Doğru sıra! '+(cfg.explain||'');win(cfg.id)}else{msg.className='msg bad';msg.textContent='❌ '+bad+' adım yanlış yerde. '+(cfg.hint||'');mistake(msg,'Sıralama alıştırması\nBenim sıram: '+items.map((x,k)=>(k+1)+') '+txt(x.t)).join('  ')+'\nDoğru sıra: '+cfg.items.map((t,k)=>(k+1)+') '+txt(t)).join('  '))}}}

/* ---------- açılır listeden eşleştirme ---------- */
function selects(el,cfg){reg(cfg.id);const rows=shuffle(cfg.rows);
  el.innerHTML='<table class="t">'+rows.map((r,i)=>'<tr><td>'+r.t+'</td><td style="width:110px"><select data-i="'+i+'"><option value="">seç…</option>'+cfg.choices.map(c=>'<option>'+c+'</option>').join('')+'</select></td></tr>').join('')+'</table><div class="row"><button class="btn primary chk">Kontrol et</button></div><div class="msg"></div>';
  const msg=el.querySelector('.msg');
  el.querySelectorAll('select').forEach(s=>s.onchange=()=>s.classList.remove('ok','bad'));
  el.querySelector('.chk').onclick=()=>{const wrong=[];let empty=0;el.querySelectorAll('select').forEach(s=>{const r=rows[s.dataset.i];if(!s.value){empty++;return}const ok=s.value===r.a;s.classList.toggle('ok',ok);s.classList.toggle('bad',!ok);if(!ok){wrong.push(r);r._c=s.value}});
    if(wrong.length)mistake(msg,'Eşleştirme alıştırması (seçenekler: '+cfg.choices.join(', ')+')\n'+wrong.map(r=>'“'+txt(r.t)+'” için '+r._c+' seçtim; doğrusu '+r.a).join('\n'));
    if(!wrong.length&&!empty){msg.className='msg ok';msg.textContent='✅ Hepsi doğru!';win(cfg.id)}
    else{msg.className='msg bad';msg.innerHTML=(empty?empty+' satır boş. ':'')+(wrong.length?wrong.length+' yanlış:<ul>'+wrong.map(r=>'<li>'+r.h+'</li>').join('')+'</ul>':'')}}}

/* ---------- sayı ---------- */
function calc(el,cfg){cfg.items.forEach((it,k)=>{const id=cfg.id+'_'+k;reg(id);const d=document.createElement('div');d.className='calc';
  d.innerHTML='<div class="t">'+it.t+'</div><input type="number"><button class="btn primary">Kontrol</button><div class="msg"></div>';
  const inp=d.querySelector('input'),m=d.querySelector('.msg');
  const go=()=>{if(inp.value!==''&&Number(inp.value)===it.a){inp.className='ok';m.className='msg ok';m.innerHTML='✅ '+it.w;win(id)}else{inp.className='bad';m.className='msg bad';m.innerHTML='❌ Tekrar dene. İpucu: '+it.h;mistake(m,'Hesap sorusu: '+txt(it.t)+'\nBenim cevabım: '+(inp.value===''?'(boş)':inp.value)+'\nDoğru cevap: '+it.a)}};
  d.querySelector('button').onclick=go;inp.onkeydown=e=>{if(e.key==='Enter')go()};el.appendChild(d)})}

/* ---------- diyagram kurma ---------- */
function diagram(el,cfg){reg(cfg.id);const W=cfg.nw||80,H=44;
  el.innerHTML='<svg class="dg" viewBox="0 0 '+cfg.w+' '+cfg.h+'"></svg><div class="row"><button class="btn primary chk">Kontrol et</button><button class="btn und">Son oku sil</button><button class="btn rst">Temizle</button><button class="btn sol">Çözümü göster</button></div><div class="msg"></div>';
  const svg=el.querySelector('svg'),msg=el.querySelector('.msg'),defs=S('defs',{});
  const col={n:'#55606f',ok:'#1f8a4c',bad:'#c0392b'};
  for(const k in col){const m=S('marker',{id:cfg.id+'m'+k,viewBox:'0 0 10 10',refX:9,refY:5,markerWidth:7,markerHeight:7,orient:'auto'});m.appendChild(S('path',{d:'M0,0 L10,5 L0,10 z',fill:col[k]}));defs.appendChild(m)}
  const gE=S('g',{}),gN=S('g',{});svg.append(defs,gE,gN);
  const N=cfg.nodes,key=(a,b)=>a+'>'+b,sol=cfg.edges.map(e=>key(e[0],e[1]));
  let user=[],sel=null,marks={};
  const w=id=>N[id].term?74:W;
  function edges(){gE.innerHTML='';user.forEach(k=>{const[a,b]=k.split('>'),A=N[a],B=N[b],c=marks[k]||'n';
    let x1=A.x+w(a)/2,y1=A.y,x2=B.x-w(b)/2-2,y2=B.y;
    if(B.x<=A.x){x1=A.x;y1=A.y+(B.y>A.y?H/2:-H/2);x2=B.x;y2=B.y-(B.y>A.y?H/2+2:-H/2-2)}
    gE.appendChild(S('line',{class:'e '+(c==='n'?'':c),x1,y1,x2,y2,'marker-end':'url(#'+cfg.id+'m'+c+')'}))})}
  const G={};
  for(const id in N){const n=N[id],g=S('g',{class:'node'+(n.term?' term':'')});
    g.appendChild(S('rect',{x:n.x-w(id)/2,y:n.y-H/2,width:w(id),height:H,rx:8}));
    g.appendChild(S('text',{x:n.x,y:n.sub?n.y-3:n.y+5,'font-size':n.term?12:14,'font-weight':700},n.label||id));
    if(n.sub)g.appendChild(S('text',{x:n.x,y:n.y+14,'font-size':11,fill:'#5d6675'},n.sub));
    g.onclick=()=>{if(sel===null){sel=id;g.classList.add('sel');return}
      G[sel].classList.remove('sel');if(sel===id){sel=null;return}
      const k=key(sel,id),i=user.indexOf(k);if(i>=0)user.splice(i,1);else user.push(k);sel=null;marks={};msg.textContent='';edges()};
    gN.appendChild(g);G[id]=g}
  el.querySelector('.chk').onclick=()=>{marks={};user.forEach(k=>marks[k]=sol.includes(k)?'ok':'bad');edges();
    const extra=user.filter(k=>!sol.includes(k)).length,miss=sol.filter(k=>!user.includes(k)).length;
    if(!extra&&!miss){msg.className='msg ok';msg.innerHTML='✅ Diyagram doğru! '+(cfg.explain||'');win(cfg.id)}
    else{const ar=k=>k.split('>').map(x=>N[x].label||x).join(' → ');mistake(msg,'Tablodan network diagram çizme alıştırması\nYanlış çizdiğim oklar: '+(user.filter(k=>!sol.includes(k)).map(ar).join(', ')||'yok')+'\nEksik bıraktığım oklar: '+(sol.filter(k=>!user.includes(k)).map(ar).join(', ')||'yok')+'\nDoğru oklar: '+sol.map(ar).join(', '));msg.className='msg bad';msg.innerHTML='❌ '+(extra?extra+' ok fazla/yanlış (kesikli kırmızı). ':'')+(miss?miss+' ok eksik. ':'')+'Yeşiller doğru. Yanlış oku silmek için aynı iki kutuya sırayla yeniden tıkla.'}};
  el.querySelector('.und').onclick=()=>{user.pop();marks={};edges();msg.textContent=''};
  el.querySelector('.rst').onclick=()=>{user=[];marks={};edges();msg.textContent=''};
  el.querySelector('.sol').onclick=()=>{user=sol.slice();marks={};sol.forEach(k=>marks[k]='ok');edges();msg.className='msg';msg.innerHTML='Çözüm gösterildi. “Temizle” deyip kendin bir daha çizersen puanı alırsın. '+(cfg.explain||'')}}

/* ---------- kayıt: çözülenler tarayıcıda kalır, yeniden açınca işaretlenir ---------- */
function wasNote(id,el){if(!el||!solved.has(id)||!SAVED.has(id))return;const n=document.createElement('div');n.className='was';n.textContent='✓ Bunu daha önce çözdün. İstersen tekrar dene.';el.prepend(n)}
{const _m=mcq;mcq=function(el,list){const a=qn;_m(el,list);const qs=[...el.querySelectorAll(':scope > .q')].slice(-list.length);qs.forEach((d,i)=>wasNote('q'+(a+i+1),d))}}
{const _b=buckets;buckets=function(el,cfg){_b(el,cfg);wasNote(cfg.id,el)}}
{const _o=order;order=function(el,cfg){_o(el,cfg);wasNote(cfg.id,el)}}
{const _s=selects;selects=function(el,cfg){_s(el,cfg);wasNote(cfg.id,el)}}
{const _d=diagram;diagram=function(el,cfg){_d(el,cfg);wasNote(cfg.id,el)}}
{const _c=calc;calc=function(el,cfg){const before=el.querySelectorAll(':scope > .calc').length;_c(el,cfg);const cs=el.querySelectorAll(':scope > .calc');cfg.items.forEach((it,k)=>wasNote(cfg.id+'_'+k,cs[before+k]))}}
(function(){const pr=document.querySelector('.prog');if(!pr)return;const b=document.createElement('button');b.className='reset';b.textContent='Sıfırla';b.title='Bu dersteki ilerlemeni sil';
  b.onclick=()=>{if(confirm('Bu dersteki ilerlemen silinsin mi?')){try{localStorage.removeItem(KEY)}catch(e){}location.reload()}};pr.appendChild(b)})();

/* ---------- hata defteri: yanlışlar kaydedilir, bölüm sonunda AI'a sorulacak metin olur ---------- */
function txt(h){const d=document.createElement('div');d.innerHTML=String(h);return d.textContent.replace(/\s+/g,' ').trim()}
const HKEY='mis411:hata:'+PAGE;
function loadH(){try{return JSON.parse(localStorage.getItem(HKEY)||'[]')}catch(e){return[]}}
function saveH(a){try{localStorage.setItem(HKEY,JSON.stringify(a))}catch(e){}}
function ctxOf(el){const sec=el.closest('section'),card=el.closest('.card'),h3=card&&card.querySelector('h3'),h2=sec&&sec.querySelector('h2');
  return{sec:sec?sec.id:'',secT:h2?txt(h2.innerHTML):'',ex:h3?txt(h3.innerHTML):''}}
/* Sayfa içi özel alıştırmalar da kullanabilir: mistake(yanındaki öğe, 'açıklama metni') */
function mistake(anchor,body){if(!anchor)return;let b=anchor._sv;
  if(!b){b=document.createElement('button');b.className='savebtn';anchor.after(b);anchor._sv=b}
  b.textContent='📌 Hatanı kaydet';b.disabled=false;
  b.onclick=()=>{const c=ctxOf(anchor);const a=loadH();a.push({sec:c.sec,secT:c.secT,ex:c.ex,body,t:Date.now()});saveH(a);b.textContent='✓ Hata defterine kaydedildi (bölümün en altında)';b.disabled=true;renderNotes(c.sec)}}
function promptFor(list,secT){return 'MIS411 IT Project Management (PMBOK tabanlı, hoca Ebru Dilan) midterm sınavına çalışıyorum. Çalışma sitesinde aşağıdaki hataları yaptım. Her biri için:\n'+
  '1) Doğru cevabın neden doğru, benim cevabımın neden yanlış olduğunu basit Türkçeyle açıkla (teknik terimlerin İngilizcesini parantezde yaz).\n2) Aklımda kalması için kısa bir ipucu ver.\n3) Bana benzer 1 yeni soru sor, cevabımı bekle.\n\n'+
  'Ders: '+txt(document.title.replace('MIS411 · ',''))+'\nBölüm: '+secT+'\n\n'+list.map((x,k)=>(k+1)+') '+(x.ex?'['+x.ex+'] ':'')+x.body).join('\n\n')}
function renderNotes(secId){const box=document.querySelector('.notes[data-sec="'+secId+'"]');if(!box)return;
  const all=loadH(),list=all.map((x,i)=>Object.assign({i},x)).filter(x=>x.sec===secId);
  if(!list.length){box.innerHTML='<h4>📒 Bu bölümün hata defteri</h4><p class="nmuted">Henüz kayıt yok. Bir yanlış yaptığında yanında çıkan <b>📌 Hatanı kaydet</b> düğmesine bas; kayıt buraya gelir. Sonra hepsini tek tıkla kopyalayıp istediğin AI\'a yapıştırarak açıklatabilirsin.</p>';return}
  const secT=list[0].secT;
  box.innerHTML='<h4>📒 Bu bölümün hata defteri ('+list.length+')</h4><ol class="nlist">'+list.map(x=>'<li><pre>'+x.body.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</pre><button class="ndel" data-i="'+x.i+'" title="Bu kaydı sil">✕</button></li>').join('')+'</ol>'+
   '<p class="nmuted">👇 Bu metni kopyalayıp istediğin AI\'a (ChatGPT, Claude, Gemini…) yapıştır; hatalarını açıklasın ve sana benzer soru sorsun.</p><textarea readonly rows="8"></textarea>'+
   '<div class="row"><button class="btn primary ncopy">📋 AI\'a sormak için kopyala</button><button class="btn nclear">Bu bölümün kayıtlarını sil</button><span class="ncopied"></span></div>';
  const ta=box.querySelector('textarea');ta.value=promptFor(list,secT);
  box.querySelector('.ncopy').onclick=async()=>{let ok=false;try{await navigator.clipboard.writeText(ta.value);ok=true}catch(e){ta.select();try{ok=document.execCommand('copy')}catch(e2){}}box.querySelector('.ncopied').textContent=ok?'✓ Kopyalandı':'Metni seçip elle kopyala'};
  box.querySelectorAll('.ndel').forEach(b=>b.onclick=()=>{const a=loadH();a.splice(+b.dataset.i,1);saveH(a);renderNotes(secId)});
  box.querySelector('.nclear').onclick=()=>{if(confirm('Bu bölümdeki kayıtlı hatalar silinsin mi?')){saveH(loadH().filter(x=>x.sec!==secId));renderNotes(secId)}}}
(function(){document.querySelectorAll('main > section').forEach(sec=>{if(!sec.id||!sec.querySelector('.card.ex'))return;
  const box=document.createElement('div');box.className='notes';box.dataset.sec=sec.id;const pg=sec.querySelector(':scope > .pager');
  if(pg)sec.insertBefore(box,pg);else sec.appendChild(box);renderNotes(sec.id)})})();

/* ---------- telefon: geniş şemaları küçültmek yerine yana kaydırılabilir yap ---------- */
document.addEventListener('DOMContentLoaded',()=>{if(window.innerWidth>600)return;
  document.querySelectorAll('main svg[viewBox]').forEach(s=>{const vb=s.viewBox.baseVal;if(!vb||vb.width<520)return;
    const box=s.parentElement;if(box.classList.contains('hscroll'))return;
    const w=document.createElement('div');w.className='hscroll';box.insertBefore(w,s);w.appendChild(s);
    s.style.minWidth=Math.min(1000,Math.round(vb.width*.72))+'px';s.style.maxWidth='none';
    const h=document.createElement('div');h.className='hhint';h.textContent='↔ Şemayı yana kaydırabilirsin';w.after(h)})});
