document.head.insertAdjacentHTML('beforeend','<style>'+"\n[hidden]{display:none!important}\n.announcement{background:#0a0d11;color:#9fd8ff;border-bottom:1px solid #252c36}\n.hero.wrap{width:100%;display:flex;position:relative;isolation:isolate;min-height:82svh;align-items:flex-end;padding:0 max(20px,calc((100% - 1220px)/2)) 48px}\n.hero .heroimage{position:absolute;inset:0;height:100%;border:0;z-index:-1}\n.hero .heroimage:after{content:\"\";inset:0;background:linear-gradient(transparent 20%,#090909 96%)}\n.hero h1{font-size:clamp(46px,9vw,120px);text-shadow:0 4px 30px #000}.hero p{color:#e6f3fc}\n.products.products{grid-template-columns:1fr;gap:56px}\n.products>.product>div:first-child{touch-action:pan-y}\n.products.products>.product [class$=\"-stage\"]{height:auto;aspect-ratio:1}\n@media(min-width:801px){.products>.product{display:grid;grid-template-columns:1.25fr 1fr;align-items:center}.product h3{font-size:34px}.productbody{padding:40px}}\n@media(max-width:800px){.nav{height:auto;flex-wrap:wrap;padding:8px 0}.navlinks{display:flex;order:3;width:100%;overflow-x:auto;white-space:nowrap;gap:20px;padding:8px 0}}\n.extra{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.extra>*{display:inline-flex;align-items:center}\n#room{position:fixed;inset:0;z-index:50;background:#090909;overflow:auto;padding:16px}\n#wall{position:relative;overflow:hidden;min-height:55vh;background:#1b222b center/cover;margin:12px auto;max-width:900px;touch-action:none}\n#piece{position:absolute;left:50%;top:40%;width:40%;transform:translate(-50%,-50%);box-shadow:0 14px 40px #000a;cursor:grab}\n.maker{display:grid;gap:10px;margin-top:18px}.maker input,.maker select{padding:12px;background:#090909;color:#fff;border:1px solid #34475a}\n#sign{min-height:110px;display:grid;place-items:center;text-align:center;font-size:36px;background:#050608;overflow-wrap:anywhere;padding:10px}\n\nbody{background:radial-gradient(ellipse at 50% -20%,#12202c 0,#090909 48%)}\nheader,footer,.sectionhead,.product,.threecard,.customband{border-color:#252c36}\n.product,.threecard,.customband{background:#12161c}.product:hover{border-color:#4b6a84}\n.eyebrow,.tag,.price,.footbrand,.hero h1 span,[class$=\"-controls\"] span{color:#9fd8ff}\n.btn{background:#9fd8ff;border-color:#9fd8ff;color:#06121c}\n.bag,.outlinebtn,.field select,.field input,.checkoutgrid input,.checkoutgrid select,.checkoutgrid textarea{border-color:#34475a;color:#e6f3fc}\n.bag:hover,.outlinebtn:hover,.btn.alt:hover{border-color:#9fd8ff;color:#9fd8ff}\n[class$=\"-controls\"] button{background:#12161c;border-color:#34475a;color:#e6f3fc}\n[class$=\"-controls\"] button:hover{background:#9fd8ff;color:#06121c}\n.deposit-policy{background:#0f1a24;border-color:#4b6a84;color:#c9eaff}.deposit-policy span,.proofname{color:#e6f3fc}\n"+'</style>');
document.querySelector('.hero h1').innerHTML='MADE FOR<br><span>YOUR PASSION.</span>';
document.querySelectorAll('footer span').forEach(s=>s.textContent=s.textContent.replace('2026','2027'));
(function(){
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)];
const get=k=>{try{return JSON.parse(localStorage.getItem(k))||[]}catch(e){return[]}},set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const base=render;
render=function(){base();set('crBag',bag);if(!bag.length)return;let t=0,q=0;bag.forEach(i=>{const m=i.match(/([\d,]+) EGP$/);m?t+=+m[1].replace(/,/g,''):q++});
$('#cartitems').insertAdjacentHTML('beforeend','<p><b>Priced items: '+t.toLocaleString('en')+' EGP</b><br>50% deposit on these: '+(t/2).toLocaleString('en')+' EGP, before delivery'+(q?'<br>+ '+q+' item(s) awaiting a quote':'')+'</p>')};
bag.push(...get('crBag'));
let fav=get('crFav');const arts=all('.products>article'),title=$('#shop h2');
$('.navlinks').insertAdjacentHTML('beforeend','<a href="#garage">MY GARAGE</a>');
arts.forEach((a,i)=>{const box=document.createElement('div');box.className='extra';
box.innerHTML='<a class="outlinebtn" href="#p-'+i+'">VIEW PIECE</a><button class="outlinebtn" data-f></button>'+(i==1||i==3?'<button class="outlinebtn" data-w>SEE IT ON YOUR WALL</button>':'');
a.querySelector('.productbody').append(box);
const f=box.querySelector('[data-f]'),label=()=>f.textContent=fav.includes(i)?'♥ SAVED':'♡ SAVE';label();
f.onclick=()=>{fav=fav.includes(i)?fav.filter(x=>x!=i):[...fav,i];set('crFav',fav);label();if(location.hash=='#garage')route()};
const w=box.querySelector('[data-w]');if(w)w.onclick=()=>room([...a.querySelectorAll('img')].find(m=>m.style.display!='none').src);
const g=a.firstElementChild;let x=0;g.addEventListener('touchstart',e=>x=e.touches[0].clientX,{passive:true});
g.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>40)g.querySelectorAll('button')[d<0?1:0].click()})});
function route(){const h=location.hash,m=h.match(/^#p-([0-5])$/),g=h=='#garage';
all('main>section').forEach(s=>s.hidden=!!(m||g)&&s.id!='shop');
arts.forEach((a,i)=>a.hidden=m?i!=m[1]:g?!fav.includes(i):false);
title.textContent=g?(fav.length?'My Garage':'My Garage is empty: tap SAVE on a piece'):m?arts[m[1]].querySelector('h3').textContent:'Signature pieces';
if(m||g)scrollTo(0,0);else if(h.length>1){const t=document.getElementById(h.slice(1));t&&t.scrollIntoView()}}
addEventListener('hashchange',route);
function room(src){const r=document.createElement('div');r.id='room';
r.innerHTML='<button class="outlinebtn">CLOSE</button><p>Upload a photo of your wall, then drag the piece. Preview only, not to scale. Your photo stays on your device.</p><input type="file" accept="image/*"> <label>Size <input type="range" min="15" max="90" value="40"></label><div id="wall"><img id="piece" alt="Selected piece"></div>';
document.body.append(r);const p=r.querySelector('#piece'),w=r.querySelector('#wall'),[f,z]=r.querySelectorAll('input');p.src=src;
r.querySelector('button').onclick=()=>r.remove();z.oninput=()=>p.style.width=z.value+'%';
f.onchange=()=>{if(f.files[0])w.style.backgroundImage='url('+URL.createObjectURL(f.files[0])+')'};
let d=false;p.onpointerdown=e=>{e.preventDefault();d=true;p.setPointerCapture(e.pointerId)};p.onpointerup=p.onpointercancel=()=>d=false;
p.onpointermove=e=>{if(!d)return;const b=w.getBoundingClientRect();p.style.left=(e.clientX-b.left)/b.width*100+'%';p.style.top=(e.clientY-b.top)/b.height*100+'%'}}
$('.customband>div').insertAdjacentHTML('beforeend','<div class="maker"><div id="sign"></div><input id="mt" maxlength="24" placeholder="Your sign text" aria-label="Sign text"><select id="mc" aria-label="Colour"><option value="#9fd8ff">Ice blue</option><option value="#ffffff">White</option><option value="#ff4d5a">Red</option><option value="#ffb54d">Warm amber</option></select><input id="ms" placeholder="Size, e.g. 80 cm" aria-label="Size"><input id="mk" placeholder="Car model or notes" aria-label="Notes"><button class="btn" id="mgo">SEND THIS DESIGN ON WHATSAPP</button></div>');
const paint=()=>{const s=$('#sign'),c=$('#mc').value;s.textContent=$('#mt').value||'Your words';s.style.color=c;s.style.textShadow='0 0 8px '+c+',0 0 24px '+c};
$('#mt').oninput=$('#mc').onchange=paint;paint();
$('#mgo').onclick=()=>sendWhatsApp('Hello CRAFTSS_EG! Custom neon request:\nText: '+($('#mt').value||'-')+'\nColour: '+$('#mc').selectedOptions[0].text+'\nSize: '+($('#ms').value||'-')+'\nNotes: '+($('#mk').value||'-'));
$('.customband>a').remove();
document.addEventListener('DOMContentLoaded',()=>{render();route()});
})();

/* mobile polish */
document.head.insertAdjacentHTML('beforeend','<style>'+
'.logo img{filter:invert(1);mix-blend-mode:screen;background:#fff;padding:0;object-fit:contain}'+
'@media(max-width:800px){'+
'.announcement,.hero .eyebrow{display:none}'+
'.nav{padding:4px 0 0;gap:0}.bag{min-height:36px;padding:6px 12px}'+
'.navlinks{justify-content:space-between;gap:10px;font-size:10px;letter-spacing:.06em;padding:8px 0 10px}'+
'.hero.wrap{min-height:80svh;padding-bottom:28px}'+
'.hero .heroimage:after{background:linear-gradient(transparent 30%,rgba(9,9,9,.82) 60%,#090909 92%)}'+
'.hero h1{margin:0 0 12px}.hero p{font-size:14px;line-height:1.6;margin:0}'+
'.actions{flex-direction:column;margin-top:18px;gap:10px}'+
'}</style>');
document.querySelector('.hero p').textContent='Illuminated car art, wooden silhouettes and custom pieces, made in Egypt.';
