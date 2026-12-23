/* İçeriği (juri-content.js) HTML'e ve SVG şekillere çevirir. MODE: 'tr' | 'en' | 'bi' */
let MODE='tr';
const pair=x=>Array.isArray(x)?x:[x,x];
const same=x=>!Array.isArray(x)||x[0]===x[1];
/* hücre / başlık içi metin */
const I=x=>{const [t,e]=pair(x);if(MODE==='tr')return t;if(MODE==='en')return e;return same(x)?t:'<span class="xt">'+t+'</span><span class="xe" lang="en">'+e+'</span>'};
/* blok metin: iki dilde yan yana */
const B=x=>{const [t,e]=pair(x);if(MODE==='tr')return t;if(MODE==='en')return e;return same(x)?t:'<span class="two"><span>'+t+'</span><span lang="en">'+e+'</span></span>'};
/* tek satırlık etiket */
const T=(t,e)=>MODE==='en'?e:MODE==='tr'||t===e?t:t+' / '+e;
const QN_=()=>MODE==='en'?'Q':'S';Object.defineProperty(globalThis,'QN',{get:QN_});
const num=x=>{const s=String(Math.round(x*10)/10);return MODE==='en'?s:s.replace('.',',')};
const byId=Object.fromEntries(ACT.map(a=>[a.id,a]));
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');

/* ---------- şekiller ---------- */
const CR='#BE1E2D',CRS='#FBE4E6',NB='#E4EAF6',NL='#51607A',INK='#1E2733',MU='#5B6777',BL='#2F5BD3',BLS='#B9C9F2',GR='#DDE2EA';
function wrap(s,n){const o=[''];s.split(' ').forEach(w=>{if((o[o.length-1]+' '+w).trim().length>n)o.push(w);else o[o.length-1]=(o[o.length-1]+' '+w).trim()});return o}
function node(a,x,y,w,h,v,fs){v=v||a;fs=fs||11.5;const c=v.tf===0,st=c?CR:NL,f=c?CRS:NB,b=h*.27,m=w*.25;const tx=(X,Y,s,k,sz)=>`<text x="${X}" y="${Y}" text-anchor="middle" font-size="${sz||fs+1.5}" font-weight="${k?700:400}" fill="${INK}">${s}</text>`;
 const nm=a.n.replace(/ \(.*weeks\)/,'');let ls=wrap(nm,Math.floor(w/(fs*.565)));if(ls.length>3){fs-=1.3;ls=wrap(nm,Math.floor(w/(fs*.53)))}const lh=fs+1,my=y+h/2-(ls.length-1)*lh/2+4;
 return `<g class="nd" data-id="${a.id}" tabindex="0"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" stroke="${st}" stroke-width="${c?2.4:1.3}"/>`+
 `<rect x="${x}" y="${y}" width="${w}" height="${b}" fill="${f}" stroke="${st}" stroke-width="1"/><rect x="${x}" y="${y+h-b}" width="${w}" height="${b}" fill="${f}" stroke="${st}" stroke-width="1"/>`+
 [x+m,x+w-m].map(X=>`<path d="M${X} ${y}v${b}M${X} ${y+h-b}v${b}" stroke="${st}"/>`).join('')+
 tx(x+m/2,y+b*.72,v.es)+tx(x+w/2,y+b*.72,a.id+' · '+(v.d??a.d),1)+tx(x+w-m/2,y+b*.72,v.ef)+
 tx(x+m/2,y+h-b*.28,v.ls)+tx(x+w/2,y+h-b*.28,'float '+v.tf,c)+tx(x+w-m/2,y+h-b*.28,v.lf)+
 ls.map((l,i)=>tx(x+w/2,my+i*lh,esc(l),0,fs)).join('')+'</g>'}
const mark=id=>`<defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${NL}"/></marker><marker id="${id}r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${CR}"/></marker></defs>`;
let mk=0;
const NETP=[
 {t:['Planlama, veri temeli, veri toplama','Planning, data foundation, data collection'],n:{'1.1.1':[2,0],'1.1.2':[3,0],'3.1.3':[5,0],'2.1.1':[3,1],'1.2.1':[4,1],'2.2.1':[0,2],'2.2.2':[1,2],'2.1.2':[3,2],'3.1.1':[3,3],'3.3.1':[4,3],'3.1.2':[3,4],'3.2.1':[5,4],'3.1.4':[3,5],'3.2.3':[2,6],'3.2.2':[3,6],'3.3.2':[4,6],'3.4.1':[3,7],'3.4.2':[3,8]}},
 {t:['Değişkenler, analiz, tahmin, sınama','Variables, analysis, prediction, validation'],n:{'4.1.1':[0,0],'4.2.2':[1,0],'4.1.2':[2,0],'4.2.3':[3,0],'4.1.3':[4,0],'4.2.1':[5,0],'4.3.1':[0,1],'5.1.1':[2,2],'6.1.1':[4,2],'4.4.1':[5,2],'8.1.1':[0,3],'5.1.2':[2,3],'5.2.1':[2,4],'6.2.1':[3,4],'6.1.2':[4,4],'5.2.2':[2,5],'6.2.2':[3,5],'6.3.1':[4,5],'5.3.1':[2,6],'6.3.2':[4,6],'7.1.1':[5,6],'5.3.2':[2,7],'7.2.1':[2,8]},early:{'5.1.1>6.2.1':1,'5.1.1>6.1.2':1,'4.2.1>5.1.1':1,'4.1.3>5.1.1':1,'4.2.3>5.1.1':1,'4.2.2>5.1.1':1}},
 {t:['Raporlama ve kapanış','Reporting and closing'],n:{'1.2.2':[0,0],'8.1.2':[2,0],'8.2.1':[3,0],'8.3.1':[4,0],'8.1.3':[2,1],'8.3.2':[4,1],'8.2.2':[2,2]}}];
/* bir sayfanın diyagramı; V = (isteğe bağlı) yeniden hesaplanmış CPM değerleri */
function netPage(pi,V){const P=NETP[pi],W=158,H=102,PX=172,PY=144,X0=8,Y0=pi===1?34:pi===0?62:30;const id='m'+(++mk);
 const val=i=>V?V[i]:byId[i],pos=i=>{const [c,r]=P.n[i];return [X0+c*PX,Y0+r*PY]};const rows=Math.max(...Object.values(P.n).map(p=>p[1]))+1;
 let e='',tags='';const HT=Y0+rows*PY-(PY-H)+(pi===2?72:26);
 const line=(d,c)=>`<path d="${d}" fill="none" stroke="${c?CR:NL}" stroke-width="${c?2.8:1.3}" marker-end="url(#${id}${c?'r':''})"/>`;
 const red=[];
 for(const i in P.n){const [x,y]=pos(i);const a=byId[i];
  a.p.filter(p=>P.n[p]).forEach(p=>{const [sx,sy]=pos(p);const c=val(p).tf===0&&val(i).tf===0&&val(p).ef===val(i).es;let d;
   if(sy===y)d=`M${sx+W} ${sy+H/2}H${x-1}`;
   else if(sx===x)d=`M${sx+W/2} ${sy+H}V${y-1}`;
   else{const ty=(P.early&&P.early[p+'>'+i])?sy+H+14:y-20;d=`M${sx+W/2} ${sy+H}V${ty}H${x+W/2}V${y-1}`}
   if(c)red.push(line(d,1));else e+=line(d,0)});
  const inn=a.p.filter(p=>!P.n[p]),out=ACT.filter(b=>b.p.includes(i)&&!P.n[b.id]).map(b=>b.id);
  if(inn.length)tags+=`<text x="${x}" y="${y-6}" font-size="10.5" fill="${MU}">↓ ${inn.join(', ')}</text>`;
  if(out.length){const o=out.length>4?out.slice(0,1)+' … '+out.slice(-1):out.join(', ');tags+=`<text x="${x+(out.length>2?0:W/2+8)}" y="${y+H+13}" font-size="10.5" fill="${MU}">→ ${o}</text>`}}
 e+=red.join('');
 if(pi===0){const [x,y]=pos('1.1.2'),[x2]=pos('1.1.1');e=`<path d="M${x+W/2} 26V${y-20}H${x2+W/2}V${y-1}" fill="none" stroke="${NL}" stroke-width="1.3" marker-end="url(#${id})"/>`+line(`M${x+W/2} 26V${y-1}`,1)+`<rect x="${x+24}" y="2" width="${W-48}" height="24" rx="12" fill="${CRS}" stroke="${CR}" stroke-width="2"/><text x="${x+W/2}" y="18.5" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">START</text>`+e}
 if(pi===2){const [x,y]=pos('8.2.2'),fy=y+H+36;const T0=V?Math.max(...Object.values(V).map(v=>v.ef)):160;['1.2.2','8.3.2'].forEach(k=>{const [a,b]=pos(k);e+=`<path d="M${a+W/2} ${b+H}V${fy-16}H${x+W/2}" fill="none" stroke="${NL}" stroke-width="1.3"/>`});e+=line(`M${x+W/2} ${y+H}V${fy-1}`,1)+`<rect x="${x-6}" y="${fy}" width="${W+12}" height="26" rx="13" fill="${CRS}" stroke="${CR}" stroke-width="2"/><text x="${x+W/2}" y="${fy+17.5}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">FINISH · ${T('gün','day')} ${T0}</text>`}
 return `<svg class="net" viewBox="0 0 ${X0*2+PX*6-14} ${HT}" role="img" aria-label="Network diagram ${pi+1}">${mark(id)}${e}${tags}${Object.keys(P.n).map(i=>node(byId[i],...pos(i),W,H,val(i))).join('')}</svg>`}

const RN={R1:['Script bozulur','Script breaks'],R2:['Script onarılamaz','Script cannot be repaired'],R3:['Laboratuvar bilgisayarı yetmez','Lab computer too weak'],R4:['Elektrik ya da ağ kesilir','Power or network cut'],R5:['Biten kullanım ekrandan kaybolur','Finished use disappears'],R6:['"Kullanımda" şarj demek değil','"In use" is not charging'],R7:['Örneklem küçük','Small sample'],R8:['Endeks onaylanmaz','Index not approved'],R9:['Sınav haftaları','Exam weeks'],R10:['Veri çok büyür','Data grows quickly'],R11:['Değişkenin kaynağı zayıf','Weak literature support']};
const FIG={
chain(){const id='m'+(++mk),bx=(x,y,w,t,s,c)=>`<rect x="${x}" y="${y}" width="${w}" height="56" fill="${c?CRS:NB}" stroke="${c?CR:NL}" stroke-width="${c?2:1.3}"/><text x="${x+w/2}" y="${y+24}" text-anchor="middle" font-size="16.5" font-weight="700" fill="${INK}">${t}</text><text x="${x+w/2}" y="${y+44}" text-anchor="middle" font-size="14" fill="${MU}">${s}</text>`;
 const ar=(d)=>`<path d="${d}" fill="none" stroke="${NL}" stroke-width="1.6" marker-end="url(#${id})"/>`;const w=148,g=22,X=i=>4+i*(w+g);
 return `<svg viewBox="0 0 1006 246" role="img" aria-label="${T('Belge zinciri','Document chain')}">${mark(id)}`+
 bx(X(0),6,w,'Charter',T('yetki','authority'))+bx(X(1),6,w,'Scope Statement','8 deliverables')+bx(X(2),6,w,'WBS','23 work packages')+bx(X(3),6,w,'Activity List','48 activities')+bx(X(4),6,w,'Network Diagram','80 FS links',1)+bx(X(5),6,w,'Schedule (CPM)','160 working days',1)+
 [0,1,2,3,4].map(i=>ar(`M${X(i)+w} 34H${X(i+1)-1}`)).join('')+
 bx(X(3),96,w,'RAM',MODE==='bi'?'S · R · A · P · I':T('kim, yüzde kaç','who, which share'))+ar(`M${X(3)+w/2} 62V95`)+
 bx(X(4),96,w,'CBS',MODE==='bi'?'848 h':T('848 kişi-saat','848 person-hours'))+ar(`M${X(3)+w-26} 62V80H${X(4)+w/2}V95`)+
 bx(X(4),186,w,'Risk Register',MODE==='bi'?'EMV2 31,4 h':T('rezerv '+num(31.4)+' saat','reserve 31.4 h'))+
 bx(X(5),140,w,'Cost Baseline','BAC '+num(879.4),1)+ar(`M${X(5)+w/2} 62V139`)+ar(`M${X(4)+w} 124H${X(5)-11}V160H${X(5)-1}`)+ar(`M${X(4)+w} 214H${X(5)-11}V178H${X(5)-1}`)+'</svg>'},
net1(){const id='m'+(++mk),W=134,H=116,p={'1.1.2':[0,1],'2.1.1':[1,1],'2.1.2':[2,1],'3.1.1':[3,1],'3.1.2':[4,1],'3.1.4':[5,1],'3.2.2':[6,1],'1.2.1':[1.9,0],'3.1.3':[1.5,2],'3.2.1':[4.5,2]};
 const pos=i=>[4+p[i][0]*150,6+p[i][1]*146];const M=i=>{const [x,y]=pos(i);return{l:x,r:x+W,t:y,b:y+H,cx:x+W/2,cy:y+H/2}};
 const ln=(d,c)=>`<path d="${d}" fill="none" stroke="${c?CR:NL}" stroke-width="${c?2.8:1.4}" marker-end="url(#${id}${c?'r':''})"/>`;
 const s=['1.1.2','2.1.1','2.1.2','3.1.1','3.1.2','3.1.4','3.2.2'];let e=s.slice(1).map((k,i)=>ln(`M${M(s[i]).r} ${M(k).cy}H${M(k).l-1}`,1)).join('');
 const a=M('1.1.2'),b=M('1.2.1'),c=M('3.1.1'),d=M('3.1.3'),f=M('3.2.1'),g=M('3.2.2');
 e+=ln(`M${a.cx} ${a.t}V${b.cy}H${b.l-1}`)+ln(`M${b.r} ${b.cy}H${c.cx}V${c.t-1}`)+ln(`M${a.cx} ${a.b}V${d.cy}H${d.l-1}`)+ln(`M${d.r} ${d.cy}H${f.l-1}`)+ln(`M${c.cx} ${c.b}V${f.cy-14}H${f.l-1}`)+ln(`M${f.r} ${f.cy}H${g.cx}V${g.b+1}`);
 return `<svg viewBox="0 0 1042 420" role="img" aria-label="Network diagram">${mark(id)}${e}${Object.keys(p).map(i=>node(byId[i],...pos(i),W,H,null,13.5)).join('')}</svg>`},
path(){const cr=ACT.filter(a=>a.tf===0).sort((a,b)=>a.es-b.es||a.id.localeCompare(b.id)),rh=17.5,L=322,W=860,sc=(W-L-(MODE==='bi'?72:50))/160,H=cr.length*rh+30;
 const g=[0,20,40,60,80,100,120,140,160].map(d=>`<path d="M${L+d*sc} 20V${H-8}" stroke="${GR}"/><text x="${L+d*sc}" y="13" text-anchor="middle" font-size="11" fill="${MU}">${d}</text>`).join('');
 return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Critical path"><text x="${L-10}" y="13" text-anchor="end" font-size="11" fill="${MU}">${T('iş günü','working day')}</text>${g}`+cr.map((a,i)=>{const y=22+i*rh;return `<text x="0" y="${y+13}" font-size="13" fill="${INK}"><tspan font-weight="700">${a.id}</tspan>  ${esc(a.n.replace(/ \(.*\)/,''))}</text><rect x="${L+a.es*sc}" y="${y+3}" width="${a.d*sc-1.5}" height="${rh-6}" fill="${CR}" rx="2"/><text x="${L+a.ef*sc+5}" y="${y+13}" font-size="11" fill="${MU}">${a.d} ${T('gün','d')}</text>`}).join('')+'</svg>'},
scurve(){const W=840,L=40,R=12,n=32,x=i=>L+(i+.5)*(W-L-R)/n,H1=220,t1=22,y1=v=>t1+(H1-t1)*(1-v/900),t2=290,H2=380,y2=v=>H2-(H2-t2)*v/80,bw=(W-L-R)/n-4;
 const mon=[['Kas','Nov',.6],['Ara','Dec',4.8],['Oca','Jan',9],['Şub','Feb',13.6],['Mar','Mar',17.6],['Nis','Apr',22],['May','May',26.4],['Haz','Jun',30.8]];
 return `<svg class="sc" viewBox="0 0 ${W} 402" role="img" aria-label="S-curve">`+[0,300,600,900].map(v=>`<path d="M${L} ${y1(v)}H${W-R}" stroke="${GR}"/><text x="${L-6}" y="${y1(v)+4}" text-anchor="end" font-size="11" fill="${MU}">${v}</text>`).join('')+
 `<text x="${L+4}" y="${t1-9}" font-size="13" fill="${MU}">${T('Kümülatif kişi-saat','Cumulative person-hours')}</text>`+
 `<path d="M${WK.base.map((v,i)=>x(i).toFixed(1)+' '+y1(v).toFixed(1)).join('L')}" fill="none" stroke="${BL}" stroke-width="2.4" stroke-linejoin="round"/><circle cx="${x(31)}" cy="${y1(879.4)}" r="4.5" fill="${BL}" stroke="#fff" stroke-width="2"/><text x="${x(31)+4}" y="${y1(879.4)+27}" text-anchor="end" font-size="13" font-weight="700" fill="${INK}">BAC ${num(879.4)}</text>`+
 [0,40,80].map(v=>`<path d="M${L} ${y2(v)}H${W-R}" stroke="${GR}"/><text x="${L-6}" y="${y2(v)+4}" text-anchor="end" font-size="11" fill="${MU}">${v}</text>`).join('')+
 `<text x="${L+4}" y="${t2-24}" font-size="13" fill="${MU}">${T('Haftalık planlanan saat','Planned hours per week')}</text>`+
 WK.plan.map((v,i)=>`<rect class="wb" data-w="${i}" x="${x(i)-bw/2}" y="${y2(v)}" width="${bw}" height="${H2-y2(v)}" rx="2" fill="${BL}"/>`).join('')+
 [[1,77],[22,51]].map(([i,v])=>`<text x="${x(i)}" y="${y2(v)-4}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${INK}">W${i}: ${v}</text>`).join('')+
 mon.map((m,i)=>`<text x="${i===7?W-2:L+m[2]*(W-L-R)/n}" text-anchor="${i===7?'end':'start'}" y="397" font-size="11.5" fill="${MU}">${T(m[0],m[1])}</text>`).join('')+`<g class="hit"></g></svg>`},
load(){const v=[212.4,209.4,211.4,214.8],nm=['Alperen','Tecem','Nevin','Feyza'];return `<svg viewBox="0 0 860 128" role="img" aria-label="${T('Kişi başı saat','Hours per person')}">`+v.map((k,i)=>`<text x="0" y="${i*31+20}" font-size="14" fill="${INK}">${nm[i]}</text><rect x="90" y="${i*31+7}" width="${k*3.2}" height="18" rx="3" fill="${BL}"/><text x="${98+k*3.2}" y="${i*31+21}" font-size="13.5" font-weight="700" fill="${INK}">${num(k)}</text>`).join('')+'</svg>'},
risk(){const N=RN;
 const L=MODE==='bi'?440:270,sc=(860-L-46)/16.5,rh=30;return `<svg viewBox="0 0 860 ${RISK.length*rh+30}" role="img" aria-label="EMV"><rect x="${L}" y="4" width="12" height="12" rx="2" fill="${BLS}"/><text x="${L+18}" y="14" font-size="12.5" fill="${INK}">EMV (${T('önce','before')})</text><rect x="${L+170}" y="4" width="12" height="12" rx="2" fill="${BL}"/><text x="${L+188}" y="14" font-size="12.5" fill="${INK}">EMV2 (${T('sonra','after')})</text>`+
 RISK.map((r,i)=>{const y=28+i*rh,a=r.A*r.B,b=r.C*r.D;return `<text x="0" y="${y+17}" font-size="13" fill="${INK}"><tspan font-weight="700">${r.id}</tspan>  ${esc(T(...N[r.id]))}</text><rect x="${L}" y="${y+1}" width="${a*sc}" height="11" rx="2" fill="${BLS}"/><rect x="${L}" y="${y+14}" width="${b*sc}" height="11" rx="2" fill="${BL}"/><text x="${L+a*sc+5}" y="${y+11}" font-size="11" fill="${MU}">${num(a)}</text><text x="${L+b*sc+5}" y="${y+24}" font-size="11" font-weight="700" fill="${INK}">${num(b)}</text>`}).join('')+'</svg>'}};

/* ---------- bloklar ---------- */
/* {n} -> soru bankasına bağlantı */
const QL=h=>h.replace(/\{(\d+)\}/g,(m,n)=>'<a class="ql" href="#q'+n+'">'+QN+n+'</a>');
const wid=i=>'w'+i.replace(/\./g,'_');
const PN=['Alperen','Tecem','Nevin','Feyza',['danışman','advisor']];
const LBL=[['w',['Ne?','What?']],['n',['Neden bu sırada?','Why here?']],['d',['Neden bu süre?','Why this long?']],['k',['Neden bu kişiler?','Why these people?']]];
const roleLine=a=>['A','P','R','I','S'].map(l=>{const n=a.r.map((x,i)=>x===l?(i<4?PN[i]:T(...PN[4])):0).filter(Boolean);return n.length?'<b>'+l+'</b> '+n.join(', '):''}).filter(Boolean).join(' · ');
const rowMeta=a=>'<p class="rm">'+a.d+' '+T('iş günü','working days')+' ('+a.es+'–'+a.ef+') · '+a.e+' '+T('saat','hours')+' · '+T('predecessor','predecessor')+': '+(a.p.join(', ')||'START')+'<br>'+roleLine(a)+'</p>';
const rowBody=a=>rowMeta(a)+'<dl class="why">'+LBL.map(([k,l])=>'<div><dt>'+T(...l)+'</dt><dd>'+B(WHY[a.id][k])+'</dd></div>').join('')+'</dl>';
const rowHead=a=>'<b>'+a.id+'</b> <span>'+esc(a.n)+'</span><i class="'+(a.tf?'':'c')+'">'+(a.tf?'float '+a.tf:'critical')+'</i>';
function rows(){return Object.keys(DEL).map(d=>'<div class="dg"><h3>'+d+'. '+DEL[d]+'</h3><p>'+B(DELW[d])+'</p>'+ACT.filter(a=>a.id[0]===d).map(a=>globalThis.SITE?'<details class="row" id="'+wid(a.id)+'" data-id="'+a.id+'"><summary>'+rowHead(a)+'</summary>'+rowBody(a)+'</details>':'<div class="row" id="'+wid(a.id)+'"><h4>'+rowHead(a)+'</h4>'+rowBody(a)+'</div>').join('')+'</div>').join('')}
const tour=()=>QL(table({h:[['Sayfa','Page'],['15 saniyede böyle anlat','Say this in 15 seconds'],['Gösterebileceği yerler','Where they may point']],r:TOUR.map(t=>['<b>'+t[0]+'</b>',t[1],t[2]])},'tour'));
const table=(t,cls)=>'<div class="tw"><table class="'+(cls||'')+'"><thead><tr>'+t.h.map(c=>'<th>'+I(c)+'</th>').join('')+'</tr></thead><tbody>'+t.r.map(r=>'<tr>'+r.map((c,i)=>'<td>'+I(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const list=(a,t,c)=>'<'+t+(c?' class="'+c+'"':'')+'>'+a.map(x=>'<li>'+B(x)+'</li>').join('')+'</'+t+'>';
function block(b){
 if(b.learn)return '<div class="learn"><h3>'+I(UI.learn)+'</h3>'+list(b.learn,'ul')+'</div>';
 if(b.did)return '<div class="did"><h3>'+I(UI.did)+'</h3>'+list(b.did,'ol')+'</div>';
 if(b.p)return '<p>'+B(b.p)+'</p>';
 if(b.h)return '<h3>'+I(b.h)+'</h3>';
 if(b.ul)return list(b.ul,'ul');if(b.ol)return list(b.ol,'ol');
 if(b.tb)return table(typeof b.tb==='function'?b.tb():b.tb,b.cls);
 if(b.tour)return tour();if(b.rows)return rows();
 if(b.say)return '<div class="say"><h4>'+I(UI.say)+'</h4><p>'+B(b.say)+'</p></div>';
 if(b.trap)return '<div class="trap"><h4>'+I(UI.trap)+'</h4><p>'+QL(B(b.trap))+'</p></div>';
 if(b.fig)return '<figure data-fig="'+b.fig+'"><div class="fg">'+FIG[b.fig]()+'</div><figcaption>'+B(b.c)+'</figcaption></figure>';return ''}
QA.forEach((q,i)=>q.no=i+1);
const SEC=[...C.map((c,i)=>({id:c.id,crit:c.crit,t:c.t,s:c.s,c})),{id:'soru',crit:1,t:UI.qa,s:UI.qas},{id:'kisi',crit:1,t:UI.ppl,s:UI.ppls},{id:'geri',crit:0,t:UI.fb,s:UI.fbs},{id:'yok',crit:0,t:UI.un,s:UI.uns},{id:'ozet',crit:1,t:UI.ch,s:UI.chs}];
/* bölüm başlığı: CPM kutusu */
const head=(s,i)=>'<header class="nh '+(s.crit?'cr':'')+'"><div class="nb"><span>'+T('Bölüm','Section')+' '+i+'</span><span>'+(s.crit?T('Critical: mutlaka bil','Critical: must know'):T('Float var: vaktin kalırsa','Has float: if time allows'))+'</span></div><h2>'+I(s.t)+'</h2><p>'+I(s.s)+'</p></header>';
const qShort=id=>{const l=QA.filter(q=>q[0]===id);return l.length?'<div class="maybe"><h4>'+I(UI.maybe)+'</h4><ul>'+l.map(q=>'<li><a href="#q'+q.no+'">'+QN+q.no+'</a> '+(MODE==='en'?q[2]:q[1])+'</li>').join('')+'</ul></div>':''};
function person(p){const A=ACT.filter(a=>a.r[p.k]==='A'),h=ACT.reduce((t,a)=>t+a.e*a.sh[p.k]/100,0),R=RISK.filter(r=>r.own.startsWith(p.n));
 return '<section class="pers"><div class="ph"><h3>'+p.n+'</h3><span>'+I(p.role)+'</span><b>'+num(h)+' '+T('planlı saat','planned hours')+'</b></div><p>'+B(p.st)+'</p><h4>'+I(UI.acc)+'</h4><ul class="acts">'+A.map(a=>'<li class="'+(a.tf===0?'c':'')+'"><a href="#'+wid(a.id)+'"><b>'+a.id+'</b></a> '+a.n.replace(/ \(.*\)/,'')+'<i>'+(a.tf===0?'critical':'float '+a.tf)+'</i></li>').join('')+'</ul><p class="own"><b>'+T('Sahibi olduğu riskler','Risks owned')+':</b> '+R.map(r=>r.id).join(', ')+(p.n==='Nevin'?' ('+T('yedek','backup')+': R1, R2)':'')+'</p><h4>'+I(UI.youq)+'</h4>'+p.q.map(q=>'<div class="qa"><p class="q">'+B([q[0],q[1]])+'</p><p class="a">'+B([q[2],q[3]])+'</p></div>').join('')+'</section>'}
const cheat=()=>'<div class="cheat"><dl class="nums">'+CHEAT.nums.map(n=>'<div><dt>'+(MODE==='en'?pair(n[0])[1]:pair(n[0])[0])+'</dt><dd>'+I(n[1])+'</dd></div>').join('')+'</dl><div class="cc"><div><h3>'+I(UI.form)+'</h3><ul class="fm">'+CHEAT.form.map(f=>'<li>'+I(f)+'</li>').join('')+'</ul></div><div><h3>'+I(UI.one)+'</h3><ul>'+CHEAT.one.map(f=>'<li>'+I(f)+'</li>').join('')+'</ul></div></div></div>';
/* CPM hesabı: d = {id: ek gün} (1.2.2 tarihi 1 Aralık'ta sabit: en erken 22. gün) */
function cpm(x){const D={},ES={},EF={},LS={},LF={},suc={};ACT.forEach(a=>{D[a.id]=Math.max(0,a.d+((x||{})[a.id]||0));a.p.forEach(p=>(suc[p]=suc[p]||[]).push(a.id))});
 const f=i=>{if(EF[i]!=null)return EF[i];let s=Math.max(0,...byId[i].p.map(f));if(i==='1.2.2')s=Math.max(s,22);ES[i]=s;return EF[i]=s+D[i]};ACT.forEach(a=>f(a.id));const TT=Math.max(...Object.values(EF));
 const b=i=>{if(LS[i]!=null)return LS[i];LF[i]=Math.min(TT,...(suc[i]||[]).map(b));return LS[i]=LF[i]-D[i]};ACT.forEach(a=>b(a.id));
 const V={};ACT.forEach(a=>{const i=a.id;V[i]={d:D[i],es:ES[i],ef:EF[i],ls:LS[i],lf:LF[i],tf:LS[i]-ES[i]}});return{T:TT,V}}
