(function(){
'use strict';
function R(seed){var s=seed||1;return function(){s=(s*16807)%2147483647;return (s-1)/2147483646}}
var PINKS=['#f7cdd6','#f3b6c4','#eea3b5','#f9dde3','#e993a9','#f5c1cd'];
function bl(x,y,r,col,rot){ // blossom
 var o='<g transform="translate('+x+' '+y+') rotate('+(rot||0)+')">';
 for(var i=0;i<5;i++)o+='<ellipse cx="0" cy="'+(-r*0.62)+'" rx="'+(r*0.5)+'" ry="'+(r*0.66)+'" fill="'+col+'" stroke="#e58aa0" stroke-width=".4" transform="rotate('+(i*72)+')"/>';
 return o+'<circle r="'+(r*0.2)+'" fill="#f6d27a"/></g>'}
function leaf(x,y,l,w,rot,c){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+l+'" fill="'+(c||'#92a67d')+'" opacity=".9" transform="rotate('+rot+' '+x+' '+y+')"/>'}
// blossom branch coming from the top-right corner (viewBox 200x160)
function branch(seed){var r=R(seed||3),o='<svg class="art" viewBox="0 0 200 160" aria-hidden="true"><path d="M205 6C160 20 120 40 70 100C55 118 45 135 38 155" fill="none" stroke="#8a6a5c" stroke-width="3.2" stroke-linecap="round"/><path d="M150 26C140 50 128 62 112 70M96 74C86 96 70 108 52 118" fill="none" stroke="#8a6a5c" stroke-width="2" stroke-linecap="round"/>';
 for(var i=0;i<11;i++){var t=i/10,x=190-t*130,y=10+t*110+r()*14;o+=leaf(x+r()*20-10,y+r()*16,9+r()*4,3.6,r()*180)}
 for(var k=0;k<13;k++){var u=r(),x2=190-u*150+r()*18,y2=8+u*125+r()*22;o+=bl(x2,y2,9+r()*6,PINKS[Math.floor(r()*PINKS.length)],r()*72)}
 return o+'</svg>'}
// hydrangea cluster (n small flowers in a dome)
function hydrangea(w,h,n,seed){var r=R(seed||5),o='<svg class="art" viewBox="0 0 '+w+' '+h+'" aria-hidden="true">';
 var cx=w/2,cy=h*0.55,rx=w*0.46,ry=h*0.42;
 for(var i=0;i<n;i++){var a=r()*Math.PI*2,d=Math.sqrt(r()),x=cx+Math.cos(a)*d*rx,y=cy+Math.sin(a)*d*ry*(Math.sin(a)<0?1.05:0.9);o+=bl(x,y,w*0.055+r()*w*0.03,PINKS[Math.floor(r()*PINKS.length)],r()*72)}
 return o+'</svg>'}
function lantern(){return '<svg class="art" viewBox="0 0 60 130" aria-hidden="true"><defs><radialGradient id="lg" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#fff2c2"/><stop offset=".6" stop-color="#f2c571"/><stop offset="1" stop-color="#c98f4b"/></radialGradient></defs><line x1="30" y1="0" x2="30" y2="28" stroke="#c9a06a" stroke-width="1.5"/><circle cx="30" cy="30" r="4" fill="none" stroke="#b98a55" stroke-width="2"/><path d="M18 46L30 34L42 46Z" fill="#b98a55"/><path d="M14 48H46L42 62H18Z" fill="#c9a06a"/><path d="M16 62H44L50 96L44 108H16L10 96Z" fill="url(#lg)" stroke="#b98a55" stroke-width="2"/><path d="M30 62V108M20 62L16 108M40 62L44 108" stroke="#b98a55" stroke-width="1" opacity=".6"/><path d="M14 108H46L40 118H20Z" fill="#b98a55"/><circle cx="30" cy="124" r="3" fill="#b98a55"/></svg>'}
function moon(){return '<svg class="art" viewBox="0 0 50 50" aria-hidden="true"><path d="M33 4A21 21 0 1 0 46 36A17 17 0 1 1 33 4Z" fill="#f6e6c8" stroke="#e3c79b" stroke-width="1"/></svg>'}
function sparkle(c){return '<svg class="art" viewBox="0 0 20 20"><path d="M10 0L12 8L20 10L12 12L10 20L8 12L0 10L8 8Z" fill="'+(c||'#fff')+'"/></svg>'}
function arch(){return '<svg class="art" viewBox="0 0 300 420" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3ec"/><stop offset="1" stop-color="#f9e0d8"/></linearGradient></defs><path d="M14 420V176C14 120 70 98 96 66C116 42 126 26 150 8C174 26 184 42 204 66C230 98 286 120 286 176V420" fill="url(#ag)" stroke="#f1cdc6" stroke-width="7"/><path d="M30 420V178C30 128 80 108 106 76C124 54 136 40 150 26C164 40 176 54 194 76C220 108 270 128 270 178V420" fill="none" stroke="#f7e0d8" stroke-width="3"/></svg>'}
function bow(c1,c2){c1=c1||'#f0b4c1';c2=c2||'#d98ba0';return '<svg class="art" viewBox="0 0 80 60" aria-hidden="true"><path d="M40 30C28 6 4 6 5 28C6 50 28 48 40 30ZM40 30C52 6 76 6 75 28C74 50 52 48 40 30Z" fill="'+c1+'" stroke="'+c2+'" stroke-width="2"/><path d="M40 32L26 56L36 52L40 58ZM40 32L54 56L44 52L40 58Z" fill="'+c1+'" stroke="'+c2+'" stroke-width="1.6"/><path d="M14 22C22 18 28 22 34 28M66 22C58 18 52 22 46 28" fill="none" stroke="'+c2+'" stroke-width="1.2" opacity=".7"/><circle cx="40" cy="30" r="6.5" fill="'+c2+'"/></svg>'}
function vase(){return '<svg class="art" viewBox="0 0 220 200" aria-hidden="true"><defs><linearGradient id="vg" x1="0" x2="1"><stop offset="0" stop-color="#f8e8dc"/><stop offset=".5" stop-color="#fff6ee"/><stop offset="1" stop-color="#efd5c8"/></linearGradient></defs><path d="M62 20H158C168 60 190 90 178 150C174 176 150 190 110 190C70 190 46 176 42 150C30 90 52 60 62 20Z" fill="url(#vg)" stroke="#e8cbbd" stroke-width="2"/><g transform="translate(40 70)"><path d="M70 44C48 6 6 6 8 42C10 82 52 80 70 44ZM70 44C92 6 134 6 132 42C130 82 88 80 70 44Z" fill="#fbeee4" stroke="#e5c6b3" stroke-width="2"/><path d="M70 48L40 104L62 94L70 106ZM70 48L100 104L78 94L70 106Z" fill="#fbeee4" stroke="#e5c6b3" stroke-width="2"/><circle cx="70" cy="46" r="11" fill="#f3dccb" stroke="#e5c6b3" stroke-width="2"/></g></svg>'}
function books(){return '<svg class="art" viewBox="0 0 200 90" aria-hidden="true"><rect x="6" y="52" width="188" height="30" rx="5" fill="#d9b9ad"/><rect x="6" y="52" width="188" height="9" rx="4" fill="#f6e8e0"/><rect x="16" y="26" width="168" height="28" rx="5" fill="#e7c9bd"/><rect x="16" y="26" width="168" height="9" rx="4" fill="#faeee8"/><rect x="28" y="2" width="146" height="26" rx="5" fill="#d3a9a0"/><rect x="28" y="2" width="146" height="8" rx="4" fill="#f6e8e0"/></svg>'}
function mosque(op){return '<svg class="art" viewBox="0 0 260 120" aria-hidden="true" opacity="'+(op||.8)+'"><g fill="#d9a9b4"><path d="M90 120V74C90 52 108 40 130 20C152 40 170 52 170 74V120Z"/><path d="M60 120V80C60 68 70 62 78 62C86 62 96 68 96 80V120Z"/><path d="M164 120V80C164 68 174 62 182 62C190 62 200 68 200 80V120Z"/><rect x="20" y="40" width="9" height="80"/><path d="M18 40L24.500 24L31 40Z"/><rect x="231" y="40" width="9" height="80"/><path d="M229 40L235.500 24L242 40Z"/><rect x="127" y="4" width="2" height="20"/></g><g fill="#f7e6ea" opacity=".7"><path d="M118 90V80C118 72 124 68 130 68C136 68 142 72 142 80V90Z"/></g></svg>'}
function cup(){return '<svg class="art" viewBox="0 0 140 100" aria-hidden="true"><ellipse cx="72" cy="86" rx="58" ry="10" fill="#e9c8c4"/><path d="M26 34H114C114 62 98 82 70 82C42 82 26 62 26 34Z" fill="#fbe6e6" stroke="#e5b3bb" stroke-width="2.5"/><path d="M114 40C134 38 134 66 108 66" fill="none" stroke="#e5b3bb" stroke-width="4"/><ellipse cx="70" cy="34" rx="44" ry="8" fill="#7e5848"/><path d="M70 66C54 56 58 46 66 50C70 52 70 54 70 54C70 54 70 52 74 50C82 46 86 56 70 66Z" fill="#e58aa0" transform="translate(0 -2) scale(1)"/></svg>'}
function cat(){return '<svg class="art" viewBox="0 0 90 110" aria-hidden="true"><g fill="#4a2f45"><path d="M24 108C14 78 26 56 42 52C40 46 38 40 40 34L33 18L46 28C50 27 56 27 60 28L72 18L70 36C72 42 70 48 66 54C80 62 80 90 70 108Z"/><path d="M70 100C90 98 92 76 82 70C86 82 82 92 68 94Z"/></g></svg>'}
function divider(){return '<svg class="div" viewBox="0 0 220 16" aria-hidden="true"><path d="M0 8H92M128 8H220" stroke="#d9a9b4" stroke-width="1"/><path d="M110 1L118 8L110 15L102 8Z" fill="none" stroke="#c98a9a" stroke-width="1.3"/><circle cx="96" cy="8" r="2" fill="#c98a9a"/><circle cx="124" cy="8" r="2" fill="#c98a9a"/></svg>'}
function field(seed){var r=R(seed||9),o='<svg class="art" viewBox="0 0 400 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true">';
 for(var i=0;i<46;i++){var x=r()*400,h=40+r()*100,y=170-h,sw=(r()-.5)*14;o+='<path d="M'+x+' 172Q'+(x+sw/2)+' '+(172-h/2)+' '+(x+sw)+' '+y+'" fill="none" stroke="#98a37e" stroke-width="1.6" opacity=".8"/>';o+='<circle cx="'+(x+sw)+'" cy="'+y+'" r="'+(3+r()*3)+'" fill="'+['#f5b6c5','#f9d3dc','#f0a0b5','#f7c88b'][Math.floor(r()*4)]+'"/>';if(r()>.5)o+='<circle cx="'+(x+sw+3)+'" cy="'+(y+10)+'" r="2.4" fill="#f9d3dc"/>'}
 return o+'</svg>'}
function cloud(){return ''}
// small line icons (viewBox 24)
var P='fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"';
var IC={
 home:'<path d="M4 11L12 4L20 11V20H14V14H10V20H4Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
 mosque:'<path d="M12 3C9 6 6 7 6 11V20H18V11C18 7 15 6 12 3ZM2 20V12M22 20V12M2 9V12M22 9V12" '+P+'/>',
 book:'<path d="M3 6C6 4 9 4 12 6C15 4 18 4 21 6V19C18 17 15 17 12 19C9 17 6 17 3 19Z" '+P+'/><path d="M12 6V19" '+P+'/>',
 star:'<path d="M12 3L14.600 9L21 9.500L16 14L17.600 20.500L12 17L6.400 20.500L8 14L3 9.500L9.400 9Z" '+P+'/>',
 cal:'<rect x="4" y="5" width="16" height="15" rx="3" '+P+'/><path d="M4 10H20M9 3V7M15 3V7" '+P+'/><circle cx="12" cy="15" r="1.400" fill="currentColor"/>',
 cup:'<path d="M5 9H17V13C17 16 15 18 11 18C7 18 5 16 5 13ZM17 10C21 10 21 15 16.500 15M4 21H18" '+P+'/>',
 flower:'<circle cx="12" cy="12" r="3" '+P+'/><path d="M12 3C14 6 14 8 12 9C10 8 10 6 12 3ZM12 21C10 18 10 16 12 15C14 16 14 18 12 21ZM3 12C6 10 8 10 9 12C8 14 6 14 3 12ZM21 12C18 14 16 14 15 12C16 10 18 10 21 12Z" '+P+'/>',
 dots:'<circle cx="5" cy="12" r="1.600" fill="currentColor"/><circle cx="12" cy="12" r="1.600" fill="currentColor"/><circle cx="19" cy="12" r="1.600" fill="currentColor"/>',
 gear:'<circle cx="12" cy="12" r="3" '+P+'/><path d="M12 2V5M12 19V22M2 12H5M19 12H22M5 5L7 7M17 17L19 19M5 19L7 17M17 7L19 5" '+P+'/>',
 crown:'<path d="M4 18L3 8L8 12L12 5L16 12L21 8L20 18Z" '+P+'/>',
 clock:'<circle cx="12" cy="12" r="8.500" '+P+'/><path d="M12 7V12L15 14" '+P+'/>',
 check:'<path d="M5 12.500L10 17.500L19 7" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>',
 cap:'<path d="M2 9L12 4L22 9L12 14ZM6 11.500V16C9 19 15 19 18 16V11.500" '+P+'/>',
 plus:'<path d="M12 5V19M5 12H19" '+P+'/>',
 play:'<path d="M8 5L19 12L8 19Z" fill="currentColor"/>',
 prev:'<path d="M18 5L8 12L18 19Z M6 5V19" fill="currentColor" stroke="currentColor" stroke-width="1.800" stroke-linejoin="round"/>',
 next:'<path d="M6 5L16 12L6 19Z M18 5V19" fill="currentColor" stroke="currentColor" stroke-width="1.800" stroke-linejoin="round"/>',
 pause:'<path d="M8 5V19M16 5V19" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round"/>',
 heart:'<path d="M12 20C4 14 3 9 6 6.500C8.500 4.500 11 6 12 8C13 6 15.500 4.500 18 6.500C21 9 20 14 12 20Z" fill="currentColor"/>',
 dove:'<path d="M3 13C7 13 8 9 12 9C13 6 16 5 19 6C18 8 18 9 19 10C21 10 22 11 22 11C20 13 18 13 17 13C16 17 12 19 8 17Z" '+P+'/>',
 leaf:'<path d="M5 19C5 10 10 5 20 4C20 14 15 19 6 19M5 19L12 12" '+P+'/>',
 cam:'<path d="M4 8H8L10 5H14L16 8H20V19H4Z" '+P+'/><circle cx="12" cy="13" r="3.200" '+P+'/>',
 hour:'<path d="M7 3H17M7 21H17M8 3C8 9 12 10 12 12C12 14 8 15 8 21M16 3C16 9 12 10 12 12C12 14 16 15 16 21" '+P+'/>'
};
function ic(n,s){return '<svg class="ic" width="'+(s||22)+'" height="'+(s||22)+'" viewBox="0 0 24 24" aria-hidden="true">'+IC[n]+'</svg>'}
function im(n,c){return '<img class="art mx '+(c||'')+'" src="img/'+n+'.webp" alt="">'}
window.ART={im:im,branch:branch,hydrangea:hydrangea,lantern:lantern,moon:moon,sparkle:sparkle,arch:arch,bow:bow,vase:vase,books:books,mosque:mosque,cup:cup,cat:cat,divider:divider,field:field,ic:ic,bl:bl};
})();

(function(){
var G=function(id,a,b){return '<linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>'};
var S=function(d,body){return '<svg class="tsv" viewBox="0 0 96 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><defs>'+d+'</defs>'+body+'</svg>'};
var heart=function(x,y,s,f){return '<path transform="translate('+x+' '+y+') scale('+s+')" d="M0 7 C-10 0 -8 -9 -2 -7 C-.5 -6.5 0 -5 0 -5 C0 -5 .5 -6.5 2 -7 C8 -9 10 0 0 7Z" fill="'+f+'"/>'};
var T={
mosque:function(){return S(G('mA','#f6cdd2','#d99aa8')+G('mB','#fbe3e0','#eab7bd')+G('mC','#e9b4bd','#c4818f'),
 '<ellipse cx="48" cy="72" rx="36" ry="3.2" fill="#c98796" opacity=".25"/>'+
 '<rect x="12" y="64" width="72" height="7" rx="3.5" fill="url(#mC)"/>'+
 '<rect x="13" y="32" width="10" height="32" rx="3" fill="url(#mB)" stroke="#d3949f" stroke-width="1.2"/>'+
 '<rect x="73" y="32" width="10" height="32" rx="3" fill="url(#mB)" stroke="#d3949f" stroke-width="1.2"/>'+
 '<path d="M12 33 L18 17 L24 33Z" fill="url(#mA)" stroke="#d3949f" stroke-width="1.2" stroke-linejoin="round"/>'+
 '<path d="M72 33 L78 17 L84 33Z" fill="url(#mA)" stroke="#d3949f" stroke-width="1.2" stroke-linejoin="round"/>'+
 '<circle cx="18" cy="14.500" r="2" fill="#e0b27c"/><circle cx="78" cy="14.500" r="2" fill="#e0b27c"/>'+
 '<path d="M27 64 V47 C27 33 37 27 48 27 C59 27 69 33 69 47 V64Z" fill="url(#mB)" stroke="#d3949f" stroke-width="1.4" stroke-linejoin="round"/>'+
 '<path d="M32 60 V48 C32 38 39 33 46 32" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55"/>'+
 '<path d="M41 64 V54 a7 7 0 0 1 14 0 V64Z" fill="#f3b9c2" stroke="#d3949f" stroke-width="1.2"/>'+
 '<path d="M48 27 V18" stroke="#d3949f" stroke-width="1.6" stroke-linecap="round"/>'+
 '<path d="M52 6.500 a6.500 6.500 0 1 0 0 11 a5 5 0 1 1 0 -11z" fill="#e0b27c"/>'+
 '<circle cx="62" cy="14" r="1.400" fill="#e0b27c"/>')},
book:function(){return S(G('bA','#fff3ee','#f6d3d4')+G('bB','#dca0ac','#b97486'),
 '<ellipse cx="48" cy="74" rx="34" ry="3" fill="#c98796" opacity=".25"/>'+
 '<path d="M7 29 V62 C24 58 40 60 48 67 C56 60 72 58 89 62 V29" fill="url(#bB)" stroke="#b97486" stroke-width="1.2" stroke-linejoin="round"/>'+
 '<path d="M48 63 C40 56 26 53 11 57 V24 C26 20 40 22 48 29Z" fill="url(#bA)" stroke="#d3949f" stroke-width="1.4" stroke-linejoin="round"/>'+
 '<path d="M48 63 C56 56 70 53 85 57 V24 C70 20 56 22 48 29Z" fill="url(#bA)" stroke="#d3949f" stroke-width="1.4" stroke-linejoin="round"/>'+
 '<g stroke="#e3b3ba" stroke-width="1.800" stroke-linecap="round" fill="none"><path d="M18 32 C25 30 32 31 40 34"/><path d="M18 39 C25 37 32 38 40 41"/><path d="M18 46 C25 44 32 45 40 48"/><path d="M78 32 C71 30 64 31 56 34"/><path d="M78 39 C71 37 64 38 56 41"/><path d="M78 46 C71 44 64 45 56 48"/></g>'+
 '<path d="M48 29 V63" stroke="#d3949f" stroke-width="1.200"/>'+
 heart(48,15,1.350,'#c4687f')+'<circle cx="62" cy="11" r="1.400" fill="#e0b27c"/><circle cx="34" cy="10" r="1.100" fill="#e0b27c"/>')},
bow:function(){return S(G('wA','#f9d3d8','#dd96a6')+G('wB','#f3b9c4','#c97a8d'),
 '<ellipse cx="48" cy="74" rx="26" ry="2.800" fill="#c98796" opacity=".22"/>'+
 '<path d="M45 47 L30 71 L40 66 L46 73 L52 49Z" fill="url(#wB)" stroke="#c4818f" stroke-width="1.200" stroke-linejoin="round"/>'+
 '<path d="M51 47 L66 71 L56 66 L50 73 L44 49Z" fill="url(#wB)" stroke="#c4818f" stroke-width="1.200" stroke-linejoin="round"/>'+
 '<path d="M44 40 C34 20 10 14 8 31 C7 46 30 52 44 40Z" fill="url(#wA)" stroke="#c4818f" stroke-width="1.400" stroke-linejoin="round"/>'+
 '<path d="M52 40 C62 20 86 14 88 31 C89 46 66 52 52 40Z" fill="url(#wA)" stroke="#c4818f" stroke-width="1.400" stroke-linejoin="round"/>'+
 '<path d="M40 38 C32 28 20 24 15 30 M56 38 C64 28 76 24 81 30" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round" opacity=".5"/>'+
 '<path d="M42 41 C32 40 22 38 14 36 M54 41 C64 40 74 38 82 36" fill="none" stroke="#c4818f" stroke-width="1" opacity=".55" stroke-linecap="round"/>'+
 '<rect x="40" y="31" width="16" height="19" rx="7" fill="url(#wB)" stroke="#c4818f" stroke-width="1.400"/>'+
 '<path d="M44 36 C45 34 47 33.500 49 34" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".6"/>')},
cup:function(){return S(G('cA','#fff3ee','#f4cfd2')+G('cB','#f0c0c8','#cf8a9a'),
 '<path d="M38 24 C32 19 44 16 38 9 M50 25 C44 19 56 15 50 7 M62 24 C56 19 68 16 62 10" fill="none" stroke="#d9a3ae" stroke-width="2.200" stroke-linecap="round" opacity=".8"/>'+
 '<ellipse cx="48" cy="69" rx="33" ry="6" fill="url(#cB)" stroke="#c4818f" stroke-width="1.200"/>'+
 '<path d="M72 37 C88 36 88 56 70 56" fill="none" stroke="#c4818f" stroke-width="5" stroke-linecap="round"/>'+
 '<path d="M72 37 C88 36 88 56 70 56" fill="none" stroke="#f4cfd2" stroke-width="2" stroke-linecap="round"/>'+
 '<path d="M22 33 H74 V45 C74 59 63 66 48 66 C33 66 22 59 22 45Z" fill="url(#cA)" stroke="#c4818f" stroke-width="1.500" stroke-linejoin="round"/>'+
 '<ellipse cx="48" cy="33" rx="26" ry="5" fill="#e8b7bf" stroke="#c4818f" stroke-width="1.500"/>'+
 '<path d="M28 43 C28 52 33 58 40 61" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>'+
 heart(48,48,1.700,'#c4687f'))}
};
window.ART.ti=function(n){return '<img class="timg" src="img/i'+n+'2.webp" alt="">'};
})();
