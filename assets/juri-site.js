/* Jüri sitesi: aynı içerik (juri-content.js), üstüne etkileşim */
const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];
const K='mis411juri';let st={lang:'tr',ok:[]};try{Object.assign(st,JSON.parse(localStorage.getItem(K)||'{}'))}catch(e){}
const ql=new URLSearchParams(location.search).get('lang');if(['tr','en','bi'].includes(ql))st.lang=ql;
/* sürüm adresten anlaşılır: boş = seçim ekranı, #oz… = öz, diğer her şey = detaylı */
let V,io,last;const verOf=h=>h===''?null:h==='#o'?V||'full':/^#oz/.test(h)?(h==='#ozet'?'full':'oz'):'full';
const S=()=>V==='oz'?BSEC:V?SEC:[];
const PDFS={oz:[['MIS411-oz-TR.pdf','Türkçe'],['MIS411-short-EN.pdf','English'],['MIS411-oz-TR-EN.pdf','Türkçe + English']],full:[['MIS411-juri-TR.pdf','Türkçe'],['MIS411-jury-EN.pdf','English'],['MIS411-juri-TR-EN.pdf','Türkçe + English']]};
const pdfs=k=>PDFS[k].map(p=>'<a href="pdf/'+p[0]+'">'+p[1]+' (PDF)</a>').join('');
const VN={oz:['Öz','Short'],full:['Detaylı','Detailed']};
const vb=()=>['oz','full'].map(v=>'<button data-v="'+v+'" aria-pressed="'+(V===v)+'">'+T(...VN[v])+'</button>').join('');
const save=()=>{try{localStorage.setItem(K,JSON.stringify(st))}catch(e){}};
const NM=['Alperen','Tecem','Nevin','Feyza'];
const SUC={};ACT.forEach(a=>a.p.forEach(p=>(SUC[p]=SUC[p]||[]).push(a.id)));
/* iş günü -> tarih (0 = 30 Ekim 2026 Cuma sabahı); f=1 bitiş tarihi */
function date(n,f){const d=new Date(Date.UTC(2026,9,30));let k=f?Math.max(0,n-1):n;while(k>0){d.setUTCDate(d.getUTCDate()+1);if(d.getUTCDay()%6)k--}return d.toLocaleDateString(MODE==='en'?'en-GB':'tr-TR',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})}
const F={act:'3.1.3',dl:0,page:0,who:'all',risk:'R1',D:null,wk:7,pers:0,rw:'all',row:'3.1.4',rs:0,q:null,show:0,only:0};
const btns=(o,cur,name)=>'<div class="seg" role="group">'+o.map(([v,l])=>'<button data-'+name+'="'+v+'" aria-pressed="'+(String(v)===String(cur))+'">'+l+'</button>').join('')+'</div>';
const chip=i=>'<button data-act="'+i+'">'+i+'</button>';

/* ---- laboratuvarlar ---- */
function labNet(){return '<div class="lab" id="net"><h3>'+T('Canlı network: bir iş gecikirse ne olur?','Live network: what if an activity slips?')+'</h3>'+
 '<p>'+B(['Bir kutuya tıkla ya da listeden seç. Kaydırıcıyla geciktir; forward ve backward pass anında yeniden hesaplanır.','Click a box or pick from the list. Move the slider to delay it; the forward and backward pass are recalculated at once.'])+'</p>'+
 '<div class="duo"><div><label for="asel">'+T('İş','Activity')+'</label><select id="asel">'+ACT.map(a=>'<option value="'+a.id+'">'+a.id+' '+esc(a.n)+'</option>').join('')+'</select></div>'+
 '<div><label for="adl" id="adlt"></label><input type="range" id="adl" min="0" max="30" step="1"></div></div>'+
 '<div class="res" id="nres" aria-live="polite"></div><div id="npg"></div><div class="netw" id="nsvg" tabindex="0" role="region" aria-label="Network diagram"></div><div class="info chips" id="ninf"></div></div>'}
function drawNet(jump){const a=byId[F.act];if(!a)return;if(jump)F.page=NETP.findIndex(p=>p.n[F.act]);
 const r=cpm({[F.act]:F.dl}),v=r.V[F.act],c0=ACT.filter(x=>x.tf===0).map(x=>x.id),c1=ACT.filter(x=>r.V[x.id].tf===0).map(x=>x.id),nw=c1.filter(i=>!c0.includes(i));
 $('#asel').value=F.act;$('#adl').value=F.dl;$('#adlt').textContent=T('Gecikme: '+F.dl+' iş günü','Delay: '+F.dl+' working days');
 const push=r.T-160;
 $('#nres').innerHTML='<div><b class="'+(push?'bad':'')+'">'+r.T+'</b><span>'+T('projenin bittiği gün','day the project finishes')+'</span></div><div><b class="'+(push?'bad':'')+'">'+date(r.T,1)+'</b><span>'+(push?T(push+' iş günü geç',push+' working days late'):T('plandaki tarih','the planned date'))+'</span></div><div><b>'+a.tf+'</b><span>'+T(a.id+' işinin plandaki float\'ı','planned float of '+a.id)+'</span></div>'+
 '<div style="flex:1 1 16rem"><span style="color:var(--ink);font-size:1rem">'+(F.dl===0?T('Gecikme yok. Kaydırıcıyı '+(a.tf?a.tf+' günün üstüne çıkar, projenin ne zaman kaydığını gör.':'1 yap: float 0 olduğu için proje hemen kayar.'),'No delay. '+(a.tf?'Move the slider past '+a.tf+' days to see when the project slips.':'Set it to 1: with zero float the project slips at once.')):push&&!a.tf?T('Float 0: gecikmenin tamamı projeye geçti.','Zero float: the whole delay reached the project.'):push?T(a.tf+' günü float yuttu, kalan '+push+' gün projeye geçti.','Float absorbed '+a.tf+' days; the other '+push+' reached the project.'):T('Float gecikmenin hepsini yuttu; bitiş değişmedi.','Float absorbed the whole delay; the finish did not move.'))+(nw.length?' '+T('Yeni critical işler: ','Newly critical: ')+nw.join(', ')+'.':'')+'</span></div>';
 $('#npg').innerHTML=btns(NETP.map((p,i)=>[i,(i+1)+'. '+T(p.t[0],p.t[1])]),F.page,'page');
 const box=$('#nsvg');box.innerHTML=netPage(F.page,r.V);const s=$('svg',box);
 $$('.nd',s).forEach(n=>{const i=n.dataset.id;n.setAttribute('role','button');n.setAttribute('aria-label',i+' '+byId[i].n);if(i===F.act)n.classList.add('on');if(a.p.includes(i))n.classList.add('pr');if((SUC[F.act]||[]).includes(i))n.classList.add('su')});
 if($('.nd.on',s))s.classList.add('sel');
 const e=a.p.length?a.p.map(p=>r.V[p].ef):[0],su=SUC[F.act]||[];
 $('#ninf').innerHTML='<p><b>'+a.id+' '+esc(a.n)+'</b></p><p>'+T('Tarih','Dates')+': '+date(v.es)+' – '+date(v.ef,1)+' · '+T('efor','effort')+' '+a.e+' '+T('saat','h')+' · Accountable: '+NM[a.r.indexOf('A')]+' · '+a.dep+'</p>'+'<div class="nw">'+B(WHY[a.id].w)+B(WHY[a.id].n).replace(/^/,MODE==='bi'?'':' ')+' <a href="#'+wid(a.id)+'">'+T('Hepsi','More')+'</a></div>'+
 '<p>'+T('Predecessor','Predecessors')+': '+(a.p.length?a.p.map(chip).join(''):'START')+' &nbsp; Successor: '+(su.length?su.map(chip).join(''):'FINISH')+'</p>'+
 '<p>ES = '+(F.act==='1.2.2'?'EF 1.2.1 + lag 12 = '+v.es:a.p.length>1?'max('+e.join(', ')+') = '+v.es:a.p.length?'EF '+a.p[0]+' = '+v.es:'0')+' · EF = '+v.es+' + '+v.d+' = '+v.ef+'<br>LF = '+(su.length>1?'min('+su.map(i=>r.V[i].ls).join(', ')+') = '+v.lf:su.length?'LS '+su[0]+' = '+v.lf:r.T)+' · LS = '+v.lf+' − '+v.d+' = '+v.ls+' · float = '+v.ls+' − '+v.es+' = <b>'+v.tf+'</b></p>'+(F.act==='1.2.1'?'<p>'+T('1.2.1 için "Dikkat" kutusuna bak: lag yöntemiyle float 2 çıkar.','For 1.2.1 see the "Watch out" box: with the lag method the float is 2.')+'</p>':'');
 if(jump){const n=$('.nd.on rect',s);if(n){const R=n.getBoundingClientRect(),Q=box.getBoundingClientRect();box.scrollTop+=R.top-Q.top-Q.height/3;box.scrollLeft+=R.left-Q.left-Q.width/2+R.width/2}}}
function labRam(){return '<div class="lab"><h3>'+T('RAM: kişiye göre bak','RAM: look by person')+'</h3><div id="rseg"></div><div class="res" id="rres"></div><div class="tw ramw" id="rtab" tabindex="0" role="region" aria-label="RAM"></div></div>'}
function drawRam(){const w=F.who;$('#rseg').innerHTML=btns([['all',T('Hepsi','All')],...NM.map((n,i)=>[i,n])],w,'who');
 const L=w==='all'?ACT:ACT.filter(a=>a.r[w]!=='-');const cnt=l=>ACT.filter(a=>a.r[w]===l).length;
 $('#rres').innerHTML=w==='all'?'<div><b>48</b><span>'+T('iş, her satırda tek A','activities, one A per row')+'</span></div><div><b>848</b><span>'+T('kişi-saat','person-hours')+'</span></div>':'<div><b>'+num(ACT.reduce((t,a)=>t+a.e*a.sh[w]/100,0))+'</b><span>'+T('saat = Σ efor × pay','hours = Σ effort × share')+'</span></div>'+['A','P','R','I'].map(l=>'<div><b>'+cnt(l)+'</b><span>'+l+'</span></div>').join('');
 $('#rtab').innerHTML='<table class="ram"><thead><tr><th>'+T('İş','Activity')+'</th><th>'+T('Efor','Effort')+'</th>'+NM.map((n,i)=>'<th class="'+(i==w&&w!=='all'?'me':'')+'">'+n+'</th>').join('')+'<th>'+T('Danışman','Advisor')+'</th></tr></thead><tbody>'+L.map(a=>'<tr><td><b>'+a.id+'</b> '+esc(a.n)+'</td><td>'+a.e+'&nbsp;h</td>'+a.r.map((l,i)=>'<td class="'+(i==w&&w!=='all'?'me':'')+'">'+(l==='-'?'–':'<b class="'+l+'">'+l+'</b>'+(i<4&&a.sh[i]?'<small>'+(MODE==='en'?a.sh[i]+'%':'%'+a.sh[i])+' = '+num(a.e*a.sh[i]/100)+' h</small>':''))+'</td>').join('')+'</tr>').join('')+'</tbody></table>'}
function labRisk(){return '<div class="lab"><h3>'+T('Olasılık değişirse rezerv ne olur?','What happens to the reserve if a probability changes?')+'</h3><div id="kseg"></div><p><label for="kd" id="kdt"></label><input type="range" id="kd" min="0" max="100" step="5"></p><div class="res" id="kres" aria-live="polite"></div></div>'}
function drawRisk(){const r=RISK.find(x=>x.id===F.risk);if(F.D==null)F.D=r.D;$('#kseg').innerHTML=btns(RISK.map(x=>[x.id,x.id]),F.risk,'risk');$('#kd').value=Math.round(F.D*100);
 const n2=x=>{const s=String(+x.toFixed(2));return MODE==='en'?s:s.replace('.',',')};$('#kdt').textContent=T('Yanıttan sonraki olasılık (D)','Probability after the response (D)')+': '+n2(F.D);
 const rs=RISK.reduce((t,x)=>t+x.C*(x.id===r.id?F.D:x.D),0);
 $('#kres').innerHTML='<div><b>'+n2(r.A*r.B)+'</b><span>EMV = '+r.A+' × '+n2(r.B)+'</span></div><div><b>'+n2(r.C*F.D)+'</b><span>EMV2 = '+r.C+' × '+n2(F.D)+'</span></div><div><b class="'+(Math.abs(rs-31.4)>.01?'bad':'')+'">'+n2(rs)+'</b><span>contingency reserve ('+T('plan','plan')+' '+n2(31.4)+')</span></div><div><b>'+n2(848+rs)+'</b><span>BAC</span></div><div style="flex-basis:100%"><span>'+r.id+': '+r.strat+' · '+r.lev+' · '+T('sahibi','owner')+' '+esc(r.own.replace('backup',T('yedek','backup')))+'</span></div>'}
function labWeek(){return '<div class="lab"><h3>'+T('Haftayı seç, planı oku','Pick a week, read the plan')+'</h3><label for="wk" id="wkt"></label><input type="range" id="wk" min="0" max="31" step="1"><div class="res" id="wres" aria-live="polite"></div><div class="info chips" id="winf"></div></div>'}
function drawWeek(){const w=F.wk,s=w*5,e=s+5,run=ACT.filter(a=>a.es<e&&a.ef>s),pv=Math.round(WK.cum[w]/8.48),pc=MODE==='en'?pv+'%':'%'+pv;$('#wk').value=w;$('#wkt').textContent=T('Hafta','Week')+': W'+w+' ('+date(s)+')';
 $('#wres').innerHTML='<div><b>'+num(WK.plan[w])+'</b><span>'+T('bu hafta planlanan saat','hours planned this week')+'</span></div><div><b>'+num(WK.cum[w])+'</b><span>'+T('hafta sonunda kümülatif','cumulative at the end of the week')+'</span></div><div><b>'+pc+'</b><span>'+T('848 saatin yüzdesi','of the 848 hours')+'</span></div>';
 $('#winf').innerHTML='<p>'+T('Bu hafta süren işler','Activities running this week')+':</p><p>'+run.map(a=>'<span style="display:block">'+chip(a.id)+' '+esc(a.n)+(a.tf===0?' <span style="color:var(--cr)">critical</span>':'')+'</span>').join('')+'</p>';
 $$('.wb').forEach((b,i)=>b.setAttribute('fill',i===w?CR:BL))}
/* ---- rastgele satır ---- */
function labRow(){return '<div class="lab" id="satir"><h3>'+T('Bana bir satır göster','Point at a row')+'</h3><p>'+B(['Hoca gibi rastgele bir satır gösterir. Önce kendin anlat: ne, neden bu sırada, neden bu süre, neden bu kişiler? Sonra cevabı aç.','Points at a random row, as the professor would. Explain it yourself first: what is it, why here, why this long, why these people? Then open the answer.'])+'</p><div id="wseg"></div><div id="wbox" aria-live="polite"></div></div>'}
const wPool=()=>ACT.filter(a=>F.rw==='all'?1:F.rw==='cr'?a.tf===0:a.r[F.rw]==='A');
function nextRow(){const p=wPool().filter(a=>a.id!==F.row);F.row=p[Math.floor(Math.random()*p.length)].id;F.rs=0;drawRow()}
function drawRow(){const a=byId[F.row];$('#wseg').innerHTML=btns([['all',T('Hepsi','All')],['cr','Critical'],...NM.map((n,i)=>[i,n])],F.rw,'rw');
 $('#wbox').innerHTML='<p class="big">'+a.id+' '+esc(a.n)+'</p>'+(F.rs?rowBody(a):'')+'<p>'+(F.rs?'':'<button class="btn p" data-r="show">'+T('Cevabı göster','Show the answer')+'</button> ')+'<button class="btn" data-r="next">'+T('Başka satır','Another row')+'</button></p>'}
/* ---- hoca modu ---- */
function pool(){return QA.filter(q=>!F.only||!st.ok.includes(q.no))}
function nextQ(){const p=pool().filter(q=>q.no!==F.q);F.q=p.length?p[Math.floor(Math.random()*p.length)].no:(pool()[0]||{}).no||null;F.show=0;drawQuiz()}
function drawQuiz(){const q=QA.find(x=>x.no===F.q),sec=q&&SEC.find(s=>s.id===q[0]),n=st.ok.length;
 $('#quiz').innerHTML='<div class="qh"><span>'+T('Hoca modu: rastgele soru','Jury mode: random question')+'</span><span>'+T('Bildiğin','Known')+': '+n+' / '+QA.length+'</span></div><div class="bar"><i style="width:'+n/QA.length*100+'%"></i></div><div class="qb">'+(q?
 '<p style="margin:0;color:var(--mu)">'+QN+q.no+', '+T(sec.t[0],sec.t[1])+'</p><p class="big">'+B([q[1],q[2]])+'</p>'+(F.show?'<div class="ans">'+B([q[3],q[4]])+'</div>':'')+
 '<div class="row">'+(F.show?'<button class="btn p" data-q="ok">'+T('Bildim','I knew it')+'</button><button class="btn" data-q="no">'+T('Bilemedim','Not yet')+'</button>':'<button class="btn p" data-q="show">'+T('Cevabı göster','Show the answer')+'</button><button class="btn" data-q="skip">'+T('Başka soru','Another question')+'</button>')+'</div>'
 :'<p class="big">'+T('Hepsini bildin.','You knew them all.')+'</p>')+
 '<p style="margin:1rem 0 0"><label><input type="checkbox" id="qonly" '+(F.only?'checked':'')+'> '+T('Yalnızca bilemediklerimi sor','Ask only the ones I do not know yet')+'</label> '+(n?'<button class="btn" style="margin-left:.8rem;padding:.2em .7em;min-height:0" data-q="reset">'+T('Sıfırla','Reset')+'</button>':'')+'</p></div>';
 $$('details.q').forEach(d=>{$('.ok',d).textContent=st.ok.includes(+d.dataset.n)?T('bildin','known'):''})}
const bank=()=>'<div class="quiz" id="quiz"></div><p><label for="qf">'+T('Sorularda ara','Search the questions')+'</label><input class="find" id="qf" type="search" placeholder="'+T('float, lag, EMV…','float, lag, EMV…')+'"></p>'+SEC.filter(x=>x.c).map(x=>{const l=QA.filter(q=>q[0]===x.id);return l.length?'<div class="qg"><h3>'+I(x.t)+'</h3>'+l.map(q=>'<details class="q" id="q'+q.no+'" data-n="'+q.no+'"><summary><b>'+QN+q.no+'</b><span>'+B([q[1],q[2]])+'</span><span class="ok"></span></summary><div class="a">'+B([q[3],q[4]])+'</div></details>').join('')+'</div>':''}).join('')+'<p class="none" id="qn" hidden>'+T('Bu kelimeyle soru yok. Daha kısa bir kelime dene.','No question with this word. Try a shorter one.')+'</p>';
function drawPers(){$('#pseg').innerHTML=btns(NM.map((n,i)=>[i,n]),F.pers,'pers');$('#pbox').innerHTML=(V==='oz'?personB:person)(PEOPLE.find(p=>p.k===F.pers))}

/* ---- sayfa ---- */
function choose(){const c=(v,t,s,l)=>'<div class="nh vc '+(v==='oz'?'cr':'')+'"><div class="nb"><span>'+T(...t)+'</span></div><h2>'+T(...VN[v])+'</h2><p>'+B(s)+'</p>'+list(l,'ul')+'<button class="btn '+(v==='oz'?'p':'')+'" data-v="'+v+'">'+T(...(v==='oz'?['Öz sürümü aç','Open the short version']:['Detaylı sürümü aç','Open the detailed version']))+'</button></div>';
 $('#o').innerHTML='<div class="hero"><h1>'+T('Hangi sürüme bakmak istersin?','Which version do you want?')+'</h1><p>'+B(['İkisi de aynı projeyi anlatıyor. İstediğin zaman öbürüne geçebilirsin.','Both explain the same project. You can switch at any time.'])+'</p></div><div class="vs">'+
 c('oz',['Önce bunu oku','Read this first'],['Projeyi sade bir dille baştan sona anlatır.','Explains the project from start to finish in plain language.'],[['Excel ve Word sayfaları sırayla: burada ne var, neden böyle yaptık','The Excel and Word pages in order: what is there and why we did it this way'],['Her bölümde bilmen iyi olacak bir not','A note in each section that is good to know'],['Kişi kişi işler, sayılar ve formüller','The activities by person, numbers and formulas']])+
 c('full',['Vaktin varsa','If you have time'],['Her şeyin nedeni, hesabı ve olası sorular.','The reason and calculation behind everything, and possible questions.'],[['48 işin tek tek gerekçesi','The reasons for all 48 activities'],[QA.length+' soru ve kendini deneme',QA.length+' questions and a self-test'],['Canlı network diagram, RAM ve risk hesabı','Live network diagram, RAM and risk calculation']])+'</div>'}
function renderOz(){let h='<div class="hero"><h1>'+T('Projemiz, baştan sona','Our project, start to finish')+'</h1><p>'+B(['Hazırladığımız sayfaları sırayla geziyoruz: burada ne var, neden böyle yaptık, neyi bilmen iyi olur.','We go through the pages we prepared in order: what is there, why we did it this way and what is good to know.'])+'</p></div>';
 BSEC.forEach((s,i)=>{h+='<section class="s oz" id="'+s.id+'">'+headB(s,i)+s.b.map(b=>blockB(b,'<div id="pseg" style="margin-bottom:1.2rem"></div><div id="pbox"></div>')).join('')+'<p class="more"><a href="#'+s.full+'">'+T('Detaylı sürümde oku','Read it in the detailed version')+'</a></p></section>'});
 $('#o').innerHTML=h;$$('figure .nd').forEach(n=>n.setAttribute('tabindex','-1'));$$('figure .fg').forEach(f=>{f.tabIndex=0;f.setAttribute('role','region');f.setAttribute('aria-label',T('Şekil','Figure'))});drawPers();spy()}
function render(){MODE=st.lang;V=verOf(location.hash);document.documentElement.lang=MODE==='en'?'en':'tr';document.body.className=MODE+' v-'+(V||'pick');last=null;
 document.title='MIS411 · '+(MODE==='en'?'Jury Q&A preparation':'Jüri Q&A hazırlığı');
 $$('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===MODE));
 $('#mt').textContent=T('Menü','Menu');
 $('#mn').innerHTML='<h3>'+T('Sürüm','Version')+'</h3><div class="seg">'+vb()+'</div><h3>'+T('Öz PDF','Short PDF')+'</h3>'+pdfs('oz')+'<h3>'+T('Detaylı PDF','Detailed PDF')+'</h3>'+pdfs('full')+'<h3>'+T('Arşiv','Archive')+'</h3><a href="midterm.html">'+T('Eski midterm çalışma sayfaları','Old midterm study pages')+'</a>';
 $('#ver').innerHTML=vb();
 $('#nav').hidden=!V;$('#nav').innerHTML='<ol>'+S().map((s,i)=>'<li class="'+(s.crit||V==='oz'?'':'f')+'"><a href="#'+s.id+'">'+(V==='oz'?i+1:i)+'. '+I(s.t)+'</a></li>').join('')+'</ol>';
 if(!V){if(io)io.disconnect();return choose()}if(V==='oz')return renderOz();
 let h='<div class="hero"><h1>'+T('Bu listeyi nasıl yaptınız?','How did you make this list?')+'</h1><p>'+B(['24 Aralık Perşembe 13:30, jüri Q&amp;A. Hoca projenin konusunu değil, derste öğrettiği kavramları nasıl kullandığımızı soracak. Menüdeki <b>kırmızı hat</b> critical path: kırmızı çerçeveli bölümleri herkes bilmeli. Mavi çerçevelilerin float\'ı var, vaktin kalırsa oku.','Thursday 24 December, 13:30, jury Q&amp;A. The questions will be about how we used the course concepts, not about the topic. The <b>red line</b> in the menu is the critical path: everybody must know the sections in a red frame. The blue ones have float; read them if time allows.'])+'</p><div class="go"><a class="btn p" href="#soru">'+T('Kendini dene','Test yourself')+'</a><a class="btn" href="#satir">'+T('Bana bir satır göster','Point at a row')+'</a><a class="btn" href="#net">'+T('Canlı network','Live network')+'</a><a class="btn" href="#ozet">'+T('Tek sayfa özet','One-page summary')+'</a></div></div>';
 SEC.forEach((s,i)=>{let b;
  if(s.c){b=s.c.b.map(x=>block(x)+(x.fig==='scurve'?labWeek():x.fig==='risk'?labRisk():x.fig==='load'?'':'')).join('');
   if(s.id==='is48')b=labRow()+b;if(s.id==='cpm')b+=labNet();if(s.id==='ram')b+=labRam();
   if(s.id==='oklar')b+='<p><a class="btn" href="#net">'+T('48 işin tamamını canlı network\'te aç','Open all 48 activities in the live network')+'</a></p>';b+=qShort(s.id)}
  else if(s.id==='soru')b=bank();else if(s.id==='kisi')b='<div id="pseg" style="margin-bottom:1.2rem"></div><div id="pbox"></div>';
  else if(s.id==='geri')b=table(FEED);else if(s.id==='yok')b=table(UNUSED);else b=cheat();
  h+='<section class="s" id="'+s.id+'">'+head(s,i)+b+'</section>'});
 $('#o').innerHTML=h;$$('figure .fg').forEach(f=>{f.tabIndex=0;f.setAttribute('role','region');f.setAttribute('aria-label',T('Şekil','Figure'))});
 $$('figure[data-fig="net1"] .nd').forEach(n=>n.setAttribute('role','link'));$$('figure[data-fig="net1"] .nd').forEach(n=>n.setAttribute('aria-label',n.dataset.id));
 $$('.wb').forEach((b,i)=>{b.style.cursor='pointer';const t=document.createElementNS('http://www.w3.org/2000/svg','title');t.textContent=WK.lab[i]+': '+num(WK.plan[i])+' h, Σ '+num(WK.cum[i])+' h';b.appendChild(t)});
 if(F.q==null)F.q=16;drawNet(1);drawRam();drawRisk();drawWeek();drawPers();drawRow();drawQuiz();spy()}
function spy(){if(io)io.disconnect();io=new IntersectionObserver(()=>{let c=S()[0].id;$$('section.s').forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.35)c=s.id});cur(c)},{rootMargin:'-20% 0px -60% 0px',threshold:[0,.01]});$$('section.s').forEach(s=>io.observe(s))}
function cur(id){if(id===last&&$('#nav a[aria-current]'))return;last=id;$$('#nav a').forEach(a=>{const on=a.hash==='#'+id;if(on){a.setAttribute('aria-current','true');const n=$('#nav'),R=a.getBoundingClientRect(),Q=n.getBoundingClientRect();if(n.scrollWidth>n.clientWidth+4)n.scrollLeft+=R.left-Q.left-40;else if(R.bottom>Q.bottom||R.top<Q.top)n.scrollTop+=R.top-Q.top-60}else a.removeAttribute('aria-current')})}
function openQ(){const m=location.hash.match(/^#(q\d+|w\d_\d_\d)$/);if(m){const d=$(location.hash);if(d){d.open=true;d.scrollIntoView()}}}
document.addEventListener('click',e=>{const t=e.target.closest('button,.nd,.wb,a');const m=$('.menu');if(m.open&&!e.target.closest('.menu'))m.open=false;if(!t)return;const d=t.dataset;
 if(t.matches('a')){if(t.closest('.menu'))m.open=false;if(/^#(q\d+|w\d_\d_\d)$/.test(t.hash||'')&&t.hash===location.hash)openQ();return}
 if(d.v){m.open=false;if(d.v===V)return;const c=V&&scrollY>200?last:null;location.hash=d.v==='oz'?(BSEC.find(b=>b.full===({tur:'liste',is48:'liste'}[c]||c))||BSEC[0]).id:c?BSEC.find(b=>b.id===c).full:'bas';return}
 if(d.l){const y=$$('section.s').map(s=>[s,s.getBoundingClientRect().top]).filter(x=>x[1]<200).pop();st.lang=d.l;save();if(location.search)history.replaceState(null,'',location.pathname+location.hash);render();if(y&&scrollY>200)document.getElementById(y[0].id).scrollIntoView({behavior:'instant'});return}
 if(t.matches('.nd')){if(V==='oz')return;pick(d.id,!t.closest('#nsvg'));return}
 if(t.matches('.wb')){F.wk=+d.w;drawWeek();return}
 if(d.act){pick(d.act,1);return}
 if(d.page!=null){F.page=+d.page;drawNet();return}
 if(d.who!=null){F.who=d.who==='all'?'all':+d.who;drawRam();return}
 if(d.risk){F.risk=d.risk;F.D=null;drawRisk();return}
 if(d.rw!=null){F.rw=/\d/.test(d.rw)?+d.rw:d.rw;nextRow();return}
 if(d.r){if(d.r==='next')nextRow();else{F.rs=1;drawRow()}return}
 if(d.pers!=null){F.pers=+d.pers;drawPers();return}
 if(d.q){if(d.q==='show'){F.show=1;drawQuiz();$('[data-q="ok"]').focus({preventScroll:true})}else if(d.q==='reset'){st.ok=[];save();nextQ()}else{if(d.q==='ok'&&!st.ok.includes(F.q))st.ok.push(F.q);if(d.q==='no')st.ok=st.ok.filter(x=>x!==F.q);save();nextQ();const b=$('[data-q="show"]');if(b)b.focus({preventScroll:true})}}});
function pick(id,go){F.act=id;F.dl=0;drawNet(1);if(go)$('#net').scrollIntoView();else{const n=$('#nsvg .nd.on');if(n)n.focus({preventScroll:true})}}
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('.nd')){e.preventDefault();pick(e.target.dataset.id,!e.target.closest('#nsvg'))}if(e.key==='Escape')$('.menu').open=false});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='adl'){F.dl=+t.value;drawNet()}if(t.id==='wk'){F.wk=+t.value;drawWeek()}if(t.id==='kd'){F.D=t.value/100;drawRisk()}
 if(t.id==='qf'){const s=t.value.toLocaleLowerCase('tr').trim();let n=0;$$('.qg').forEach(g=>{let k=0;$$('details.q',g).forEach(d=>{const q=QA[d.dataset.n-1],hit=!s||q.slice(1,5).join(' ').toLocaleLowerCase('tr').includes(s)||q.slice(1,5).join(' ').toLowerCase().includes(s);d.hidden=!hit;k+=hit});g.hidden=!k;n+=k});$('#qn').hidden=!!n}});
document.addEventListener('change',e=>{const t=e.target;if(t.id==='asel')pick(t.value,0);if(t.id==='qonly'){F.only=t.checked;nextQ()}});
addEventListener('hashchange',()=>{const h=location.hash;if(verOf(h)!==V){render();const el=h&&$(h.replace(/[^#\w-]/g,''));if(el&&!/^#(bas|oz-bas)$/.test(h))el.scrollIntoView({behavior:'instant'});else scrollTo({top:0,behavior:'instant'})}openQ()});
render();if(location.hash){const el=$(location.hash.replace(/[^#\w-]/g,''));if(el){el.scrollIntoView({behavior:'instant'});openQ()}}
