(function(){
'use strict';
var LAT=30.1597978,LNG=31.3127425;
var KEYS=['fajr','dhuhr','asr','maghrib','isha'];
var LAB={fajr:'الفجر',dhuhr:'الظهر',asr:'العصر',maghrib:'المغرب',isha:'العشاء'};
var WD=['الأحد','الاتنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
var MON=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
var LESSONS=[{d:6,s:'عربي',t:'9:00 ص',te:'محمد سراج'},{d:0,s:'قرآن',t:'4:30 م',te:'المعلمة'},{d:2,s:'علم نفس',t:'11:30 ص',te:'أحمد فضل'},{d:3,s:'تاريخ',t:'7:00 م',te:'محمود محمد'},{d:4,s:'إنجليزي',t:'4:00 م',te:'ولاء جمعة'}];
var SUBJ=['اللغة العربية','التاريخ','علم النفس','اللغة الإنجليزية'];
var VERSES=[['إِنَّ اللَّهَ مَعَ الصَّابِرِينَ','البقرة : 153','مهما ضاق بك الدنيا، تذكري أن الله معك دائماً'],['فَإِنَّ مَعَ الْعُسْرِ يُسْرًا','الشرح : 5','بعد كل تعب راحة جاية، كملي'],['أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ','الرعد : 28','قلبك بيرتاح بذكر ربنا، ولو دقيقة'],['وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ','الطلاق : 3','اعملي اللي عليكي وسيبي الباقي لله'],['وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ','الضحى : 5','ربنا هيعطيكي لحد ما ترضي'],['لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا','البقرة : 286','ربنا عارف طاقتك، متحمليش نفسك فوق قدرها'],['فَاذْكُرُونِي أَذْكُرْكُمْ','البقرة : 152','اذكريه يذكرك'],['وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ','الحديد : 4','معاكي في كل مكان، مش لوحدك']];
var AZ=['أستغفر الله ٣ مرات','سبحان الله ٣٣','الحمد لله ٣٣','الله أكبر ٣٤','آية الكرسي'];
var NAV=[['home','الرئيسية','🏠'],['pray','الصلاة','🕌'],['study','مذاكرتي','🎓'],['tasks','مهامي','✅'],['calm','سكينتي','☕']];
var PAGEOF={home:0};
var D=Math.PI/180,sin=function(x){return Math.sin(x*D)},cos=function(x){return Math.cos(x*D)},tan=function(x){return Math.tan(x*D)};
var asin=function(x){return Math.asin(x)/D},acos=function(x){return Math.acos(x)/D},atan2=function(y,x){return Math.atan2(y,x)/D},acot=function(x){return Math.atan(1/x)/D};
function fix(a,b){a=a-b*Math.floor(a/b);return a<0?a+b:a}
function jul(y,m,d){if(m<=2){y--;m+=12}var A=Math.floor(y/100),B=2-A+Math.floor(A/4);return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+B-1524.5}
function sunPos(jd){var Dd=jd-2451545,g=fix(357.529+0.98560028*Dd,360),q=fix(280.459+0.98564736*Dd,360),L=fix(q+1.915*sin(g)+0.02*sin(2*g),360),e=23.439-3.6e-7*Dd,dec=asin(sin(e)*sin(L)),RA=fix(atan2(cos(e)*sin(L),cos(L))/15,24);return{dec:dec,eq:q/15-RA}}
function times(c,off){
 var jd=jul(c.y,c.m,c.d)-LNG/360;
 function mid(t){return fix(12-sunPos(jd+t).eq,24)}
 function ang(a,t,dir){var p=sunPos(jd+t),n=mid(t),h=(1/15)*acos((-sin(a)-sin(p.dec)*sin(LAT))/(cos(p.dec)*cos(LAT)));return n+(dir==='ccw'?-h:h)}
 function asr(t){var p=sunPos(jd+t);return ang(-acot(1+tan(Math.abs(LAT-p.dec))),t,'cw')}
 var raw={fajr:ang(19.5,5/24,'ccw'),sunrise:ang(0.833,6/24,'ccw'),dhuhr:mid(12/24),asr:asr(13/24),maghrib:ang(0.833,18/24,'cw'),isha:ang(17.5,18/24,'cw')};
 var o={};for(var k in raw)o[k]=raw[k]+off-LNG/15;return o}
function instant(c,h,off){return new Date(Date.UTC(c.y,c.m-1,c.d)+h*3600000-off*3600000)}
function cairo(now){var p=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now),g=function(t){return +p.filter(function(x){return x.type===t})[0].value};return{y:g('year'),m:g('month'),d:g('day')}}
function offsetOf(at){var n=new Intl.DateTimeFormat('en-US',{timeZone:'Africa/Cairo',timeZoneName:'longOffset'}).formatToParts(at).filter(function(x){return x.type==='timeZoneName'})[0].value,m=/GMT([+-])(\d{1,2}):?(\d{2})?/.exec(n);if(!m)return 2;return (m[1]==='-'?-1:1)*(+m[2]+(+(m[3]||0))/60)}
function addDays(c,n){var x=new Date(Date.UTC(c.y,c.m-1,c.d)+n*864e5);return{y:x.getUTCFullYear(),m:x.getUTCMonth()+1,d:x.getUTCDate()}}
function key(c){return c.y+'-'+('0'+c.m).slice(-2)+'-'+('0'+c.d).slice(-2)}
function wday(c){return new Date(Date.UTC(c.y,c.m-1,c.d)).getUTCDay()}
function ctext(h){var t=Math.round(h*60),H=Math.floor(t/60)%24,M=t%60,s=H<12?'ص':'م',h12=H%12===0?12:H%12;return h12+':'+('0'+M).slice(-2)+' '+s}
function words(ms){var t=Math.max(0,Math.round(ms/60000)),h=Math.floor(t/60),m=t%60;
 var hw=h===0?'':h===1?'ساعة':h===2?'ساعتين':h<=10?h+' ساعات':h+' ساعة';
 var mw=m===0?'':m===1?'دقيقة':m===2?'دقيقتين':m<=10?m+' دقايق':m+' دقيقة';
 if(!hw&&!mw)return 'أقل من دقيقة';if(!hw)return mw;if(!mw)return hw;return hw+' و'+mw}
function load(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

var st=load('sakan.state.v1',{date:'',started:false,done:{},rounds:{},wird:false,pos:'البقرة، آية 57',todos:null,subs:{},notes:[]});
st.started=false;
var tab='home',showAz=false,photo=null,snooze=0,subj='إنجليزي',len=25,left=25*60,running=false,tick=null,fin='',notified={},lastKey='';
function persist(){save('sakan.state.v1',st)}
var DEF=['الصلاة في وقتها','مذاكرة ساعتين','شرب الماء','قراءة كتاب','الاهتمام بنفسي'];
function rollover(k){if(!st.todos)st.todos=DEF.map(function(t){return{t:t,d:false}});if(st.date!==k){st.date=k;st.done={};st.rounds={};st.wird=false;st.subs={};st.todos.forEach(function(t){t.d=false});persist()}}

function compute(){
 var now=new Date(),c=cairo(now),off=offsetOf(now),k=key(c);rollover(k);
 var T=times(c,off);
 var today=KEYS.map(function(p){return{p:p,l:LAB[p],at:instant(c,T[p],off),tx:ctext(T[p])}});
 var next=today.filter(function(x){return x.at>now})[0];
 if(!next){var tm=addDays(c,1),o2=offsetOf(instant(tm,12,off)),T2=times(tm,o2);next={p:'fajr',l:LAB.fajr,at:instant(tm,T2.fajr,o2),tx:ctext(T2.fajr)}}
 var passed=today.filter(function(x){return x.at<=now});
 return{now:now,c:c,k:k,T:T,today:today,next:next,passed:passed}
}
function mark(p,how){st.done[p]=how;persist();render()}
function onFile(p,f){var r=new FileReader();r.onload=function(){photo={src:r.result,l:LAB[p]};snooze=0;mark(p,'photo')};r.readAsDataURL(f)}


var A=window.ART,ic=A.ic;
function pad(n){return ('0'+n).slice(-2)}
function hms(ms){var s=Math.max(0,Math.floor(ms/1000));return pad(Math.floor(s/3600))+':'+pad(Math.floor(s/60)%60)+':'+pad(s%60)}
function dayIdx(c){return Math.floor(Date.UTC(c.y,c.m-1,c.d)/864e5)}
st.gr=st.gr||[];st.kh=st.kh||[];
var sel='',gtab='gr',vofs=0,nextAt=0,speaking=false;
var SN=["الفاتحة", "البقرة", "آل عمران", "النساء", "المائدة", "الأنعام", "الأعراف", "الأنفال", "التوبة", "يونس", "هود", "يوسف", "الرعد", "إبراهيم", "الحجر", "النحل", "الإسراء", "الكهف", "مريم", "طه", "الأنبياء", "الحج", "المؤمنون", "النور", "الفرقان", "الشعراء", "النمل", "القصص", "العنكبوت", "الروم", "لقمان", "السجدة", "الأحزاب", "سبأ", "فاطر", "يس", "الصافات", "ص", "الزمر", "غافر", "فصلت", "الشورى", "الزخرف", "الدخان", "الجاثية", "الأحقاف", "محمد", "الفتح", "الحجرات", "ق", "الذاريات", "الطور", "النجم", "القمر", "الرحمن", "الواقعة", "الحديد", "المجادلة", "الحشر", "الممتحنة", "الصف", "الجمعة", "المنافقون", "التغابن", "الطلاق", "التحريم", "الملك", "القلم", "الحاقة", "المعارج", "نوح", "الجن", "المزمل", "المدثر", "القيامة", "الإنسان", "المرسلات", "النبأ", "النازعات", "عبس", "التكوير", "الانفطار", "المطففين", "الانشقاق", "البروج", "الطارق", "الأعلى", "الغاشية", "الفجر", "البلد", "الشمس", "الليل", "الضحى", "الشرح", "التين", "العلق", "القدر", "البينة", "الزلزلة", "العاديات", "القارعة", "التكاثر", "العصر", "الهمزة", "الفيل", "قريش", "الماعون", "الكوثر", "الكافرون", "النصر", "المسد", "الإخلاص", "الفلق", "الناس"],AC=[7, 286, 200, 176, 120, 165, 206, 75, 129, 109, 123, 111, 43, 52, 99, 128, 111, 110, 98, 135, 112, 78, 118, 64, 77, 227, 93, 88, 69, 60, 34, 30, 73, 54, 45, 83, 182, 88, 75, 85, 54, 53, 89, 59, 37, 35, 38, 29, 18, 45, 60, 49, 62, 55, 78, 96, 29, 22, 24, 13, 14, 11, 11, 18, 12, 12, 30, 52, 52, 44, 28, 28, 20, 56, 40, 31, 50, 40, 46, 42, 29, 19, 36, 25, 22, 17, 19, 26, 30, 20, 15, 21, 11, 8, 8, 19, 5, 8, 8, 11, 11, 8, 3, 9, 5, 4, 7, 3, 6, 3, 5, 4, 5, 6];
var RC=[['mishari_al_afasy','مشاري راشد العفاسي',7],['siddiq_minshawi','محمد صديق المنشاوي',9],['khalil_al_husary','محمود خليل الحصري',6],['abdul_baset','عبد الباسط عبد الصمد',2]];
var CHS=[286,56708,32130,35002,26228,27874,31034,11629,23682,16480,17144,15932,7809,7690,6101,16963,14384,14243,8620,11792,10853,11516,9560,12474,8291,11843,10384,12866,9235,7543,4766,3379,12300,7836,7054,6564,8123,6659,10585,10991,7322,7674,7785,3166,4516,5798,5256,5386,3339,3303,3303,2870,3126,3245,3550,3674,5472,4448,4218,3395,2087,1657,1761,2368,2711,2408,2940,2762,2421,2077,2087,2462,1870,2255,1498,2328,1808,1672,1675,1254,938,737,1607,978,1006,572,667,847,1277,763,544,707,395,253,363,650,289,911,371,398,360,297,184,337,246,200,270,131,244,209,218,141,193,198];
var BPS={'mishari_al_afasy':16006,'siddiq_minshawi':14429,'khalil_al_husary':10816,'abdul_baset':19716};
var BUILD='25';
var QSEC=48000;
if(!st.q||!st.q.s)st.q={s:2,a:57,r:RC[0][0]};
if(!RC.some(function(x){return x[0]===st.q.r}))st.q.r=RC[0][0];
if(st.ofv!==2){
 var had=0;try{had=ofCountAll()}catch(e){}
 try{caches.delete('sakan-audio-v1')}catch(e){}
 st.of={r:{}};st.ofv=2;if(had>0)st.mignote=1;persist();
}
var playing=false,aerr='',TXT={},tmerr=false;
var QC2='sakan-surah-v1';
function p3(n){return ('00'+n).slice(-3)}
function qpos(){st.pos=SN[st.q.s-1]+'، آية '+st.q.a;persist()}
function ldtxt(n){if(TXT[n]||TXT['l'+n])return;TXT['l'+n]=1;fetch(qtxt(n)).then(function(r){return r.json()}).then(function(j){TXT[n]=j.data.ayahs.map(function(x){return x.text});render()}).catch(function(){caches.open(QC2).then(function(c){return c.match(qtxt(n))}).then(function(res){return res?res.json():null}).then(function(j){if(j&&j.data){TXT[n]=j.data.ayahs.map(function(x){return x.text});render()}else TXT['l'+n]=0}).catch(function(){TXT['l'+n]=0})})}
function atxt(){var a=TXT[st.q.s];if(!a)return '';var t=a[st.q.a-1]||'';if(st.q.a===1&&st.q.s!==1&&t.indexOf('بِسْمِ')===0)t=t.split(' ').slice(4).join(' ');return t}
function rid(r){for(var i=0;i<RC.length;i++)if(RC[i][0]===r)return RC[i][2];return RC[0][2]}
function qtxt(s){return 'https://api.alquran.cloud/v1/surah/'+s+'/quran-uthmani'}
function suUrl(r,s){return 'https://download.quranicaudio.com/qdc/'+r+'/murattal/'+s+'.mp3'}
function tmUrl(r,s){return 'https://api.qurancdn.com/api/qdc/audio/reciters/'+rid(r)+'/audio_files?chapter='+s+'&segments=true'}
var TM={};
function tmArr(r,s){return TM[r+'|'+s]||null}
function tmParse(j){var af=(j&&j.audio_files&&j.audio_files[0])||null,vt=(af&&af.verse_timings)||[];if(!vt.length)return null;var o=[];for(var i=0;i<vt.length;i++){var x=vt[i];o.push({from:+x.timestamp_from||0,to:+x.timestamp_to||0})}return o}
function tmLoad(r,s,cb){
 var k=r+'|'+s;
 if(TM[k]){if(cb)cb(TM[k]);return}
 var u=tmUrl(r,s);
 fetch(u,{cache:'no-store'}).then(function(res){if(!res||!res.ok)throw 0;return res.json().then(function(j){caches.open(QC2).then(function(c){c.put(u,new Response(JSON.stringify(j),{headers:{'Content-Type':'application/json'}}))}).catch(function(){});return j})})
 .then(function(j){var a=tmParse(j);if(a)TM[k]=a;if(cb)cb(a)})
 .catch(function(){caches.open(QC2).then(function(c){return c.match(u)}).then(function(res){return res?res.json():null}).then(function(j){var a=j?tmParse(j):null;if(a)TM[k]=a;if(cb)cb(a)}).catch(function(){if(cb)cb(null)})});
}
var SZ={};
function szKey(r,s){return 'sz|'+r+'|'+s}
function szGet(r,s,cb){
 var k=szKey(r,s);
 if(SZ[k]!==undefined){cb(SZ[k]>0?SZ[k]:0);return}
 try{var v=localStorage.getItem(k);if(v){SZ[k]=+v;setTimeout(function(){cb(+v)},0);return}}catch(e){}
 var u=suUrl(r,s);
 fetch(u,{method:'HEAD'}).then(function(res){
   var n=+(res.headers.get('content-length')||0);
   if(!n){return fetch(u,{headers:{Range:'bytes=0-0'}}).then(function(r2){var cr=r2.headers.get('content-range')||'';var m=cr.match(/\/(\d+)/);return m?+m[1]:0})}
   return n;
 }).then(function(n){SZ[k]=n||-1;if(n){try{localStorage.setItem(k,n)}catch(e){}}setTimeout(function(){cb(n||0)},0)}).catch(function(){SZ[k]=-1;setTimeout(function(){cb(0)},0)});
}
var au=new Audio(),auSrc='',obu=null,pendSeek=null,needSeek=false;
au.preload='auto';
function seekA(){var t=tmArr(st.q.r,st.q.s);if(t&&t[st.q.a-1]){var x=t[st.q.a-1].from/1000;if(au.readyState>=1){try{au.currentTime=x}catch(e){}}else pendSeek=x}}
au.onloadedmetadata=function(){if(pendSeek!==null){try{au.currentTime=pendSeek}catch(e){}pendSeek=null}};
au.ontimeupdate=function(){
 var t=tmArr(st.q.r,st.q.s);if(!t||!t.length)return;
 var ms=au.currentTime*1000,a=t.length;
 for(var i=0;i<t.length;i++){if(ms<t[i].to){a=i+1;break}}
 if(a!==st.q.a&&a>0){st.q.a=a;qpos();render()}
};
au.onended=function(){playing=false;render()};
au.onerror=function(){if(playing){playing=false;aerr='ما قدرتش أشغل الصوت، اتأكدي إن النت شغال.';render()}};
function aplay(){
 var r=st.q.r,s=st.q.s,u=suUrl(r,s);
 aerr='';playing=true;
 tmLoad(r,s,function(a){if(!a){tmerr=true;render();return}if(needSeek){seekA();needSeek=false}});
 var go=function(src){
  if(src!==auSrc){auSrc=src;pendSeek=null;au.src=src;try{au.load()}catch(e){}needSeek=true}
  if(needSeek){seekA();needSeek=false}
  var p=au.play();
  if(p&&p.catch)p.catch(function(){playing=false;aerr=ofSurah(r,s)?'ما قدرتش أشغل الصوت.':'ما قدرتش أشغل الصوت، اتأكدي من النت، أو نزّلي السورة من تحت عشان تشتغل من غير نت.';render()});
  render();
 };
 if(ofSurah(r,s)){
  caches.open(QC2).then(function(c){return c.match(u)}).then(function(res){
   if(!res){go(u);return}
   return res.blob().then(function(b){if(obu){try{URL.revokeObjectURL(obu)}catch(e){}}obu=URL.createObjectURL(b);go(obu)});
  }).catch(function(){go(u)});
 }else go(u);
}
function astop(){playing=false;au.pause();render()}
function astep(d){var q=st.q;if(d>0){if(q.a<AC[q.s-1])q.a++;else if(q.s<114){q.s++;q.a=1}else{return false}}else{if(q.a>1)q.a--;else if(q.s>1){q.s--;q.a=AC[q.s-1]}else return false}return true}
/* ===== offline surah downloads ===== */
var qdl=null,qallArm=false;
function mb(b){b=b||0;if(b>=1e9)return (Math.round(b/1e8)/10)+' جيجا';return (Math.round(b/1e5)/10)+' ميجا'}
function ofMap(r){st.of=st.of||{r:{}};st.of.r[r]=st.of.r[r]||{};return st.of.r[r]}
function ofSurah(r,s){var m=st.of&&st.of.r&&st.of.r[r],e=(m&&m[s])||null;return (e&&e.v===2&&e.b>0)?e:null}
function ofBytes(r){var m=(st.of&&st.of.r&&st.of.r[r])||{},t=0;for(var k in m)t+=m[k].b||0;return t}
function ofCount(r){var m=(st.of&&st.of.r&&st.of.r[r])||{},n=0;for(var k in m)n++;return n}
function ofBytesAll(){var R=(st.of&&st.of.r)||{},t=0;for(var r in R){for(var k in R[r])t+=R[r][k].b||0}return t}
function ofCountAll(){var R=(st.of&&st.of.r)||{},n=0;for(var r in R){for(var k in R[r])n++}return n}
function rname(r){for(var i=0;i<RC.length;i++)if(RC[i][0]===r)return RC[i][1];return r}
function qneed(need,cb){
 if(!navigator.storage||!navigator.storage.estimate){cb(true,0);return}
 navigator.storage.estimate().then(function(e){var free=(e.quota||0)-(e.usage||0);cb(free>need*1.15,free)}).catch(function(){cb(true,0)})
}
function qdlStart(list){
 if(qdl)return;
 var r=st.q.r,need=0;
 list.forEach(function(s){need+=SZ[szKey(r,s)]>0?SZ[szKey(r,s)]:(BPS[r]||16000)*400});
 ofMap(r);
 try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
 qneed(need,function(ok,free){
  if(!ok){aerr='المساحة مش كفاية: فاضي على الموبايل '+mb(free)+' والسور دي محتاجة حوالي '+mb(need)+'.';render();return}
  qbegin(list);
 });
}
function qbegin(list){
 var r=st.q.r,j={r:r,list:list,i:0,tot:list.length,bytes:0,cur:list[0],curGot:0,curTot:0,stop:false};
 qdl=j;aerr='';render();
 qnext();
}
function qnext(){
 var j=qdl;if(!j)return;
 if(j.stop||j.i>=j.list.length){qfin();return}
 var s=j.list[j.i],r=j.r,u=suUrl(r,s),u2=tmUrl(r,s);
 j.cur=s;j.curGot=0;j.curTot=0;render();
 fetch(u,{cache:'no-store'}).then(function(res){
  if(!res||!res.ok)throw new Error('http'+(res?res.status:'0'));
  j.curTot=+(res.headers.get('content-length')||0);
  var rd=res.body.getReader(),chunks=[],got=0;
  var pump=function(){
   return rd.read().then(function(x){
    if(x.done)return done();
    chunks.push(x.value);got+=x.value.length;j.curGot=got;j.bytes+=x.value.length;
    return pump();
   });
  };
  var done=function(){
   var blob=new Blob(chunks,{type:'audio/mpeg'});
   return caches.open(QC2).then(function(c){
    return c.put(u,new Response(blob,{headers:{'Content-Type':'audio/mpeg','Content-Length':String(blob.size)}})).then(function(){
     var m=ofMap(r);m[s]={b:blob.size,t:Date.now(),v:2};persist();
     return fetch(u2,{cache:'no-store'}).then(function(r2){return r2&&r2.ok?r2.json():null}).then(function(jj){if(jj){var a=tmParse(jj);if(a)TM[r+'|'+s]=a;return c.put(u2,new Response(JSON.stringify(jj),{headers:{'Content-Type':'application/json'}}))}}).catch(function(){}).then(function(){
      return fetch(qtxt(s),{cache:'no-store'}).then(function(r3){if(r3&&r3.ok)return c.put(qtxt(s),r3)}).catch(function(){});
     });
    });
   });
  };
  return pump();
 }).then(function(){if(qdl===j){j.i++;qnext()}}).catch(function(e){
  if(qdl!==j)return;
  var quota=/quota|space/i.test(String(e&&e.name)+String(e&&e.message));
  if(quota){j.stop=true;aerr='المساحة على الموبايل خلصت. امسحي سور مش بتسمعيها وجربي تاني، اللي اتحمّل محفوظ.';qfin();return}
  j.stop=true;aerr='التحميل وقف، النت قطع. اللي اتحمّل محفوظ، ولو رجعتي تاني هيكمّل من مكانه.';qfin();
 });
}
function qfin(){qdl=null;persist();render()}
function qdel(s){
 var r=st.q.r,u=suUrl(r,s),u2=tmUrl(r,s),R=(st.of&&st.of.r)||{},keepTxt=false;
 for(var o in R){if(o!==r&&R[o]&&R[o][s])keepTxt=true}
 caches.open(QC2).then(function(c){var ps=[c.delete(u),c.delete(u2)];if(!keepTxt)ps.push(c.delete(qtxt(s)));return Promise.all(ps)})
 .then(function(){var m=st.of&&st.of.r&&st.of.r[r];if(m)delete m[s];persist();render()});
}
function qdelAll(){
 caches.open(QC2).then(function(c){return c.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k.url.indexOf('https://download.quranicaudio.com/qdc/')===0||k.url.indexOf('api.qurancdn.com')>=0||k.url.indexOf('api.alquran.cloud')>=0}).map(function(k){return c.delete(k)}))})})
 .then(function(){if(st.of)st.of.r={};persist();render()});
}
function szTxt(r,s){var n=SZ[szKey(r,s)];if(n===undefined){szGet(r,s,function(){render()});return ''}if(n>0)return ' (≈'+mb(n)+')';return ''}
function ofUI(){
 var r=st.q.r,s=st.q.s,have=ofSurah(r,s),tot=ofBytesAll(),cnt=ofCountAll();
 var h='<div class="ofs"><div class="ofh"><b>القرآن من غير نت</b><small>نزّلي السورة مرة واحدة وتشتغل بعد كده بدون إنترنت.</small></div>';
 if(qdl&&qdl.r===r){
  var pc=qdl.curTot?Math.min(100,Math.round(qdl.curGot/qdl.curTot*100)):0;
  h+='<div class="bar"><i style="width:'+pc+'%"></i></div><p class="ofst">بيتحمّل سورة '+SN[qdl.cur-1]+'، '+pc+'%'+(qdl.curTot?'، '+mb(qdl.curGot)+' من '+mb(qdl.curTot):'')+(qdl.tot>1?' ('+(qdl.i+1)+' من '+qdl.tot+')':'')+'</p><div class="ofr"><button class="g" data-qstop="1">وقفي التحميل</button></div>';
 }else if(qdl){
  h+='<p class="ofst">فيه تحميل شغال دلوقتي بصوت '+rname(qdl.r)+'. استني لحد ما يخلص، أو وقفيه.</p><div class="ofr"><button class="g" data-qstop="1">وقفي التحميل</button></div>';
 }else if(have){
  h+='<p class="ofst">سورة '+SN[s-1]+' محفوظة على الموبايل بصوت '+rname(r)+' ('+mb(have.b)+').</p><div class="ofr"><button class="g" data-qdel="'+s+'">امسحيها</button></div>';
 }else{
  h+='<p class="ofst">هتتحفظ بصوت '+rname(r)+'.</p><div class="ofr"><button class="p" data-qdl="'+s+'">نزّلي سورة '+SN[s-1]+szTxt(r,s)+'</button></div>';
 }
 if(!qdl){
  var full=Math.round((BPS[r]||16000)*QSEC/1e6),fs=(full>=1000?(Math.round(full/100)/10)+' جيجا':full+' ميجا');
  h+='<div class="ofr"><button class="'+(qallArm?'p':'g')+'" data-qall="1">'+(qallArm?'متأكدة؟ هتنزّل ≈'+fs:'نزّلي القرآن كله (≈'+fs+')')+'</button></div>';
  if(qallArm)h+='<p class="ofst">ده كبير على مساحة الموبايل عادةً. الأفضل تنزّلي السور اللي بتسمعيها.</p>';
 }
 h+='<p class="ofst">'+(cnt?'المحفوظ على الموبايل: '+cnt+' سورة، '+mb(tot):'مفيش حاجة محفوظة لحد دلوقتي')+'</p>';
 if(cnt&&!qdl)h+='<div class="ofr"><button class="g" data-qdelall="1">امسحي كل المحفوظ</button></div>';
 if(st.mignote)h+='<p class="ofst">النسخة الجديدة بتحفظ السورة كملف واحد، فالسور اللي نزّلتيها قبل كده اتمسحت وبتنزّليها تاني مرة واحدة.</p>';
 h+='</div>';
 return h;
}


var COMFORT=['مهما كان الحمل ثقيل، إنتِ أقوى مما تتخيلي','خدي نفس عميق، ده يوم وهيعدي','ربنا مش هيسيبك أبداً','اللي ليكي هيوصلك، حتى لو اتأخر','إنتِ بتعملي أحسن ما عندك، وده كفاية'];
var DAILY=['كُلُّ شيءٍ سيكونُ بخير، فَثِقي بالله دائماً ..','اللهم اجعل لي في كل يوم نوراً وراحة بال ..','وما توفيقي إلا بالله، عليه توكلت ..','يا رب لك الحمد حتى ترضى ..'];
function hijri(now){try{return new Intl.DateTimeFormat('ar-EG-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'long',year:'numeric',timeZone:'Africa/Cairo'}).format(now)}catch(e){return ''}}
function frame(inner,cls){return '<div class="frm '+(cls||'')+'">'+inner+'</div>'}
function top(title,iconName,extra){return '<header class="pg"><h2 class="pill2">'+(extra||'')+title+(iconName?' '+ic(iconName,26):'')+'</h2></header>'}
function render(){
 var S=compute(),c=S.c,h='',now=new Date();nextAt=S.next.at.getTime();
 document.body.className='bg-'+(!st.started?'splash':tab);
 if(!st.started){
  h+='<div class="sp2"><div class="st2"><img class="bg2" src="img/splash2.webp" alt=""><h1 class="t2">سَكَن</h1><p class="g2">رفيق يومك إلى الطمأنينة '+ic('heart',14)+'</p><button class="b2" data-start="1">لنبدأ '+ic('heart',16)+'</button></div></div>';
  document.getElementById('app').innerHTML=h;return}
 var V=VERSES[(((dayIdx(c)+vofs)%VERSES.length)+VERSES.length)%VERSES.length];
 var waiting=null;for(var i=S.passed.length-1;i>=0;i--){if(!st.done[S.passed[i].p]){waiting=S.passed[i];break}}
 var nag=waiting&&Date.now()>snooze;
 var doneN=S.today.filter(function(x){return st.done[x.p]}).length;
 var tdone=st.todos.filter(function(t){return t.d}).length;
 var showMsg=tab==='home'&&st.msgDay!==S.k;
 if(tab==='home'){
  h+='<div class="corner">'+A.im('hcorner')+'</div><header class="top"><button class="rb" data-go="calm" aria-label="إعدادات">'+ic('gear',20)+'</button><div class="tt"><h1>مرحباً يا چنچون '+ic('heart',16)+'</h1><p>كل يوم بداية أجمل ..</p></div><span class="rb">'+ic('crown',20)+'</span></header>';
  h+='<div class="lside">'+A.im('hsprig')+'</div><div class="ayah">'+A.divider()+'<div>﴿ إن مع العسر يسراً ﴾</div>'+A.divider()+'</div>';
  h+='<div class="tiles">'+
   '<button class="tile" data-go="pray">'+frame('<span class="ti">'+A.ti('mosque')+'</span><b>عبادتي</b><small>قرب من الله</small>')+'</button>'+
   '<button class="tile" data-go="tasks">'+frame('<span class="ti">'+A.ti('book')+'</span><b>مُنجزاتي</b><small>خطوة كل يوم</small>')+'</button>'+
   '<button class="tile" data-go="wird">'+frame('<span class="ti bw">'+A.ti('bow')+'</span><b>وردي</b><small>نور يومك</small>')+'</button>'+
   '<button class="tile" data-go="calm">'+frame('<span class="ti cu">'+A.ti('cup')+'</span><b>سَكينتي</b><small>مساحة لقلبك</small>')+'</button></div>';
  h+='<div class="card pn">'+A.divider()+'<p class="pv">'+V[2]+'</p></div>';
  h+='<p class="vv">سَكَن · نسخة '+BUILD+'</p>';
  if(nag)h+='<div class="card nag"><b>لسه مصلتش '+waiting.l+' يا چنچون</b><p>روحي لصفحة الصلاة وقوليلي صليتي.</p><button class="p" data-go="pray">يلا</button></div>';
 }else if(tab==='pray'){
  h+='<div class="sky"><div class="msq">'+A.im('mosque')+'</div></div><h2 class="stitle">مواقيت الصلاة</h2>'+A.divider();
  h+='<div class="card dtc"><span class="di">'+ic('cal',26)+'</span><div><div>'+WD[wday(c)]+'، '+c.d+' '+MON[c.m-1]+' '+c.y+'</div><div class="hj">'+esc(hijri(now))+' هـ</div></div></div>';
  h+='<div class="pfl">'+A.im('pflower')+'</div><div class="card hero"><div class="hl">'+A.im('lantern')+'</div><p class="l">'+S.next.l+'</p><p class="t">'+S.next.tx+'</p><p class="r">متبقي على الأذان</p><p class="cd"><span id="cd">'+hms(nextAt-Date.now())+'</span> '+ic('clock',24)+'</p></div>';
  h+='<button class="pill3" data-az="1">أذكار الصلاة '+ic('dove',18)+'</button>';
  if(showAz)h+='<div class="card az">'+AZ.map(function(a){return '<div>'+a+'</div>'}).join('')+'</div>';
  if(nag)h+='<div class="card nag"><b>لسه مصلتش '+waiting.l+' يا چنچون</b><p>'+(waiting.p==='isha'?'عارفاكي بتأخري العشاء، بس قوليلي صليتي ولا لسه.':'صليتي؟ ابعتي صورة المصلى وأنا هسكت.')+'</p><div class="acts"><button class="p" data-done="'+waiting.p+'">صليت</button><label class="pick p">'+ic('cam',16)+' صوّري المصلى<input type="file" accept="image/*" capture="environment" data-photo="'+waiting.p+'"></label><button class="g" data-snooze="1">بعد شوية</button></div></div>';
  if(photo)h+='<div class="card photo"><img src="'+photo.src+'" alt=""><p class="cap">الصورة على تليفونك بس، مش بتتبعت لحد.</p></div>';
  h+='<div class="card pr"><h3>الصلوات لهذا اليوم</h3><div class="circles">';
  S.today.forEach(function(x){var d=st.done[x.p],isNext=x.p===S.next.p&&x.at.getTime()===S.next.at.getTime(),cur=!d&&!isNext&&x.at<=now&&x===waiting;
   h+='<button class="pc'+(d?' on':'')+(isNext?' nx':'')+(sel===x.p?' sl':'')+'" data-pc="'+x.p+'"><span class="cc">'+(d?ic('check',20):'')+'</span><span class="cl">'+x.l+'</span><span class="ct">'+x.tx+'</span></button>'});
  h+='</div>';
  if(sel){var sx=S.today.filter(function(x){return x.p===sel})[0];
   h+='<div class="sela"><b>'+sx.l+'</b>'+(st.done[sel]?'<span class="chip">'+(st.done[sel]==='photo'?'صليت (بصورة)':'صليت')+'</span><button class="g" data-undo="'+sel+'">إلغاء</button>':'<button class="p" data-done="'+sel+'">صليت</button><label class="pick">'+ic('cam',16)+' صورة المصلى<input type="file" accept="image/*" capture="environment" data-photo="'+sel+'"></label>')+'</div>'}
  h+='<p class="cap">الشروق '+ctext(S.T.sunrise)+'. محسوبة على الخصوص بطريقة الهيئة المصرية العامة للمساحة.</p></div>';
 }else if(tab==='wird'){
  h+='<div class="corner q">'+A.im('qcorner')+'</div><header class="pg"><h2 class="pill2">رسائل من القرآن '+ic('heart',18)+'</h2></header>';
  h+='<div class="card quran"><p class="qa">قال تعالى:</p><p class="mv">﴿ '+V[0]+' ﴾</p><p class="cap">('+V[1]+')</p></div><div class="card"><p class="ms">'+V[2]+' '+ic('heart',14)+'</p></div>';
  h+='<div class="card wd"><h3>وردي</h3><p>وقفتي عند '+esc(st.pos||'البداية')+'.</p><input type="text" id="pos" value="'+esc(st.pos)+'" aria-label="وقفتي عند"><div style="margin-top:12px"><button class="'+(st.wird?'':'p')+'" data-wird="1">'+(st.wird?'قريت الورد النهاردة (تم)':'قريت ورد النهاردة')+'</button></div></div>';
  ldtxt(st.q.s);
  h+='<div class="card lis"><h3>استمعي للقرآن</h3><label class="lb">القارئ<select data-qr="1">'+RC.map(function(x){return '<option value="'+x[0]+'"'+(x[0]===st.q.r?' selected':'')+'>'+x[1]+'</option>'}).join('')+'</select></label><div class="lrow"><label class="lb">السورة<select data-qs="1">'+SN.map(function(n,i){return '<option value="'+(i+1)+'"'+(i+1===st.q.s?' selected':'')+'>'+(i+1)+'. '+n+'</option>'}).join('')+'</select></label><label class="lb sm">الآية<select data-qa="1">'+Array.apply(null,Array(AC[st.q.s-1])).map(function(_,i){return '<option value="'+(i+1)+'"'+(i+1===st.q.a?' selected':'')+'>'+(i+1)+'</option>'}).join('')+'</select></label></div><p class="mv ay">'+(atxt()?'﴿ '+atxt()+' ﴾':'')+'</p><p class="cap">'+SN[st.q.s-1]+'، آية '+st.q.a+(aerr?' . '+aerr:'')+(tmerr?' . الآية مش متزامنة مع الصوت':'')+'</p>'+ofUI()+'</div>';
  h+='<div class="fld">'+A.im('field')+'</div><div class="player"><button class="rb2" data-an="-1" aria-label="السابق">'+ic('prev',22)+'</button><button class="rb3" data-play="1" aria-label="استمع">'+ic(playing?'pause':'play',30)+'</button><button class="rb2" data-an="1" aria-label="التالي">'+ic('next',22)+'</button></div>';
 }else if(tab==='study'){
  var tl=LESSONS.filter(function(l){return l.d===wday(c)})[0];
  h+='<div class="dl"><div class="bkst">'+A.im('books')+'</div><div class="spr">'+A.im('sprig')+'</div></div>'+top('جدول مذاكرتي','cap')+'<p class="dpill">'+WD[wday(c)]+'، '+c.d+' '+MON[c.m-1]+'</p><div class="card chk">';
  SUBJ.forEach(function(s,i){h+='<label class="todo'+(st.subs[i]?' done':'')+'"><span class="ck'+(st.subs[i]?' on':'')+'">'+(st.subs[i]?ic('check',18):'')+'</span><input type="checkbox" data-sub="'+i+'"'+(st.subs[i]?' checked':'')+'><span class="tx">'+s+'</span></label>'});
  h+='</div><button class="addb half" data-go="tasks">'+ic('plus',20)+' اضافة مهمة</button>';
  var tot=0;for(var s in st.rounds)tot+=st.rounds[s];
  h+='<div class="card tmr"><h3>مؤقت المذاكرة '+ic('hour',20)+'</h3><div class="chips">'+SUBJ.map(function(x){return '<button data-subj="'+x+'" class="'+(x===subj?'sel':'')+'">'+x+'</button>'}).join('')+'</div><div class="chips">'+[25,50].map(function(m){return '<button data-len="'+m+'" class="'+(m===len?'sel':'')+'">'+m+' دقيقة</button>'}).join('')+'</div><div class="trow"><span class="c" id="clk">'+pad(Math.floor(left/60))+':'+pad(left%60)+'</span><button class="rb3" data-run="1" aria-label="تشغيل">'+ic(running?'pause':'play',28)+'</button></div><button class="g" data-reset="1">من الأول</button>'+(fin?'<p class="ok">'+esc(fin)+'</p>':'')+'<p class="cap">جلسات النهاردة: '+(tot||'لسه')+'</p></div>';
  h+='<div class="card"><h3>دروسك</h3><p>'+(tl?'النهاردة '+tl.s+' الساعة '+tl.t+' مع '+tl.te+'.':'مفيش دروس النهاردة، يوم راحة يا چنچون.')+'</p>';
  LESSONS.forEach(function(l){h+='<div class="wk'+(l.d===wday(c)?' today':'')+'"><span class="d">'+WD[l.d]+'</span><b>'+l.s+'</b><span>'+l.t+'</span></div>'});
  h+='</div>';
 }else if(tab==='tasks'){
  h+='<div class="lside t">'+A.im('tsprig')+'</div>'+top('مهامي اليومية','','<span class="tk">'+ic('check',22)+'</span>')+'<div class="card chk">'+st.todos.map(function(t,i){return '<div class="todo'+(t.d?' done':'')+'"><label class="ckl"><span class="ck'+(t.d?' on':'')+'">'+(t.d?ic('check',18):'')+'</span><input type="checkbox" data-tg="'+i+'"'+(t.d?' checked':'')+'><span class="tx">'+esc(t.t)+'</span></label><button class="x g" data-rm="'+i+'" aria-label="مسح">✕</button></div>'}).join('')+'</div><div class="acts addr"><input type="text" id="nt" placeholder="مهمة جديدة"><button class="p" data-add="1">'+ic('plus',18)+' ضيفي</button></div>';
  h+='<div class="card cheer"><div class="bsm">'+A.im('tsprig2')+'</div><p>'+(tdone===st.todos.length&&tdone>0?'خلصتي كل مهامك النهاردة! فخورة بيكي':'أنتِ تبذلين مجهوداً رائعاً، واستحقي كل الخير')+' '+ic('heart',14)+'</p></div>';
 }else if(tab==='calm'){
  h+=top('سَكينتي','leaf')+'<div class="card cal"><div class="tabs">'+[['gr','دفتر الامتنان'],['kh','خواطري'],['cm','برطمان الطمأنينة'],['sb','السبحة']].map(function(t){return '<button data-gt="'+t[0]+'" class="'+(gtab===t[0]?'on':'')+'">'+t[1]+'</button>'}).join('')+'</div>';
  if(gtab==='cm'){h+=jarView()}
  else if(gtab==='sb'){h+=(adhSet?adhView():tsbView())}
  else{var lst=gtab==='gr'?st.notes:st.kh;
   h+='<div class="cupart">'+A.im('cup')+'</div><p class="mh">'+(gtab==='gr'?'ما الذي تشعرين بالامتنان له اليوم؟':'ما الذي يدور في بالك؟')+'</p><textarea id="note" rows="4" placeholder="اكتبي هنا ..">'+(st.dnote?esc(st.dnote):'')+'</textarea>';
   h+='</div><button class="addb" data-note="1">حفظ الملاحظة '+ic('heart',16)+'</button>';
   if(lst.length){h+='<h3 class="sec">ملاحظاتي</h3>';lst.slice().reverse().slice(0,20).forEach(function(n){h+='<div class="card note"><small>'+esc(n.d)+'</small><p>'+esc(n.t)+'</p></div>'})}
  }
  if(gtab==='cm')h+='</div>';
 }
 if(tab==='calm')h+=pushCard();
 h+='<div class="honest"><small>بياناتك بتتحفظ على موبايلك بس. ولما تفعلي الإشعارات هتوصلك حتى لو التطبيق مقفول.</small></div>';
 var N=[['study','مذاكرتي','book'],['tasks','مهامي','star'],['home','','home'],['pray','الصلاة','mosque'],['calm','سكينتي','cup']];
 h+='<nav class="nav">'+N.map(function(n){var on=tab===n[0]||(tab==='wird'&&n[0]==='home');return '<button data-go="'+n[0]+'" class="'+(n[0]==='home'?'hm ':'')+(on?'on':'')+'">'+ic(n[2],n[0]==='home'?30:24)+'<span>'+n[1]+'</span></button>'}).join('')+'</nav>';
 if(showMsg){var M=DAILY[((dayIdx(c)%DAILY.length)+DAILY.length)%DAILY.length];
  h+='<div class="modal"><div class="night"><img class="nbg" src="img/msg.webp" alt=""><div class="mc"><span class="mh2">'+ic('heart',22)+'</span><h3>رسالة لك اليوم '+ic('heart',16)+'</h3><p class="mm">'+M+'</p>'+A.divider()+'<button class="p" data-msgok="1">جميل '+ic('heart',14)+'</button></div></div></div>'}
 var act=document.activeElement&&document.activeElement.id,val=act?document.activeElement.value:null;
 document.getElementById('app').innerHTML=h;
 if(act){var el=document.getElementById(act);if(el){el.focus();if(val!==null)el.value=val}}
 if(nag&&'Notification' in window&&Notification.permission==='granted'&&!notified[waiting.p]){notified[waiting.p]=1;try{new Notification('لسه مصلتش '+waiting.l+' يا چنچون',{icon:'icons/icon-192.png'})}catch(e){}}
}
var jarMood='',jarMsg='';
var JMOODS=[['sad','حزينة'],['tired','تعبانة'],['scared','خايفة'],['happy','مبسوطة'],['lost','مش عارفة']];
function jarDraw(){
 if(typeof JAR==='undefined'||typeof jarGen==='undefined')return;
 var seen=st.jarSeen||(st.jarSeen=[]),gs=st.jarGen||(st.jarGen=[]);
 var m=jarMood||JMOODS[Math.floor(Math.random()*JMOODS.length)][0];
 var c=[];JAR.forEach(function(x,i){if(x.m===m&&seen.indexOf(i)<0)c.push(i)});
 if(!c.length){st.jarSeen=seen=seen.filter(function(i){return JAR[i].m!==m});JAR.forEach(function(x,i){if(x.m===m)c.push(i)})}
 var t;
 if(Math.random()<.35){var p=c[Math.floor(Math.random()*c.length)];seen.push(p);t=JAR[p].t}
 else{t=jarGen(m,function(x){return gs.indexOf(x)>=0});gs.push(t);if(gs.length>400)gs.shift()}
 persist();jarMsg=t}
function jarSvg(){return '<svg class="jarsvg" viewBox="0 0 120 130" aria-hidden="true"><g><rect x="18" y="14" width="84" height="16" rx="7" fill="#c98a98"/><rect x="24" y="8" width="72" height="10" rx="5" fill="#b8737f"/><path d="M26 30h68v8c10 6 14 16 14 30v34c0 16-10 26-24 26H36c-14 0-24-10-24-26V68c0-14 4-24 14-30z" fill="#fdeee9" fill-opacity=".75" stroke="#d9a5ad" stroke-width="3"/><g fill="#f2b6c0" stroke="#e29aa8" stroke-width="1.5"><rect x="30" y="86" width="24" height="16" rx="3" transform="rotate(-14 42 94)"/><rect x="58" y="80" width="26" height="16" rx="3" transform="rotate(10 71 88)"/><rect x="40" y="62" width="26" height="16" rx="3" transform="rotate(-6 53 70)"/><rect x="66" y="58" width="22" height="15" rx="3" transform="rotate(16 77 65)"/></g><path d="M60 110c-9-7-14-12-14-17 0-5 4-8 8-8 3 0 5 2 6 4 1-2 3-4 6-4 4 0 8 3 8 8 0 5-5 10-14 17z" fill="#b8737f"/></g></svg>'}
function jarView(){
 var h='<div class="jar">'+jarSvg()+'<p class="mh">اختاري مزاجك، واسحبي ورقة من البرطمان</p><div class="jchips">';
 JMOODS.forEach(function(m){h+='<button class="jc'+(jarMood===m[0]?' on':'')+'" data-jm="'+m[0]+'">'+m[1]+'</button>'});
 h+='</div>';
 if(jarMsg)h+='<div class="slip" key="'+jarMsg.length+'"><p>'+esc(jarMsg)+'</p><span class="sh">'+ic('heart',16)+'</span></div>';
 h+='<button class="addb" data-jdraw="1">'+(jarMsg?'ورقة تانية':'اسحبي ورقة')+' '+ic('heart',16)+'</button></div>';
 return h}

var TSB=[
 {id:'free',t:'سبحة حرة',s:[{t:'سبّحي براحتك',n:0}],r:'من غير عدد، عدّي براحتك'},
 {id:'after',t:'بعد الصلاة',s:[{t:'سبحان الله',n:33},{t:'الحمد لله',n:33},{t:'الله أكبر',n:34}],r:'العدد: 33 سبحان الله، 33 الحمد لله، 34 الله أكبر',f:'معقّبات لا يخيب قائلهن دبر كل صلاة مكتوبة',src:'رواه مسلم'},
 {id:'sbh',t:'سبحان الله وبحمده',s:[{t:'سبحان الله وبحمده',n:100}],r:'العدد: 100 مرة في اليوم، والأفضل الصبح والمسا',f:'من قال سبحان الله وبحمده في يوم مائة مرة حُطّت خطاياه ولو كانت مثل زبد البحر',src:'متفق عليه'},
 {id:'sbh2',t:'سبحان الله وبحمده، سبحان الله العظيم',s:[{t:'سبحان الله وبحمده، سبحان الله العظيم',n:100}],r:'مفيش عدد محدد في الحديث، هدفك 100',f:'كلمتان خفيفتان على اللسان، ثقيلتان في الميزان، حبيبتان إلى الرحمن',src:'متفق عليه'},
 {id:'ist',t:'الاستغفار',s:[{t:'أستغفر الله',n:100}],r:'العدد: 100 مرة في اليوم',f:'كان النبي ﷺ يستغفر الله في اليوم مائة مرة',src:'رواه مسلم'},
 {id:'sal',t:'الصلاة على النبي ﷺ',s:[{t:'اللهم صلِّ وسلِّم على سيدنا محمد ﷺ',n:100}],r:'مفيش عدد محدد، هدفك 100',f:'من صلّى عليّ صلاة صلّى الله عليه بها عشرًا',src:'رواه مسلم'},
 {id:'hql',t:'لا حول ولا قوة إلا بالله',s:[{t:'لا حول ولا قوة إلا بالله',n:33}],r:'مفيش عدد محدد، هدفك 33',f:'كلمة من كنوز الجنة',src:'متفق عليه'},
 {id:'tah',t:'لا إله إلا الله وحده لا شريك له',s:[{t:'لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير',n:100}],r:'العدد: 100 مرة في اليوم',f:'من قالها مائة مرة في يوم كانت له عدل عشر رقاب، وكُتبت له مائة حسنة، ومُحيت عنه مائة سيئة، وكانت له حرزًا من الشيطان يومه ذلك',src:'متفق عليه'},
 {id:'lah',t:'لا إله إلا الله',s:[{t:'لا إله إلا الله',n:100}],r:'مفيش عدد محدد، هدفك 100'}
];
function tsbSt(){var s=st.tsb||(st.tsb={sel:'after',c:{},day:'',today:0});var d=new Date().toDateString();if(s.day!==d){s.day=d;s.today=0}return s}
function tsbItem(){var s=tsbSt();for(var i=0;i<TSB.length;i++)if(TSB[i].id===s.sel)return TSB[i];return TSB[0]}
function tsbPos(){var s=tsbSt(),it=tsbItem(),p=s.c[it.id]||(s.c[it.id]={i:0,n:0,fin:false});return p}
function tsbHtml(){var it=tsbItem(),p=tsbPos(),sp=it.s[p.i],C=2*Math.PI*86,pr=sp.n?Math.min(1,p.n/sp.n):0;
 var h='<div class="tsb"><p class="tsn">'+esc(sp.t)+'</p>';
 if(it.s.length>1)h+='<p class="tss">'+['الأولى','التانية','التالتة'][p.i]+' من '+it.s.length+'</p>';
 h+='<div class="tring"><svg viewBox="0 0 190 190" aria-hidden="true"><defs><linearGradient id="tg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e58ea4"/><stop offset="1" stop-color="#9a7ad0"/></linearGradient></defs><circle cx="95" cy="95" r="86" class="trb"/><circle cx="95" cy="95" r="86" class="trf" id="trf" stroke-dasharray="'+C.toFixed(1)+'" stroke-dashoffset="'+(C*(1-pr)).toFixed(1)+'"/></svg>';
 h+='<button class="tbtn" data-tbt="1" aria-label="عدّي"><b id="tcn">'+p.n+'</b>'+(sp.n?'<span id="tct">من '+sp.n+'</span>':'<span id="tct">مرة</span>')+'</button></div>';
 h+=(p.fin?'<p class="tfin">تقبّل الله منكِ، كملتي '+ic('heart',15)+'</p>':'<p class="tfin e">&nbsp;</p>');
 h+='<button class="trs" data-tbr="1">من الأول</button><p class="tday" id="tday">النهاردة: '+tsbSt().today+'</p></div>';
 return h}
function tsbInfo(){var it=tsbItem(),h='<div class="tinfo"><p class="tr1">'+esc(it.r)+'</p>';if(it.f)h+='<p class="tf">'+esc(it.f)+'</p><p class="tsr">'+esc(it.src)+'</p>';return h+'</div>'}
function tsbView(){var s=tsbSt(),h=tsbHtml()+tsbInfo()+adhHome();h+='<p class="mh tsl">اختاري ذكر</p><div class="tlist">';
 TSB.forEach(function(it){var tg=it.s.length>1?'33 · 33 · 34':(it.s[0].n?it.s[0].n+' مرة':'من غير عدد');h+='<button class="tit'+(s.sel===it.id?' on':'')+'" data-tbs="'+it.id+'"><span>'+esc(it.t)+'</span><em>'+tg+'</em></button>'});
 return h+'</div>'}
function tsbTap(){var s=tsbSt(),it=tsbItem(),p=tsbPos(),sp=it.s[p.i];
 if(p.fin){p.fin=false;p.n=0;p.i=0;sp=it.s[0];persist();render()}
 p.n++;s.today++;
 var v=navigator.vibrate?function(x){try{navigator.vibrate(x)}catch(e){}}:function(){};
 if(sp.n&&p.n>=sp.n){
  if(p.i<it.s.length-1){p.i++;p.n=0;v([30,50,30]);persist();render();return}
  p.fin=true;v([40,60,40,60,140]);persist();render();return}
 v(12);persist();var bt=document.querySelector('.tbtn');if(bt){bt.classList.remove('pop');void bt.offsetWidth;bt.classList.add('pop')}
 var c=document.getElementById('tcn');if(c)c.textContent=p.n;
 var f=document.getElementById('trf');if(f&&sp.n){var C=2*Math.PI*86;f.setAttribute('stroke-dashoffset',(C*(1-p.n/sp.n)).toFixed(1))}
 var d=document.getElementById('tday');if(d)d.textContent='النهاردة: '+s.today}
var ADH={"sb": {"t": "أذكار الصباح", "i": "☀", "s": [{"t": "أَعُوذُ بِاللَّهِ مِنَ الشَّيطَانِ الرَّجِيمِ ﴿اللَّهُ لاَ إِلَهَ إِلاَّ هُوَ الْحَيُّ الْقَيُّومُ لاَ تَأْخُذُهُ سِنَةٌ وَلاَ نَوْمٌ لَّهُ مَا فِي السَّمَوَاتِ وَمَا فِي الأَرْضِ مَن ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلاَّ بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلاَ يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلاَّ بِمَا شَاء وَسِعَ كُرْسِيُّهُ السَّمَوَاتِ وَالْأَرْضَ وَلاَ يَؤُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ﴾.", "n": 1}, {"t": "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ ﴿قُلْ هُوَ اللَّهُ أَحَدٌ اللَّهُ الصَّمَدُ لَمْ يَلِدْ وَلَمْ يُولَدْ وَلَمْ يَكُن لَّهُ كُفُواً أَحَدٌ﴾. بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ ﴿قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ مِن شَرِّ مَا خَلَقَ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ﴾. بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ ﴿قُلْ أَعُوذُ بِرَبِّ النَّاسِ مَلِكِ النَّاسِ إِلَهِ النَّاسِ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ مِنَ الْجِنَّةِ وَ النَّاسِ﴾", "n": 3}, {"t": "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَهَ إلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ.", "n": 1}, {"t": "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ.", "n": 1}, {"t": "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لاَ يَغْفِرُ الذُّنوبَ إِلاَّ أَنْتَ.", "n": 1, "f": "من قالها موقنًا بها في النهار فمات من يومه قبل أن يمسي فهو من أهل الجنة، ومن قالها من الليل وهو موقن بها فمات قبل أن يصبح فهو من أهل الجنة", "src": "رواه البخاري"}, {"t": "اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلاَئِكَتِكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلاَّ أَنْتَ وَحْدَكَ لاَ شَرِيكَ لَكَ، وَأَنَّ مُحَمَّداً عَبْدُكَ وَرَسُولُكَ", "n": 4}, {"t": "اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لاَ شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ.", "n": 1}, {"t": "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لاَ إِلَهَ إِلاَّ أَنْتَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ، وَالفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ القَبْرِ، لاَ إِلَهَ إِلاَّ أَنْتَ", "n": 3}, {"t": "حَسْبِيَ اللَّهُ لاَ إِلَهَ إِلاَّ هُوَ عَلَيهِ تَوَكَّلتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ", "n": 7}, {"t": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ: فِي دِينِي وَدُنْيَايَ وَأَهْلِي، وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي، وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَينِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي.", "n": 1}, {"t": "اللَّهُمَّ عَالِمَ الغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لاَ إِلَهَ إِلاَّ أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطانِ وَشَرَكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءاً، أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ.", "n": 1}, {"t": "بِسْمِ اللَّهِ الَّذِي لاَ يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلاَ فِي السّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ", "n": 3}, {"t": "رَضِيتُ بِاللَّهِ رَبَّاً، وَبِالْإِسْلاَمِ دِيناً، وَبِمُحَمَّدٍ ﷺ نَبِيّاً", "n": 3}, {"t": "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغيثُ أَصْلِحْ لِي شَأْنِيَ كُلَّهُ وَلاَ تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.", "n": 1}, {"t": "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ رَبِّ الْعَالَمِينَ، اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذَا الْيَوْمِ:فَتْحَهُ، وَنَصْرَهُ، وَنورَهُ، وَبَرَكَتَهُ، وَهُدَاهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهِ وَشَرِّ مَا بَعْدَهُ.", "n": 1}, {"t": "أَصْبَحْنا عَلَى فِطْرَةِ الْإِسْلاَمِ، وَعَلَى كَلِمَةِ الْإِخْلاَصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ، حَنِيفاً مُسْلِماً وَمَا كَانَ مِنَ الْمُشرِكِينَ.", "n": 1}, {"t": "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ", "n": 100}, {"t": "لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، أَوْ", "n": 10, "note": "أو مرة واحدة عند الكسل"}, {"t": "لاَ إِلَهَ إِلاَّ اللَّهُ، وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", "n": 100, "note": "في الصباح"}, {"t": "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ", "n": 3, "note": "في الصباح"}, {"t": "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْماً نَافِعاً، وَرِزْقاً طَيِّباً، وَعَمَلاً مُتَقَبَّلاً", "n": 1, "note": "في الصباح"}, {"t": "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ", "n": 100, "note": "في اليوم"}, {"t": "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبَيِّنَا مُحَمَّدٍ", "n": 10}]}, "ms": {"t": "أذكار المساء", "s": [{"t": "أَعُوذُ بِاللَّهِ مِنَ الشَّيطَانِ الرَّجِيمِ ﴿اللَّهُ لاَ إِلَهَ إِلاَّ هُوَ الْحَيُّ الْقَيُّومُ لاَ تَأْخُذُهُ سِنَةٌ وَلاَ نَوْمٌ لَّهُ مَا فِي السَّمَوَاتِ وَمَا فِي الأَرْضِ مَن ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلاَّ بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلاَ يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلاَّ بِمَا شَاء وَسِعَ كُرْسِيُّهُ السَّمَوَاتِ وَالْأَرْضَ وَلاَ يَؤُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ﴾.", "n": 1}, {"t": "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ ﴿قُلْ هُوَ اللَّهُ أَحَدٌ اللَّهُ الصَّمَدُ لَمْ يَلِدْ وَلَمْ يُولَدْ وَلَمْ يَكُن لَّهُ كُفُواً أَحَدٌ﴾. بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ ﴿قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ مِن شَرِّ مَا خَلَقَ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ﴾. بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ ﴿قُلْ أَعُوذُ بِرَبِّ النَّاسِ مَلِكِ النَّاسِ إِلَهِ النَّاسِ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ مِنَ الْجِنَّةِ وَ النَّاسِ﴾", "n": 3}, {"t": "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَهَ إلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ.", "n": 1}, {"t": "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ.", "n": 1}, {"t": "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لاَ يَغْفِرُ الذُّنوبَ إِلاَّ أَنْتَ.", "n": 1, "f": "من قالها موقنًا بها في النهار فمات من يومه قبل أن يمسي فهو من أهل الجنة، ومن قالها من الليل وهو موقن بها فمات قبل أن يصبح فهو من أهل الجنة", "src": "رواه البخاري"}, {"t": "اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلاَئِكَتِكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلاَّ أَنْتَ وَحْدَكَ لاَ شَرِيكَ لَكَ، وَأَنَّ مُحَمَّداً عَبْدُكَ وَرَسُولُكَ", "n": 4}, {"t": "اللَّهُمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لاَ شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ.", "n": 1}, {"t": "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لاَ إِلَهَ إِلاَّ أَنْتَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ، وَالفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ القَبْرِ، لاَ إِلَهَ إِلاَّ أَنْتَ", "n": 3}, {"t": "حَسْبِيَ اللَّهُ لاَ إِلَهَ إِلاَّ هُوَ عَلَيهِ تَوَكَّلتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ", "n": 7}, {"t": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ: فِي دِينِي وَدُنْيَايَ وَأَهْلِي، وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي، وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَينِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي.", "n": 1}, {"t": "اللَّهُمَّ عَالِمَ الغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لاَ إِلَهَ إِلاَّ أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطانِ وَشَرَكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءاً، أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ.", "n": 1}, {"t": "بِسْمِ اللَّهِ الَّذِي لاَ يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلاَ فِي السّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ", "n": 3}, {"t": "رَضِيتُ بِاللَّهِ رَبَّاً، وَبِالْإِسْلاَمِ دِيناً، وَبِمُحَمَّدٍ ﷺ نَبِيّاً", "n": 3}, {"t": "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغيثُ أَصْلِحْ لِي شَأْنِيَ كُلَّهُ وَلاَ تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.", "n": 1}, {"t": "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ رَبِّ الْعَالَمِينَ، اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذِهِ اللَّيْلَةِ: فَتْحَهَا، وَنَصْرَهَا، وَنُورَهَا، وَبَرَكَتَهَا، وَهُدَاهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهِ وَشَرِّ مَا بَعْدَهُ.", "n": 1}, {"t": "أَمْسَيْنَا عَلَى فِطْرَةِ الْإِسْلاَمِ، وَعَلَى كَلِمَةِ الْإِخْلاَصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ، حَنِيفاً مُسْلِماً وَمَا كَانَ مِنَ الْمُشرِكِينَ.", "n": 1}, {"t": "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ", "n": 100}, {"t": "لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، أَوْ", "n": 10, "note": "أو مرة واحدة عند الكسل"}, {"t": "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ", "n": 100, "note": "في اليوم"}, {"t": "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ", "n": 3, "note": "في المساء"}, {"t": "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبَيِّنَا مُحَمَّدٍ", "n": 10}]}, "sl": {"t": "أذكار النوم", "s": [{"t": "يَجْمَعُ كَفَّيْهِ ثُمَّ يَنْفُثُ فِيهِمَا فَيَقْرَأُ فِيهِمَا:بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ ﴿قُلْ هُوَ اللَّهُ أَحَدٌ اللَّهُ الصَّمَدُ لَمْ يَلِدْ وَلَمْ يُولَدْ وَلَمْ يَكُن لَّهُ كُفُواً أَحَدٌ﴾. بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ ﴿قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ مِن شَرِّ مَا خَلَقَ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ﴾. بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ ﴿قُلْ أَعُوذُ بِرَبِّ النَّاسِ مَلِكِ النَّاسِ إِلَهِ النَّاسِ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ مِنَ الْجِنَّةِ وَ النَّاسِ﴾ ثُمَّ يَمْسَحُ بِهِمَا مَا اسْتَطَاعَ مِنْ جَسَدِهِ يَبْدَأُ بِهِمَا عَلَى رَأْسِهِ وَوَجْهِهِ وَمَا أَقبَلَ مِنْ جَسَدِهِ .", "n": 3, "note": "تفعلي ذلك ثلاث مرات"}, {"t": "﴿اللَّهُ لاَ إِلَهَ إِلاَّ هُوَ الْحَيُّ الْقَيُّومُ لاَ تَأْخُذُهُ سِنَةٌ وَلاَ نَوْمٌ لَّهُ مَا فِي السَّمَوَاتِ وَمَا فِي الأَرْضِ مَن ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلاَّ بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلاَ يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلاَّ بِمَا شَاء وَسِعَ كُرْسِيُّهُ السَّمَوَاتِ وَالأَرْضَ وَلاَ يَؤُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ﴾.", "n": 1}, {"t": "﴿آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ كُلٌّ آمَنَ بِاللَّهِ وَمَلآئِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لاَ نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِ وَقَالُواْ سَمِعْنَا وَأَطَعْنَا غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ لاَ يُكَلِّفُ اللَّهُ نَفْساً إِلاَّ وُسْعَهَا لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ رَبَّنَا لاَ تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا رَبَّنَا وَلاَ تَحْمِلْ عَلَيْنَا إِصْراً كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِن قَبْلِنَا رَبَّنَا وَلاَ تُحَمِّلْنَا مَا لاَ طَاقَةَ لَنَا بِهِ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَآ أَنتَ مَوْلاَنَا فَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ﴾.", "n": 1}, {"t": "بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِن أَمْسَكْتَ نَفْسِي فارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا، بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ.", "n": 1}, {"t": "اللَّهُمَّ إِنَّكَ خَلَقْتَ نَفْسِي وَأَنْتَ تَوَفَّاهَا، لَكَ مَمَاتُهَا وَمَحْياهَا، إِنْ أَحْيَيْتَهَا فَاحْفَظْهَا، وَإِنْ أَمَتَّهَا فَاغْفِرْ لَهَا. اللَّهُمَّ إِنِّي أَسْأَلُكَ العَافِيَةَ.", "n": 1}, {"t": "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ.", "n": 1}, {"t": "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.", "n": 1}, {"t": "سُبْحَانَ اللَّهِ", "n": 33, "note": "التسبيح قبل النوم"}, {"t": "الْحَمْدُ لِلَّهِ", "n": 33}, {"t": "اللَّهُ أَكْبَرُ", "n": 34}, {"t": "اللَّهُمَّ رَبَّ السَّمَوَاتِ السَّبْعِ وَرَبَّ الأَرْضِ، وَرَبَّ الْعَرْشِ الْعَظِيمِ، رَبَّنَا وَرَبَّ كُلِّ شَيْءٍ، فَالِقَ الْحَبِّ وَالنَّوَى، وَمُنْزِلَ التَّوْرَاةِ وَالْإِنْجِيلِ، وَالْفُرْقَانِ، أَعُوذُ بِكَ مِنْ شَرِّ كُلِّ شَيْءٍ أَنْتَ آخِذٌ بِنَاصِيَتِهِ. اللَّهُمَّ أَنْتَ الأَوَّلُ فَلَيْسَ قَبْلَكَ شَيْءٌ، وَأَنْتَ الآخِرُ فَلَيسَ بَعْدَكَ شَيْءٌ، وَأَنْتَ الظَّاهِرُ فَلَيْسَ فَوْقَكَ شَيْءٌ، وَأَنْتَ الْبَاطِنُ فَلَيْسَ دُونَكَ شَيْءٌ، اقْضِ عَنَّا الدَّيْنَ وَأَغْنِنَا مِنَ الْفَقْرِ.", "n": 1}, {"t": "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا، وَكَفَانَا، وَآوَانَا، فَكَمْ مِمَّنْ لاَ كَافِيَ لَهُ وَلاَ مُؤْوِيَ.", "n": 1}, {"t": "اللَّهُمَّ عَالِمَ الغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لاَ إِلَهَ إِلاَّ أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءاً، أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ.", "n": 1}, {"t": "سُورَةُ السَّجْدَةِ ﴿الم تَنْزِيلُ﴾ وَسُورَةُ الْمُلْكِ ﴿تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ﴾", "n": 1, "note": "اقرئيهما قبل النوم"}, {"t": "اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَوَجَّهْتُ وَجْهِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ، لاَ مَلْجَأَ وَلاَ مَنْجَا مِنْكَ إِلاَّ إِلَيْكَ، آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ، وَبِنَبِيِّكَ الَّذِي أَرْسَلْتَ.", "n": 1}, {"t": "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لاَ يَغْفِرُ الذُّنوبَ إِلاَّ أَنْتَ.", "n": 1, "note": "سيد الاستغفار", "f": "من قالها موقنًا بها في النهار فمات من يومه قبل أن يمسي فهو من أهل الجنة، ومن قالها من الليل وهو موقن بها فمات قبل أن يصبح فهو من أهل الجنة", "src": "رواه البخاري"}]}, "ap": {"t": "أذكار بعد الصلاة", "s": [{"t": "أَسْتَغْفِرُ اللَّهَ", "n": 3}, {"t": "اللَّهُمَّ أَنْتَ السَّلَامُ، وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ", "n": 1}, {"t": "لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", "n": 3}, {"t": "اللَّهُمَّ لاَ مَانِعَ لِمَا أَعْطَيْتَ، وَلاَ مُعْطِيَ لِمَا مَنَعْتَ، وَلاَ يَنْفَعُ ذَا الْجَدِّ مِنْكَ الجَدُّ.", "n": 1}, {"t": "لَا إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ، وَلَهُ الْحَمدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. لاَ حَوْلَ وَلاَ قُوَّةَ إِلاَّ بِاللَّهِ، لاَ إِلَهَ إِلاَّ اللَّهُ، وَلاَ نَعْبُدُ إِلاَّ إِيَّاهُ, لَهُ النِّعْمَةُ وَلَهُ الْفَضْلُ وَلَهُ الثَّنَاءُ الْحَسَنُ، لَا إِلَهَ إِلاَّ اللَّهُ مُخْلِصِينَ لَهُ الدِّينَ وَلَوْ كَرِهَ الكَافِرُونَ.", "n": 1}, {"t": "سُبْحَانَ اللَّهِ", "n": 33}, {"t": "الْحَمْدُ لِلَّهِ", "n": 33}, {"t": "اللَّهُ أَكْبَرُ", "n": 33}, {"t": "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", "n": 1, "note": "تمام المائة"}, {"t": "﴿اللَّهُ لاَ إِلَهَ إِلاَّ هُوَ الْحَيُّ الْقَيُّومُ لاَ تَأْخُذُهُ سِنَةٌ وَلاَ نَوْمٌ لَّهُ مَا فِي السَّمَوَاتِ وَمَا فِي الأَرْضِ مَن ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلاَّ بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلاَ يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلاَّ بِمَا شَاءَ وَسِعَ كُرْسِيُّهُ السَّمَوَاتِ وَالأَرْضَ وَلاَ يَؤُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ﴾", "n": 1, "note": "آية الكرسي", "f": "من قرأها دبر كل صلاة مكتوبة لم يمنعه من دخول الجنة إلا أن يموت", "src": "رواه النسائي، وصححه الألباني"}, {"t": "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ ﴿قُلْ هُوَ اللَّهُ أَحَدٌ اللَّهُ الصَّمَدُ لَمْ يَلِدْ وَلَمْ يُولَدْ وَلَمْ يَكُن لَّهُ كُفُواً أَحَدٌ﴾، بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ ﴿قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ مِن شَرِّ مَا خَلَقَ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ﴾،بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ ﴿قُلْ أَعُوذُ بِرَبِّ النَّاسِ مَلِكِ النَّاسِ إِلَهِ النَّاسِ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ مِنَ الْجِنَّةِ وَ النَّاسِ﴾", "n": 1, "note": "المعوذات، بعد كل صلاة"}, {"t": "لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ يُحْيِي وَيُمِيتُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", "n": 10, "note": "بعد المغرب والفجر"}, {"t": "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْماً نافِعاً، وَرِزْقاً طَيِّباً، وَعَمَلاً مُتَقَبَّلاً", "n": 1, "note": "بعد سلام الفجر"}]}};
var adhSet='',ADK=[['sb','أذكار الصباح'],['ms','أذكار المساء'],['sl','أذكار النوم'],['ap','أذكار بعد الصلاة']];
function adhSt(k){var s=st.adh||(st.adh={}),d=new Date().toDateString(),o=s[k];if(!o||o.day!==d)o=s[k]={day:d,i:0,n:0,fin:false};return o}
function adhHome(){var h='<p class="mh tsl">أذكار اليوم</p><div class="agrid">';
 ADK.forEach(function(k){var o=adhSt(k[0]),T=ADH[k[0]].s.length,pr=o.fin?'خلصتي':(o.i||o.n?'وصلتي '+(o.i+1)+' من '+T:T+' ذكر');h+='<button class="ak" data-ak="'+k[0]+'"><b>'+k[1]+'</b><em>'+pr+'</em></button>'});
 return h+'</div>'}
function adhView(){var S=ADH[adhSet],o=adhSt(adhSet),T=S.s.length,h='<div class="adr"><div class="ahd"><button class="trs" data-ak="">رجوع</button><b>'+S.t+'</b></div>';
 if(o.fin){return h+'<div class="afin"><p>تقبّل الله منكِ</p><p class="asm">كملتي '+S.t+' '+ic('heart',16)+'</p><button class="addb" data-ar="1">من الأول</button></div></div>'}
 var it=S.s[o.i];
 h+='<div class="apb"><i style="width:'+Math.round(o.i/T*100)+'%"></i></div><p class="aps">'+(o.i+1)+' من '+T+'</p>';
 if(it.note)h+='<p class="ano">'+esc(it.note)+'</p>';
 h+='<div class="atx">'+esc(it.t)+'</div>';
 if(it.f)h+='<div class="tinfo"><p class="tf">'+esc(it.f)+'</p><p class="tsr">'+esc(it.src)+'</p></div>';
 h+='<button class="abtn" data-at="1">'+(it.n>1?'<b id="acn">'+o.n+'</b><span>من '+it.n+'</span>':'<b>تمام</b><span>قلتيها</span>')+'</button>';
 h+='<div class="anv"><button class="trs" data-ap="1"'+(o.i?'':' disabled')+'>السابق</button><button class="trs" data-an2="1">التالي</button></div></div>';
 return h}
function adhGo(d){var S=ADH[adhSet],o=adhSt(adhSet);o.n=0;o.i+=d;if(o.i<0)o.i=0;if(o.i>=S.s.length){o.i=S.s.length-1;o.fin=true}persist();render()}
function adhTap(){var S=ADH[adhSet],o=adhSt(adhSet),it=S.s[o.i],v=function(x){try{navigator.vibrate&&navigator.vibrate(x)}catch(e){}};
 o.n++;if(o.n>=it.n){v([30,50,30]);adhGo(1);return}
 v(12);persist();var c=document.getElementById('acn');if(c)c.textContent=o.n;var b=document.querySelector('.abtn');if(b){b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')}}
var pushShow=false;var VAPID_PUB='BMeFKVGAdd5wu5m5hSqYlnOAlGzKwNOpNOKk8tchGdGIA3r3i8kFIQZl9V-GVrZOw4JUuIuCITJ6OJm5Uq0B7h8',pushCode='',pushMsg='';
function pushOK(){return 'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window}
function b2u(b){var p='='.repeat((4-b.length%4)%4),r=atob((b+p).replace(/-/g,'+').replace(/_/g,'/')),o=new Uint8Array(r.length);for(var i=0;i<r.length;i++)o[i]=r.charCodeAt(i);return o}
function pcode(sub){return btoa(JSON.stringify(sub.toJSON()))}
function keyOK(sub){try{var k=sub&&sub.options&&sub.options.applicationServerKey;if(!k)return false;var a=new Uint8Array(k),b=b2u(VAPID_PUB);if(a.length!==b.length)return false;for(var i=0;i<a.length;i++)if(a[i]!==b[i])return false;return true}catch(e){return false}}
function pushCard(){
 var h='<div class="card pushc"><h3>الإشعارات '+ic('heart',15)+'</h3>';
 if(!pushOK()){h+='<p class="mh">'+(/iPhone|iPad|iPod/.test(navigator.userAgent)?'على الآيفون الإشعارات بتشتغل بس بعد ما تضيفي التطبيق للشاشة الرئيسية (iOS 16.4 أو أحدث).':'المتصفح ده مش بيدعم الإشعارات. جربي كروم على الأندرويد.')+'</p></div>';return h}
 if(Notification.permission==='denied'&&!pushCode){h+='<p class="mh">الإشعارات مقفولة من إعدادات المتصفح. افتحي إعدادات الموقع وفعليها وبعدين جربي تاني.</p></div>';return h}
 if(pushCode){h+='<p class="pon">الإشعارات مفعّلة ✅</p>';
  if(pushShow)h+='<p class="mh">ابعتي الكود ده لنوح على واتساب.</p><textarea id="pcode" rows="3" readonly>'+esc(pushCode)+'</textarea><button class="addb" data-pcopy="1">نسخ '+ic('heart',16)+'</button>';
  else h+='<button class="plink" data-pshow="1">لو الإشعارات وقفت اضغطي هنا</button>'}
 else{h+='<p class="mh">تنبيهات الأذان ووردك توصلك حتى لو التطبيق مقفول.</p><button class="addb" data-push="1">فعّلي الإشعارات '+ic('heart',16)+'</button>'}
 if(pushMsg)h+='<p class="mh">'+esc(pushMsg)+'</p>';
 return h+'</div>'}
function pushGo(){
 pushMsg='';
 Notification.requestPermission().then(function(p){
  if(p!=='granted'){pushMsg=p==='denied'?'الإشعارات اتقفلت. فعليها من إعدادات الموقع.':'لم يتم السماح بالإشعارات.';render();return}
  return navigator.serviceWorker.ready.then(function(reg){return reg.pushManager.getSubscription().then(function(s){if(s&&keyOK(s))return s;if(s)return s.unsubscribe().then(function(){return null},function(){return null});return null}).then(function(s){return s||reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b2u(VAPID_PUB)})})}).then(function(s){pushCode=pcode(s);pushMsg='';render()})
 }).catch(function(){pushMsg='حصلت مشكلة في تفعيل الإشعارات. جربي تاني بعد شوية.';render()})}
function pushCopy(){var el=document.getElementById('pcode');if(!el)return;var ok=function(){pushMsg='تم النسخ';render()};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(pushCode).then(ok,function(){el.select();document.execCommand('copy');ok()});else{el.select();document.execCommand('copy');ok()}}
if(pushOK()&&Notification.permission==='granted')navigator.serviceWorker.ready.then(function(r){return r.pushManager.getSubscription()}).then(function(s){if(s&&keyOK(s)){pushCode=pcode(s);if(typeof tab!=='undefined'&&tab==='calm')render()}}).catch(function(){});
document.addEventListener('click',function(e){var t=e.target.closest('[data-start],[data-go],[data-az],[data-done],[data-snooze],[data-subj],[data-len],[data-run],[data-reset],[data-wird],[data-add],[data-rm],[data-note],[data-pc],[data-undo],[data-gt],[data-an],[data-play],[data-msgok],[data-push],[data-pcopy],[data-pshow],[data-jm],[data-jdraw],[data-tbt],[data-tbs],[data-tbr],[data-ak],[data-ar],[data-at],[data-ap],[data-an2],[data-qdl],[data-qstop],[data-qdel],[data-qdelall],[data-qall]');if(!t)return;
 var d=t.dataset;
 if(d.start){st.started=true;persist();render()}
 else if(d.push)pushGo()
 else if(d.pcopy)pushCopy()
 else if(d.pshow){pushShow=true;render()}
 else if(d.jm){jarMood=jarMood===d.jm?'':d.jm;render()}
 else if(d.jdraw){jarDraw();render()}
 else if(d.tbt)tsbTap()
 else if(d.ak!==undefined){adhSet=d.ak;window.scrollTo(0,0);render()}
 else if(d.ar){var z=adhSt(adhSet);z.i=0;z.n=0;z.fin=false;persist();render()}
 else if(d.at)adhTap()
 else if(d.ap)adhGo(-1)
 else if(d.an2)adhGo(1)
 else if(d.tbs){tsbSt().sel=d.tbs;persist();render()}
 else if(d.tbr){var q=tsbPos();q.i=0;q.n=0;q.fin=false;persist();render()}
 else if(d.go){tab=d.go;sel='';window.scrollTo(0,0);render()}
 else if(d.az){showAz=!showAz;render()}
 else if(d.pc){sel=sel===d.pc?'':d.pc;render()}
 else if(d.undo){delete st.done[d.undo];persist();render()}
 else if(d.done)mark(d.done,'plain');
 else if(d.snooze){snooze=Date.now()+20*60000;render()}
 else if(d.subj){subj=d.subj;fin='';render()}
 else if(d.len){len=+d.len;left=len*60;running=false;fin='';render()}
 else if(d.run){running=!running;render()}
 else if(d.reset){running=false;left=len*60;fin='';render()}
 else if(d.wird){st.wird=!st.wird;persist();render()}
 else if(d.gt){gtab=d.gt;render()}
 else if(d.an){if(astep(+d.an)){qpos();if(playing){seekA();render()}else render()}}
 else if(d.play){if(playing)astop();else aplay()}
 else if(d.qdl){qallArm=false;qdlStart([+d.qdl])}
 else if(d.qstop){if(qdl){qdl.stop=true;qfin()}}
 else if(d.qdel){qdel(+d.qdel)}
 else if(d.qdelall){qdelAll()}
 else if(d.qall){if(qallArm){qallArm=false;var all=[];for(var qi=1;qi<=114;qi++)all.push(qi);qdlStart(all)}else{qallArm=true;render()}}
 else if(d.msgok){st.msgDay=st.date;persist();render()}
 else if(d.add){var i=document.getElementById('nt'),v=i.value.trim();if(v){st.todos.push({t:v,d:false});persist();render()}}
 else if(d.rm){st.todos.splice(+d.rm,1);persist();render()}
 else if(d.note){var n=document.getElementById('note'),v2=n.value.trim();if(v2){var c=cairo(new Date()),lst=gtab==='kh'?st.kh:st.notes;lst.push({d:c.d+' '+MON[c.m-1],t:v2});st.dnote='';persist();render()}}
});
document.addEventListener('change',function(e){var t=e.target;
 if(t.dataset.photo&&t.files&&t.files[0]){sel='';onFile(t.dataset.photo,t.files[0])}
 else if(t.dataset.tg){st.todos[+t.dataset.tg].d=t.checked;persist();render()}
 else if(t.dataset.sub){st.subs[t.dataset.sub]=t.checked;persist();render()}
 else if(t.id==='pos'){st.pos=t.value;persist()}
 else if(t.dataset.qr){st.q.r=t.value;persist();if(playing)aplay();else render()}
 else if(t.dataset.qs){st.q.s=+t.value;st.q.a=1;qpos();if(playing)aplay();else render()}
 else if(t.dataset.qa){st.q.a=+t.value;qpos();if(playing)aplay();else render()}
});
document.addEventListener('input',function(e){if(e.target&&e.target.id==='note'){st.dnote=e.target.value;persist()}});
document.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.id==='nt'){var v=e.target.value.trim();if(v){st.todos.push({t:v,d:false});persist();render()}}});
setInterval(function(){
 var cd=document.getElementById('cd');if(cd)cd.textContent=hms(nextAt-Date.now());
 if(running){left=Math.max(0,left-1);var el=document.getElementById('clk');if(el)el.textContent=pad(Math.floor(left/60))+':'+pad(left%60);
  if(left===0){running=false;st.rounds[subj]=(st.rounds[subj]||0)+1;persist();fin='خلصت جلسة '+subj+' ارتاحي شوية.';left=len*60;render()}}
},1000);
setInterval(function(){var a=document.activeElement;if(a&&(a.tagName==='INPUT'&&a.type==='text'||a.tagName==='TEXTAREA'||a.tagName==='SELECT'))return;render()},30000);
function adhLink(u){var m=/[?&]adh=(sb|ms|sl|ap)/.exec(u||'');if(m){tab='calm';gtab='sb';adhSet=m[1];return true}return false}
adhLink(location.search);
if('serviceWorker' in navigator)navigator.serviceWorker.addEventListener('message',function(e){if(e.data&&e.data.go&&adhLink(e.data.go)){window.scrollTo(0,0);render()}});
render();
/* ===== one-time update onto the current build ===== */
function rlOnce(){
 try{var n=+(sessionStorage.getItem('sakan.rl')||0);if(n>2)return;sessionStorage.setItem('sakan.rl',String(n+1))}catch(e){}
 location.reload();
}
function clrShell(cb){
 var keep={'sakan-surah-v1':1};
 try{caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return !keep[k]}).map(function(k){return caches.delete(k)}))}).then(cb,function(){cb()})}catch(e){cb()}
}
function updCheck(){
 if(!navigator.onLine)return;
 fetch('build.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(j){
  if(j&&j.build&&String(j.build)!==BUILD)clrShell(rlOnce);
 }).catch(function(){});
}
if('serviceWorker' in navigator){
 navigator.serviceWorker.addEventListener('controllerchange',function(){rlOnce()});
 window.addEventListener('load',function(){
  navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(function(reg){
   try{reg.update()}catch(e){}
   document.addEventListener('visibilitychange',function(){if(!document.hidden){try{reg.update()}catch(e){}updCheck()}});
   window.addEventListener('online',updCheck);
   setTimeout(updCheck,1200);setTimeout(updCheck,6000);setTimeout(updCheck,20000);
  }).catch(function(){});
 });
}
/* ===== drop anything stored by an older build, and stored entries whose file is gone ===== */
(function(){
 var R=(st.of&&st.of.r)||{},ch=false;
 for(var r in R){for(var s in R[r]){var e=R[r][s];if(!e||e.v!==2||!e.b){delete R[r][s];ch=true}}}
 if(ch)persist();
 try{caches.open(QC2).then(function(c){return c.keys().then(function(ks){
  var u={};ks.forEach(function(k){u[k.url]=1});
  var gone=false;
  for(var r2 in R){for(var s2 in R[r2]){if(!u[suUrl(r2,+s2)]){delete R[r2][s2];gone=true}}}
  if(gone){persist();render()}
  ks.forEach(function(k){if(/everyayah\.com|islamic\.network/.test(k.url))c.delete(k)});
 })}).catch(function(){})}catch(e){}
})();
})();
