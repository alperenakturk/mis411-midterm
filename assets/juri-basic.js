/* Öz sürüm: projeyi baştan sona düz anlatır ("burada şu var, bunun için yaptık, bunu bilmen iyi olur").
   Soru-cevap ve "şöyle olsa ne olurdu" yok; onlar detaylı sürümde. Metinler [Türkçe, İngilizce]; site ve pdf.html?v=oz aynı dosyayı kullanır.
   where: hangi sayfa · full: detaylı sürümdeki karşılığı · b: bloklar (p, ul, tb, fig, note) */
const one=x=>x.map(s=>s.match(/^.*?[.!?](?=\s|$)/)[0]);
const BSEC=[
{id:'oz-bas',full:'bas',where:['Genel bakış','Overview'],t:['Proje ve belgeler','The project and its documents'],b:[
 {p:['Beylikdüzü\'ndeki halka açık elektrikli araç şarj istasyonlarının ne kadar kullanıldığını ölçüyoruz ve bunun konumla ilişkisini inceliyoruz. Proje 30 Ekim 2026\'da başladı, 10 Haziran 2027\'de bitiyor.','We measure how much the public EV charging stations in Beylikdüzü are used and study how this relates to their location. The project started on 30 October 2026 and ends on 10 June 2027.']},
 {p:['Bu derste önemli olan, projeyi nasıl planladığımız. Plan birbirine bağlı belgelerden oluşuyor ve her belge bir öncekinden çıkıyor:','For this course, what matters is how we planned it. The plan is a set of linked documents, and each one comes from the one before:']},
 {fig:'chain'},
 {p:['Önce ne yapacağımızı yazdık (scope), sonra bunu tarihlere (schedule), en son saatlere (cost) çevirdik.','First we wrote what we will do (scope), then turned it into dates (schedule), and finally into hours (cost).']},
]},
{id:'oz-wbs',full:'liste',where:['Excel 3. WBS','Excel 3. WBS'],t:['WBS: projeyi parçalara bölmek','WBS: breaking the project into pieces'],b:[
 {p:['Burada projenin bütün işi var. Üç seviye halinde, soldan sağa okunuyor:','This sheet holds all the work of the project. It has three levels and is read from left to right:']},
 {ul:[
  ['<b>8 deliverable:</b> teslim edeceğimiz büyük parçalar. Örnek: 3. Utilization Data Collection.','<b>8 deliverables:</b> the big pieces we deliver. Example: 3. Utilization Data Collection.'],
  ['<b>23 work package:</b> her deliverable\'ın içindeki çıktılar. Örnek: 3.1 Recording protocol and pilot.','<b>23 work packages:</b> the outputs inside each deliverable. Example: 3.1 Recording protocol and pilot.'],
  ['<b>48 activity:</b> o çıktıyı üretmek için yaptığımız işler. Örnek: 3.1.2 Running the pilot recording.','<b>48 activities:</b> the work we do to produce that output. Example: 3.1.2 Running the pilot recording.'],
 ]},
 {p:['Bölmeyi, bir işin süresini ve sorumlusunu yazabildiğimiz yerde bıraktık. 8 parçanın her birinin ayrı bir amacı var:','We stopped splitting once each piece could have a duration and an owner. The 8 pieces:']},
 {tb:{h:['Deliverable',['Burada ne var?','What is in it?']],r:[
  ['1. '+DEL[1],['Kapsamı belirlemek, plan belgelerini yazmak, haftalık toplantılar','Setting the scope, writing the plan, weekly meetings']],
  ['2. '+DEL[2],['Kayıttan önce hazır olması gereken istasyon listesi ve harita katmanları','The station list and map layers that must be ready before recording']],
  ['3. '+DEL[3],['Pilot ve 12 haftalık kayıt. Kullanım verisi hazır bulunmadığı için biz üretiyoruz','Pilot and 12-week recording. No usage data exists, so we produce it']],
  ['4. '+DEL[4],['Her istasyon için konum değişkenleri: çevredeki yerler, diğer soketler, yola uzaklık','For each station: places nearby, other sockets, distance to the road']],
  ['5. '+DEL[5],['Kullanımı neyin açıkladığını bulan regresyon. Araştırma sorusunun cevabı burada','The regression that explains usage and answers the research question']],
  ['6. '+DEL[6],['Modelin görmediği istasyonu tahmin edip edemediği, konum endeksi ve haritası','Whether the model can predict a station it has not seen, and the location index and map']],
  ['7. '+DEL[7],['Endeksin komşu ilçede de tutup tutmadığı ve sonuçların yorumu','Testing the index in a neighbouring district, interpreting the results']],
  ['8. '+DEL[8],['Rapor, sunum, kod ve verinin arşivi','The report, the presentation, and the archive of code and data']],
 ]}},
 {note:['Work package bir <b>çıktı</b>, activity bir <b>iştir</b>. Sağdaki Method ve Resources sütunları da her işin nasıl ve kimle yapıldığını anlatıyor; bunun adı <b>WBS dictionary</b>.','A work package is an <b>output</b>, an activity is <b>work</b>. The Method and Resources columns on the right say how each activity is done and by whom; this is the <b>WBS dictionary</b>.']},
]},
{id:'oz-liste',full:'liste',where:['Excel 4 ve 4b','Excel 4 and 4b'],t:['Activity List ve milestone\'lar','Activity list and milestones'],b:[
 {p:['Burada WBS\'teki 48 iş alt alta duruyor. Her satırda işin süresi, hangi işi beklediği, kimin yaptığı ve tarihleri var. Bir satırı birlikte okuyalım:','Here the 48 activities of the WBS are listed one below the other. Each row has the duration, the activity it waits for, who does it, and the dates. Let us read one row together:']},
 {tb:{h:[['Sütun','Column'],['3.1.4 Evaluating the pilot','3.1.4 Evaluating the pilot'],['Anlamı','Meaning']],r:[
  ['Duration',['5 iş günü','5 working days'],['Ne kadar sürüyor','How long it takes']],
  ['Predecessor','3.1.2',['Önce bitmesi gereken iş: pilot kaydı','The activity that must finish first: the pilot recording']],
  ['Dependency type','Mandatory',['Yapılmamış pilot değerlendirilemez, sıra zorunlu','A pilot that has not run cannot be evaluated, so the order is fixed']],
  ['ES · EF','30 · 35',['En erken 30. günde başlar, 35. günde biter','Starts on day 30 and finishes on day 35 at the earliest']],
  ['LS · LF','30 · 35',['En geç başlayıp bitebileceği günler','The latest days it can start and finish']],
  ['Float','0',['Bekleme payı yok, yani critical','No spare time, so it is critical']],
 ]}},
 {p:['Süreleri, işin kaç saat tuttuğuna bakarak yazdık. Başka derslerimiz olduğu için çoğu işte günde yaklaşık 2 saat çalışıyoruz: 6 saatlik iş 3 gün sürüyor. Pilot (2 hafta) ve ana kayıt (12 hafta) ise yöntemin gerektirdiği süreler.','We set the durations from the hours each activity needs. We have other courses, so in most activities we work about 2 hours a day: 6 hours of work take 3 days. The pilot (2 weeks) and the main recording (12 weeks) are set by the method.']},
 {p:['4b sayfasında 8 <b>milestone</b> var. Milestone bir iş değil, bir aşamanın bittiğini gösteren kontrol noktası; süresi 0.','Sheet 4b has 8 <b>milestones</b>. A milestone is not work. It is a checkpoint that shows a phase is finished, with zero duration.']},
 {tb:{h:['','Milestone',['Tarih','Date']],r:MS.r.map(r=>[r[0],r[1],r[3]])}},
 {note:['Süre ile efor farklı şeyler. EPDK\'dan izin isteme (3.1.3) planda 20 gün ama yalnızca 4 saatlik iş; kalanı cevap beklemek.','Duration and effort are different. Requesting permission from EPDK (3.1.3) is 20 days in the plan but only 4 hours of work; the rest is waiting for an answer.']},
]},
{id:'oz-oklar',full:'oklar',where:['Excel 5. Network Diagram','Excel 5. Network Diagram'],t:['Network Diagram: işlerin sırası','Network diagram: the order of the work'],b:[
 {p:['Burada her kutu bir iş, her ok bir bağımlılık. Ok, "bu iş bitmeden öbürü başlayamaz" demek. Bunun adı <b>finish-to-start (FS)</b> ve 80 okun hepsi böyle.','Here every box is an activity and every arrow is a dependency. An arrow means "the next activity cannot start until this one finishes". This is called <b>finish-to-start (FS)</b>, and all 80 arrows are of this type.']},
 {fig:'net1',c:['Diyagramın veri toplama kısmı. Kutunun üstünde ES, iş numarası ve süre, EF var; altında LS, float, LF. Kırmızı hat critical path.','The data collection part of the diagram. The top of each box shows ES, the activity number with its duration, and EF; the bottom shows LS, float and LF. The red line is the critical path.']},
 {p:['Okları çizerken her iş için "başlamak için elimde hangi çıktı olmalı?" diye baktık. Üç tür bağımız var:','To draw the arrows, for each activity we looked at which output we need before we can start. We have three types of dependency:']},
 {tb:{h:[['Tür','Type'],['Örnek','Example'],['Nedeni','Reason']],r:[
  ['Mandatory','3.2.2 → 3.4.1',['Kayıtlar toplanmadan temizlenemez. İşlerin çoğu bu türde','Records cannot be cleaned before they are collected. Most activities are of this type']],
  ['Discretionary','2.1.1 → 2.2.1',['Harita katmanı daha önce de hazırlanabilirdi, sırayı biz seçtik','The map layer could be prepared earlier; we chose this order']],
  ['External','3.1.3 → 3.2.1',['Kayıt kurulumu, proje dışındaki bir kuruma (EPDK) bağlı','The recording set-up depends on EPDK, which is outside the project']],
 ]}},
 {note:['En çok ok 5.1.1\'e (analiz tablosu) giriyor: 7 tane. Çünkü kullanım oranları ve bütün konum değişkenleri orada tek tabloda birleşiyor.','5.1.1 (the analysis table) receives the most arrows: 7. The utilization rates and all location variables are joined there in one table.']},
]},
{id:'oz-cpm',full:'cpm',where:['Excel 4 ve 5','Excel 4 and 5'],t:['Tarihler ve critical path','Dates and the critical path'],b:[
 {p:['Tarihleri elle yazmadık. Süreler ve oklar belli olunca <b>CPM</b> (critical path method) hepsini hesaplıyor:','We did not type the dates by hand. Once the durations and arrows are set, <b>CPM</b> (critical path method) calculates them all:']},
 {ul:[
  ['<b>İleri gidiş (forward pass):</b> EF = ES + süre. Bir iş birden çok işi bekliyorsa en geç biteni bekler. Örnek: ana kayıt (3.2.2) 30. ve 35. günde biten iki işi bekliyor, bu yüzden 35. günde başlıyor ve 35 + 60 = 95. günde bitiyor.','<b>Forward pass:</b> EF = ES + duration. If an activity waits for several others, it waits for the latest one. Example: the main recording (3.2.2) waits for two activities that finish on days 30 and 35, so it starts on day 35 and finishes on day 35 + 60 = 95.'],
  ['<b>Geri dönüş (backward pass):</b> sondan başa gelip her işin en geç ne zaman başlayabileceğini (LS) buluyoruz.','<b>Backward pass:</b> we go from the end to the start and find the latest day each activity can start (LS).'],
  ['<b>Float</b> = LS − ES. İşin, proje bitişini kaydırmadan ne kadar bekleyebileceği.','<b>Float</b> = LS − ES. How long the activity can wait without moving the project finish.'],
 ]},
 {p:['Float\'u 0 olan işler <b>critical path</b>\'i oluşturuyor. Bizde 20 critical iş var ve toplam 160 iş günü sürüyor:','The activities with zero float form the <b>critical path</b>. We have 20 critical activities, and the path takes 160 working days:']},
 {fig:'path'},
 {p:['En uzun parça 12 haftalık kayıt, çünkü veri toplanmadan analiz başlayamıyor.','The longest part is the 12-week recording, because the analysis cannot start without data.']},
 {note:['İki kayıt (Beylikdüzü 3.2.2 ve komşu ilçe 3.3.2) aynı 60 günde yan yana gidiyor ve ikisi de critical. Literatür taramasının float\'u 80 gün; bu önemsiz olduğunu değil, sonucunun daha geç lazım olduğunu gösteriyor.','The two recordings (Beylikdüzü 3.2.2 and the neighbouring district 3.3.2) run side by side over the same 60 days, and both are critical. The literature review has a float of 80 days; this does not mean it is unimportant, only that its result is needed later.']},
]},
{id:'oz-saat',full:'saat',where:['Excel 6 ve 7','Excel 6 and 7'],t:['CBS ve Cost Baseline: saatler','CBS and cost baseline: the hours'],b:[
 {p:['Projede para ödediğimiz bir şey yok: yazılım ücretsiz, veri açık, emek bizim. Bu yüzden maliyeti <b>kişi-saat</b> ile planladık.','We pay for nothing in this project: the software is free, the data is open and the work is ours. So we planned the cost in <b>person-hours</b>.']},
 {p:['<b>CBS</b> sayfası WBS\'in aynısı, bu kez saatlerle. 48 işin her birine saat yazdık, sonra yukarı doğru topladık. Bu yönteme <b>bottom-up</b> deniyor ve toplam <b>848 saat</b> çıkıyor. Birkaç örnek:','The <b>CBS</b> sheet has the same structure as the WBS, now with hours. We wrote hours for each of the 48 activities and added them up. This method is called <b>bottom-up</b>, and the total is <b>848 hours</b>. A few examples:']},
 {tb:{h:[['İş','Activity'],['Hesap','Calculation'],['Saat','Hours']],r:[
  ['1.1.1 Literature',['10 saat arama + 15 makale × 2 saat','10 hours of searching + 15 papers × 2 hours'],'40'],
  ['1.2.2 Weekly meetings',['28 salı × 1 saat × 4 kişi','28 Tuesdays × 1 hour × 4 people'],'112'],
  ['3.2.2 Main recording',['84 gün × 40 dakika kontrol = 56, yuvarlandı','84 days × 40 minutes of checking = 56, rounded'],'60'],
 ]}},
 {p:['<b>Cost Baseline</b> sayfası bu saatleri 32 haftaya dağıtıyor. Üst üste toplanınca <b>S-curve</b> denen çizgi çıkıyor. Ocak–Mart arası düz, çünkü o dönemde yalnızca otomatik kayıt ve toplantılar var.','The <b>cost baseline</b> sheet spreads these hours over 32 weeks. Added up week by week, they give the line called the <b>S-curve</b>. It is flat from January to March because only the automatic recording and the meetings run then.']},
 {note:['848 saate risk rezervi olan 31,4 saati ekliyoruz: <b>879,4 saat</b>. Projenin toplam bütçesi bu ve adı <b>BAC</b> (budget at completion).','We add the risk reserve of 31.4 hours to the 848 hours: <b>879.4 hours</b>. This is the total budget of the project, called <b>BAC</b> (budget at completion).']},
]},
{id:'oz-ram',full:'ram',where:['Excel 8. RAM','Excel 8. RAM'],t:['RAM: kim ne yapıyor?','RAM: who does what?'],b:[
 {p:['Burada satırlarda işler, sütunlarda kişiler var. Harf kişinin rolünü, yüzde işin ne kadarını yaptığını gösteriyor. Her satırda yüzdeler 100 ediyor.','Here the activities are in rows and the people in columns. The letter shows the role and the percentage shows the share of the work. The percentages in each row add up to 100.']},
 {tb:{h:[['Harf','Letter'],['Anlamı','Meaning'],['Bizde kim?','Who is it for us?']],r:[
  ['<b>A</b> Accountable',['İşin sorumlusu, her satırda tek kişi','Responsible for the activity, one person per row'],['Payı en yüksek olan. Paylar eşitse işi koordine eden','The person with the largest share. If shares are equal, the coordinator']],
  ['<b>P</b> Participant',['İşin bir kısmını yapan','Does part of the work'],['Payı olan diğerleri','The others who have a share']],
  ['<b>R</b> Review',['Kontrol eden','Checks the work'],['İşte payı olmayan ama konuyu bilen ya da çıktıyı kullanan kişi','Someone without a share who knows the topic or uses the output']],
  ['<b>I</b> Input',['Bilgi veren','Gives input'],['Önceki işiyle katkı veren','The person whose earlier activity helps']],
  ['<b>S</b> Sign-off',['Resmî onay','Formal approval'],['Yalnızca danışman, 9 noktada','Only the advisor, at 9 points']],
 ]}},
 {p:['Örnek: 3.4.2 (kullanım oranları, 10 saat). Nevin %60 yapıyor ve A, Alperen %40 yapıyor ve P. Tecem R, çünkü oranları bir sonraki işte o kullanıyor.','Example: 3.4.2 (utilization rates, 10 hours). Nevin does 60% and is A; Alperen does 40% and is P. Tecem is R because Tecem uses the rates in the next activity.']},
 {p:['İş yükü dengeli: herkes 12 işin sorumlusu ve kişi başı yaklaşık 212 saat düşüyor.','The workload is balanced: everyone is accountable for 12 activities and has about 212 hours.']},
 {note:['Kodlama işleri %70 Alperen, %30 Nevin. Böylece kodu bilen ikinci bir kişi var. Hiç kimse kendi yaptığı işin R\'si değil.','Coding is shared 70% Alperen and 30% Nevin, so a second person knows the code. Nobody is R for their own work.']},
]},
{id:'oz-risk',full:'risk',where:['Excel 9. Risk Register','Excel 9. Risk Register'],t:['Risk Register ve rezerv','Risk register and the reserve'],b:[
 {p:['Burada 11 risk var. Her satır soldan sağa aynı sırayla gidiyor: risk ne, gerçekleşirse kaç saat kaybettirir (etki), olasılığı kaç, ne önlem aldık, önlemden sonra ne kalıyor, sahibi kim.','This sheet has 11 risks. Every row follows the same order from left to right: what the risk is, how many hours it would cost (impact), its probability, our response, what is left after the response, and who owns it.']},
 {p:['Etki ile olasılığın çarpımına <b>EMV</b> (expected monetary value) deniyor; biz para yerine saat kullandık. Örnek, R1 (kayıt script\'i bozulur):','Impact times probability is called <b>EMV</b> (expected monetary value); we used hours instead of money. Example, R1 (the recording script breaks):']},
 {tb:{h:['',['Etki','Impact'],['Olasılık','Probability'],['Sonuç','Result']],r:[
  [['Önlemden önce','Before the response'],['24 saat','24 hours'],['0,4','0.4'],['<b>9,6 saat</b> (EMV)','<b>9.6 hours</b> (EMV)']],
  [['Önlemden sonra: her gün kontrol','After the response: daily check'],['8 saat','8 hours'],['0,4','0.4'],['<b>3,2 saat</b> (EMV2)','<b>3.2 hours</b> (EMV2)']],
 ]}},
 {p:['Risklerin 9\'unu önlemle azaltıyoruz (<b>mitigate</b>). 2\'sini değiştiremediğimiz için kabul ediyoruz (<b>accept</b>). 11 riskin toplamı 61,6 saatten 31,4 saate iniyor; bu 31,4 saat bizim <b>contingency reserve</b>\'ümüz.','We reduce 9 of the risks with a response (<b>mitigate</b>). We accept the other 2 because we cannot change them (<b>accept</b>). The total of the 11 risks falls from 61.6 to 31.4 hours; these 31.4 hours are our <b>contingency reserve</b>.']},
 {note:['Rezervin yarısından fazlası tek riskten geliyor: R2, yani script\'in hiç çalışmaması. O durum için elle kayıt nöbeti hazır. Olasılıklar ekip tahmini.','More than half of the reserve comes from one risk: R2, the script not working at all. A manual recording rota is ready for it. The probabilities are team estimates.']},
]},
{id:'oz-scope',full:'scope',where:['Word 1 ve 2','Word 1 and 2'],t:['Charter ve Scope Statement','Charter and scope statement'],b:[
 {p:['<b>Project Charter</b> projeyi resmen başlatan kısa belge. İçinde amaç, hedefler, sponsor (danışmanımız) ve proje yöneticisinin (Alperen) yetkisi var.','The <b>project charter</b> is the short document that formally starts the project. It has the purpose, the objectives, the sponsor (our advisor) and the authority of the project manager (Alperen).']},
 {p:['<b>Scope Statement</b> daha ayrıntılı: 8 deliverable\'ı, bunların nasıl kabul edileceğini ve yapmayacaklarımızı yazıyor. Özel istasyonlar, kârlılık ve yatırım tavsiyesi kapsam dışında.','The <b>scope statement</b> is more detailed: it lists the 8 deliverables, how they are accepted and what we will not do. Private stations, profitability and investment advice are out of scope.']},
 {p:['Kapsamda bir değişiklik önce <b>change request</b> olarak yazılıyor, danışman onaylarsa plana giriyor.','A change in scope is first written as a <b>change request</b> and enters the plan if the advisor approves it.']},
 {note:['Konum endeksi ve komşu ilçe testi danışman onayına bağlı. Araştırma sorusunu regresyon cevaplıyor, endeks ona ek.','The location index and the neighbouring district test depend on the advisor\'s approval. The regression answers the research question; the index is an addition.']},
]},
{id:'oz-son',full:'ozet',where:['Tek bakışta','At a glance'],t:['Sayılar ve formüller','Numbers and formulas'],b:[{last:1}]},
{id:'oz-kisi',full:'kisi',where:['Kişi başı 12 iş','12 activities each'],t:['Kişi kişi işler','The activities, person by person'],b:[
 {p:['Herkesin sorumlu (A) olduğu 12 iş ve her birinde ne yapıldığı. Kırmızı numaralar critical.','The 12 activities each person is accountable for (A) and what is done in each. Red numbers are critical.']},{people:1}]},
];
UI.note=['Bunu bilmen iyi olur','Good to know'];
const personB=p=>'<section class="pers pb"><div class="ph"><h3>'+p.n+'</h3><span>'+I(p.role)+'</span></div>'+table({h:[['İş','Activity'],['Ne yapılıyor?','What is done?'],['Gün','Days'],['Saat','Hours']],r:ACT.filter(a=>a.r[p.k]==='A').map(a=>['<b class="'+(a.tf?'':'cx')+'">'+a.id+'</b> '+esc(a.n.replace(/ \(.*\)/,'')),one(WHY[a.id].w),a.d,a.e])},'pt')+'</section>';
const lastB=()=>'<dl class="nums">'+CHEAT.nums.map(n=>'<div><dt>'+(MODE==='en'?pair(n[0])[1]:pair(n[0])[0])+'</dt><dd>'+I(n[1])+'</dd></div>').join('')+'</dl><h3>'+I(UI.form)+'</h3><ul class="fm">'+CHEAT.form.slice(0,8).map(f=>'<li>'+I(f)+'</li>').join('')+'</ul>';
const blockB=(b,people)=>b.note?'<div class="note"><h4>'+I(UI.note)+'</h4><p>'+B(b.note)+'</p></div>':b.people?people:b.last?lastB():b.fig&&!b.c?'<figure data-fig="'+b.fig+'"><div class="fg">'+FIG[b.fig]()+'</div></figure>':block(b);
const headB=(s,i)=>'<header class="nh"><div class="nb"><span>'+(i+1)+'</span><span>'+I(s.where)+'</span></div><h2>'+I(s.t)+'</h2></header>';
