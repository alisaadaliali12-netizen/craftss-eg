document.head.insertAdjacentHTML('beforeend','<style>'+"\n[hidden]{display:none!important}\n.announcement{background:#0a0d11;color:#9fd8ff;border-bottom:1px solid #252c36}\n.hero.wrap{width:100%;display:flex;position:relative;isolation:isolate;min-height:82svh;align-items:flex-end;padding:0 max(20px,calc((100% - 1220px)/2)) 48px}\n.hero .heroimage{position:absolute;inset:0;height:100%;border:0;z-index:-1}\n.hero .heroimage:after{content:\"\";inset:0;background:linear-gradient(transparent 20%,#090909 96%)}\n.hero h1{font-size:clamp(46px,9vw,120px);text-shadow:0 4px 30px #000}.hero p{color:#e6f3fc}\n.products.products{grid-template-columns:1fr;gap:56px}\n.products>.product>div:first-child{touch-action:pan-y}\n.products.products>.product [class$=\"-stage\"]{height:auto;aspect-ratio:1}\n@media(min-width:801px){.products>.product{display:grid;grid-template-columns:1.25fr 1fr;align-items:center}.product h3{font-size:34px}.productbody{padding:40px}}\n@media(max-width:800px){.nav{height:auto;flex-wrap:wrap;padding:8px 0}.navlinks{display:flex;order:3;width:100%;overflow-x:auto;white-space:nowrap;gap:20px;padding:8px 0}}\n.extra{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.extra>*{display:inline-flex;align-items:center}\n#room{position:fixed;inset:0;z-index:50;background:#090909;overflow:auto;padding:16px}\n#wall{position:relative;overflow:hidden;min-height:55vh;background:#1b222b center/cover;margin:12px auto;max-width:900px;touch-action:none}\n#piece{position:absolute;left:50%;top:40%;width:40%;transform:translate(-50%,-50%);box-shadow:0 14px 40px #000a;cursor:grab}\n.maker{display:grid;gap:10px;margin-top:18px}.maker input,.maker select{padding:12px;background:#090909;color:#fff;border:1px solid #34475a}\n#sign{min-height:110px;display:grid;place-items:center;text-align:center;font-size:36px;background:#050608;overflow-wrap:anywhere;padding:10px}\n\nbody{background:radial-gradient(ellipse at 50% -20%,#12202c 0,#090909 48%)}\nheader,footer,.sectionhead,.product,.threecard,.customband{border-color:#252c36}\n.product,.threecard,.customband{background:#12161c}.product:hover{border-color:#4b6a84}\n.eyebrow,.tag,.price,.footbrand,.hero h1 span,[class$=\"-controls\"] span{color:#9fd8ff}\n.btn{background:#9fd8ff;border-color:#9fd8ff;color:#06121c}\n.bag,.outlinebtn,.field select,.field input,.checkoutgrid input,.checkoutgrid select,.checkoutgrid textarea{border-color:#34475a;color:#e6f3fc}\n.bag:hover,.outlinebtn:hover,.btn.alt:hover{border-color:#9fd8ff;color:#9fd8ff}\n[class$=\"-controls\"] button{background:#12161c;border-color:#34475a;color:#e6f3fc}\n[class$=\"-controls\"] button:hover{background:#9fd8ff;color:#06121c}\n.deposit-policy{background:#0f1a24;border-color:#4b6a84;color:#c9eaff}.deposit-policy span,.proofname{color:#e6f3fc}\n"+'</style>');
document.querySelector('.hero h1').innerHTML='MADE FOR<br><span>YOUR PASSION.</span>';
document.querySelectorAll('footer span').forEach(s=>s.textContent=s.textContent.replace('2026','2027'));
(function(){
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)];
const get=k=>{try{return JSON.parse(localStorage.getItem(k))||[]}catch(e){return[]}},set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const base=render;
const savedBag=get('crBag');
bag.push(...(Array.isArray(savedBag) ? savedBag.filter(v => v && typeof v === 'object' ? (v.name || v.productId) : String(v ?? '').trim()) : []));
render=function(){
  base();
  set('crBag',bag);
  const box=$('#cartitems');
  if(!box||!bag.length)return;
  // The main checkout summary is rendered by index.html.
};
window.removeItem=function(index){
  const n=Number(index);
  if(!Number.isInteger(n)||n<0||n>=bag.length)return;
  bag.splice(n,1);
  render();
};
let fav=get('crFav');const arts=all('.products>article'),title=$('#shop h2');
const productsGrid=$('.products');
const wishlist=document.createElement('section');
wishlist.id='saved-wishlist';
wishlist.className='wrap section';
wishlist.hidden=true;
wishlist.innerHTML='<div class="sectionhead"><div><div class="eyebrow">YOUR PERSONAL COLLECTION</div><h2>Saved Wishlist</h2><div class="muted">Your favourite CRAFTSS_EG pieces, all in one place. Come back whenever you are ready.</div></div><a class="outlinebtn" href="#shop">CONTINUE EXPLORING</a></div><div class="products" id="saved-wishlist-grid"></div><p class="muted" id="saved-wishlist-empty" hidden>You have not saved anything yet. Tap SAVE on a piece to add it here.</p>';
$('#shop').after(wishlist);
const wishlistGrid=$('#saved-wishlist-grid');
const wishlistLink=document.createElement('a');
wishlistLink.href='#saved-to-wishlist';
wishlistLink.id='saved-wishlist-link';
wishlistLink.innerHTML='SAVED TO WISHLIST <span id="saved-wishlist-count"></span>';
const navBar=document.querySelector('.nav');
if(navBar)navBar.insertBefore(wishlistLink,document.querySelector('.bag'));
wishlistLink.addEventListener('click',event=>{event.preventDefault();if(location.hash!=='#saved-to-wishlist')history.pushState(null,'','#saved-to-wishlist');route()});
document.querySelectorAll('.navlinks a').forEach(link=>link.addEventListener('click',event=>{
 const target=link.getAttribute('href');
 if(!target||!target.startsWith('#'))return;
 event.preventDefault();
 if(location.hash!==target)history.pushState(null,'',target);
 route();
 if(target==='#shop'||target==='#collections'||target==='#custom'){
  const section=document.querySelector(target);
  if(section)section.scrollIntoView({behavior:'smooth',block:'start'});
 }
}));

const wishlistStyle=document.createElement('style');
wishlistStyle.textContent='#saved-wishlist .sectionhead{align-items:flex-end;margin-bottom:30px}#saved-wishlist .sectionhead h2{margin:8px 0;font-size:clamp(30px,4vw,48px)}#saved-wishlist .products{padding-top:0}#saved-wishlist-empty{padding:34px 0;text-align:center;border:1px dashed #34475a;color:#a9bac8}#saved-wishlist-link{display:inline-flex!important;align-items:center;color:#ccecff!important;white-space:nowrap;font-size:10px;letter-spacing:.13em;text-decoration:none;padding:10px 12px;border:1px solid #34475a;background:#0c141d;min-height:42px;position:relative;z-index:10}#saved-wishlist-link:hover{border-color:#9fd8ff;color:#9fd8ff!important}#saved-wishlist-count{color:#9fd8ff;font-size:10px;margin-left:4px}@media(max-width:800px){#saved-wishlist .sectionhead{align-items:flex-start;gap:16px;flex-direction:column}#saved-wishlist-link{font-size:9px;padding:8px}}';
document.head.appendChild(wishlistStyle);
function updateWishlistLink(){const count=$('#saved-wishlist-count');if(count)count.textContent=fav.length?'('+fav.length+')':''}
function syncSaveButtons(){arts.forEach((a,i)=>{const f=a.querySelector('[data-f]');if(f){f.textContent=fav.includes(i)?'♥ SAVED':'♡ SAVE';f.setAttribute('aria-pressed',fav.includes(i)?'true':'false')}});updateWishlistLink()}
arts.forEach((a,i)=>{const box=document.createElement('div');box.className='extra';
box.innerHTML='<button class="outlinebtn" type="button" data-f></button>'+(i==1||i==3?'<button class="outlinebtn" type="button" data-w>SEE IT ON YOUR WALL</button>':'');
a.querySelector('.productbody').append(box);
const f=box.querySelector('[data-f]');
f.onclick=(event)=>{if(event){event.preventDefault();event.stopPropagation()}const alreadySaved=fav.includes(i);fav=alreadySaved?fav.filter(x=>x!==i):[...fav,i];set('crFav',fav);syncSaveButtons();if(location.hash==='#saved-to-wishlist'||location.hash==='#wishlist'||location.hash==='#garage')route()};
const w=box.querySelector('[data-w]');if(w)w.onclick=()=>{const img=[...a.querySelectorAll('img')].find(m=>m.style.display!=='none');if(img)room(img.src)};
const g=a.firstElementChild;let x=0;g.addEventListener('touchstart',e=>x=e.touches[0].clientX,{passive:true});
g.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>40)g.querySelectorAll('button')[d<0?1:0].click()})});
function route(){
 const h=location.hash,m=h.match(/^#p-([0-5])$/),g=h==='#saved-to-wishlist'||h==='#wishlist'||h==='#garage';
 // Always restore the storefront when leaving the wishlist route.
 wishlist.hidden=!g;
 all('main>section').forEach(section=>{if(section!==wishlist)section.hidden=!!m&&section.id!=='shop'});
 if(g){
  arts.forEach((item,i)=>{item.hidden=!fav.includes(i);wishlistGrid.appendChild(item)});
  $('#saved-wishlist-empty').hidden=fav.length!==0;
  wishlistGrid.hidden=fav.length===0;
 }else{
  arts.forEach((item,i)=>{item.hidden=m?i!==Number(m[1]):false;productsGrid.appendChild(item)});
  wishlistGrid.hidden=false;
 }
 if(m){title.textContent=arts[Number(m[1])].querySelector('h3').textContent;scrollTo(0,0)}
 else if(g){scrollTo(0,0)}
 else if(h.length>1){const target=document.getElementById(h.slice(1));if(target)target.scrollIntoView({block:'start'})}
 syncSaveButtons();
}
syncSaveButtons();
addEventListener('hashchange',route);
route();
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

/* showroom, intro, view in room */
(function(){
document.head.insertAdjacentHTML('beforeend',`<style>
#ign{position:fixed;inset:0;z-index:99;background:#000;display:flex;flex-direction:column;gap:26px;align-items:center;justify-content:center;text-align:center;padding:24px}
#ign img{width:180px;filter:invert(1);mix-blend-mode:screen;background:#fff}#ign h2{letter-spacing:.14em;color:#e6f3fc;text-shadow:0 0 24px #9fd8ff}
#ign.on{animation:lights 1s forwards}@keyframes lights{15%{background:#16324a}25%{background:#000}45%{background:#2b5f86}55%{background:#050608}100%{opacity:0}}
#showroom{overflow:hidden;text-align:center}#s3{height:440px;perspective:1100px;touch-action:pan-y;display:grid;place-items:center;background:radial-gradient(ellipse at 50% 85%,#1d4566,transparent 60%);user-select:none;-webkit-user-select:none}
#ring{position:relative;width:210px;height:250px;transform-style:preserve-3d}
.car3d{position:absolute;inset:0;border:1px solid #9fd8ff;box-shadow:0 0 28px #9fd8ff66;backface-visibility:hidden;-webkit-backface-visibility:hidden;cursor:pointer;-webkit-box-reflect:below 8px linear-gradient(transparent 65%,#0005)}
.car3d img{width:100%;height:100%;object-fit:cover;pointer-events:none}
#vr{position:fixed;inset:0;z-index:60;background:#050608;overflow:auto;padding:14px;text-align:center}#vr canvas{width:min(100%,480px);touch-action:none;margin:10px auto;display:block}#vr button,#vr label{margin:4px}
</style>`);
const arts=[...document.querySelectorAll('.products>article')];
document.querySelectorAll('[data-w]').forEach(b=>b.remove());
let seen;try{seen=sessionStorage.getItem('ign')}catch(e){}
 if(!seen&&!location.hash){const s=document.createElement('div');s.id='ign';s.innerHTML='<img src="assets/logo.png" alt="CRAFTSS_EG"><h2>MADE FOR<br>YOUR PASSION</h2><button class="btn">ENTER THE WORLD OF CRAFTSS</button>';document.body.append(s);
 s.querySelector('button').onclick=()=>{try{sessionStorage.setItem('ign',1)}catch(e){}s.className='on';setTimeout(()=>s.remove(),1000)}}
document.querySelector('#shop').insertAdjacentHTML('beforebegin','<section class="section" id="showroom"><h2>Digital showroom</h2><div id="s3"><div id="ring"></div></div><p class="muted">Swipe to spin. Tap a piece to open it.</p></section>');
const ring=document.getElementById('ring'),s3=document.getElementById('s3'),step=360/arts.length;
arts.forEach((a,i)=>{const d=document.createElement('div');d.className='car3d';d.dataset.i=i;d.style.transform=`rotateY(${i*step}deg) translateZ(230px)`;const m=document.createElement('img');m.src=a.querySelector('img').src;m.alt=a.querySelector('h3').textContent;d.append(m);ring.append(d)});
let ang=0,x0=null,a0=0,moved=0,hit,idle=0;const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
s3.onpointerdown=e=>{x0=e.clientX;a0=ang;moved=0;hit=e.target.closest('.car3d')};
addEventListener('pointermove',e=>{if(x0===null)return;const d=e.clientX-x0;moved=Math.max(moved,Math.abs(d));ang=a0+d*.45});
addEventListener('pointerup',()=>{if(x0===null)return;x0=null;idle=Date.now();if(moved<8&&hit)location.hash='p-'+hit.dataset.i});
addEventListener('pointercancel',()=>{x0=null;idle=Date.now()});
let showroomVisible=false,spinFrame=0;
 const paint=()=>{if(!showroomVisible)return;if(!still&&x0===null&&Date.now()-idle>2500)ang+=.18;ring.style.transform=`translateZ(-230px) rotateY(${ang}deg)`;spinFrame=requestAnimationFrame(paint)};
 if('IntersectionObserver' in window){
  const spinObserver=new IntersectionObserver(entries=>{showroomVisible=entries.some(entry=>entry.isIntersecting);if(showroomVisible&&!spinFrame)spinFrame=requestAnimationFrame(paint);else if(!showroomVisible&&spinFrame){cancelAnimationFrame(spinFrame);spinFrame=0}},{threshold:.05});
  spinObserver.observe(s3);
 }else{showroomVisible=true;spinFrame=requestAnimationFrame(paint)}
/* cut-outs: assets/cut-1.png to cut-6.png */
arts.forEach((a,i)=>{const p=new Image();p.onload=()=>{const b=document.createElement('button');b.className='btn';b.textContent='VIEW IN YOUR ROOM';b.onclick=()=>room(p);a.querySelector('.extra').prepend(b)};p.src='assets/cut-'+(i+1)+'.png'});
function room(p){const v=document.createElement('div');v.id='vr';v.innerHTML='<button class="outlinebtn">CLOSE</button><label class="btn">PHOTO OF YOUR WALL<input type="file" accept="image/*" hidden></label><canvas width="1080" height="1350"></canvas><label>Size <input type="range" min="15" max="100" value="55"></label><label>Tilt <input type="range" min="-20" max="20" value="0"></label><br><button class="outlinebtn">LIGHTS OFF</button><button class="btn">SAVE PREVIEW</button>';document.body.append(v);
const c=v.querySelector('canvas'),g=c.getContext('2d'),[file,size,tilt]=v.querySelectorAll('input'),[close,night,keep]=v.querySelectorAll('button');let x=540,y=560,bg,dark=false,last;
const draw=()=>{g.fillStyle='#39414c';g.fillRect(0,0,1080,1350);if(bg){const k=Math.max(1080/bg.width,1350/bg.height);g.drawImage(bg,(1080-bg.width*k)/2,(1350-bg.height*k)/2,bg.width*k,bg.height*k)}
if(dark){g.fillStyle='rgba(0,3,12,.74)';g.fillRect(0,0,1080,1350)}
const w=10.8*size.value,h=w*p.height/p.width;g.save();g.translate(x,y);g.rotate(tilt.value*Math.PI/180);g.shadowColor=dark?'#9fd8ff':'rgba(0,0,0,.55)';g.shadowBlur=dark?80:35;g.shadowOffsetY=dark?0:22;g.drawImage(p,-w/2,-h/2,w,h);g.restore()};
file.onchange=()=>{if(!file.files[0])return;const m=new Image();m.onload=()=>{bg=m;draw()};m.src=URL.createObjectURL(file.files[0])};
size.oninput=tilt.oninput=draw;close.onclick=()=>v.remove();night.onclick=()=>{dark=!dark;night.textContent=dark?'LIGHTS ON':'LIGHTS OFF';draw()};
c.onpointerdown=e=>{last=e;c.setPointerCapture(e.pointerId)};c.onpointerup=c.onpointercancel=()=>last=null;
c.onpointermove=e=>{if(!last)return;const k=1080/c.clientWidth;x+=(e.clientX-last.clientX)*k;y+=(e.clientY-last.clientY)*k;last=e;draw()};
keep.onclick=()=>c.toBlob(b=>{const f=new File([b],'craftss-room.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]}).catch(()=>{});else{const l=document.createElement('a');l.href=URL.createObjectURL(b);l.download=f.name;l.click()}});draw()}
})();

/* the tour + neon my car */
(function(){
document.head.insertAdjacentHTML('beforeend',`<style>
.products.products{gap:12vh}
.products>.product,.products>.product:hover{transform:none;border:0;box-shadow:none;min-height:86vh;align-content:center;background:radial-gradient(ellipse at 50% 0,#17324a 0,transparent 60%)}
.product img{transition:filter 1.6s}.product .productbody{transition:opacity 1.2s .4s,transform 1.2s .4s}
.product.dim img{filter:brightness(.06)}.product.dim .productbody{opacity:0;transform:translateY(30px)}
@media(max-width:800px){.products.products>.product{margin:0 -14px}.product h3{font-size:28px}}
#neon{text-align:center}#neon canvas{width:min(100%,800px);margin:16px auto;display:none;border:1px solid #34475a}#neon .btn,#neon .outlinebtn{margin:5px}#neon select{padding:11px;background:#090909;color:#fff;border:1px solid #34475a}
</style>`);
const arts=[...document.querySelectorAll('.products>article')];
if('IntersectionObserver' in window){const io=new IntersectionObserver(list=>list.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('dim');io.unobserve(e.target)}}),{threshold:.3});arts.forEach(a=>{a.classList.add('dim');io.observe(a)})}
const show=document.getElementById('showroom');if(show)document.getElementById('shop').after(show);
document.getElementById('custom').insertAdjacentHTML('beforebegin',`<section class="wrap section" id="neon"><h2>Your car, in neon</h2><p class="muted">Upload a photo of your car and watch it turn into light. A side view against a plain background works best.</p>
<label class="btn">UPLOAD YOUR CAR<input type="file" accept="image/*" hidden></label><canvas></canvas><div hidden><select aria-label="Colour"><option value="159,216,255">Ice blue</option><option value="255,70,90">Red</option><option value="255,181,77">Amber</option><option value="255,255,255">White</option></select> <label>Detail <input type="range" min="80" max="97" value="90"></label><br><button class="outlinebtn">SAVE IMAGE</button><button class="btn">ORDER THIS ON WHATSAPP</button></div></section>`);
document.querySelector('.hero .actions').insertAdjacentHTML('beforeend','<a class="btn alt" href="#neon">SEE YOUR CAR IN NEON</a>');
const s=document.getElementById('neon'),[file,detail]=s.querySelectorAll('input'),c=s.querySelector('canvas'),g=c.getContext('2d'),color=s.querySelector('select'),[save,order]=s.querySelectorAll('button');
let mag,W,H;
function read(img){W=Math.min(800,img.width);H=Math.round(img.height*W/img.width);c.width=W;c.height=H;g.drawImage(img,0,0,W,H);
const d=g.getImageData(0,0,W,H).data;let l=new Float32Array(W*H);for(let i=0;i<W*H;i++)l[i]=d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11;
for(let n=0;n<2;n++){const b=l.slice();for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;b[i]=(l[i]*4+(l[i-1]+l[i+1]+l[i-W]+l[i+W])*2+l[i-W-1]+l[i-W+1]+l[i+W-1]+l[i+W+1])/16}l=b}
mag=new Float32Array(W*H);for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x,
gx=l[i-W+1]+2*l[i+1]+l[i+W+1]-l[i-W-1]-2*l[i-1]-l[i+W-1],gy=l[i+W-1]+2*l[i+W]+l[i+W+1]-l[i-W-1]-2*l[i-W]-l[i-W+1],
fade=Math.max(0,1-Math.pow(Math.hypot((x/W-.5)*2,(y/H-.5)*2),4));mag[i]=Math.hypot(gx,gy)*fade}
c.style.display='block';s.querySelector('div').hidden=false;draw()}
function draw(){if(!mag)return;const sorted=mag.slice().sort(),t=Math.max(20,sorted[Math.floor(sorted.length*detail.value/100)]);
const o=document.createElement('canvas');o.width=W;o.height=H;const q=o.getContext('2d'),px=q.createImageData(W,H),rgb=color.value.split(',');
for(let i=0;i<W*H;i++)if(mag[i]>t){px.data.set([rgb[0],rgb[1],rgb[2],Math.min(255,mag[i]/t*190)],i*4)}q.putImageData(px,0,0);
g.fillStyle='#050608';g.fillRect(0,0,W,H);g.shadowColor='rgb('+color.value+')';g.shadowBlur=18;g.drawImage(o,0,0);g.shadowBlur=6;g.drawImage(o,0,0);g.shadowBlur=0}
file.onchange=()=>{if(!file.files[0])return;const m=new Image();m.onload=()=>read(m);m.onerror=()=>alert('This photo could not be opened. Try a JPG or PNG.');m.src=URL.createObjectURL(file.files[0])};
detail.onchange=color.onchange=draw;
save.onclick=()=>{const a=document.createElement('a');a.href=c.toDataURL('image/png');a.download='my-neon-car.png';a.click()};
order.onclick=()=>sendWhatsApp('Hello CRAFTSS_EG! I want my car as a neon piece. Colour: '+color.selectedOptions[0].text+'. I will attach the preview image here. Please share sizes and a price.');
})();

/* neon my car v2: find the car first, then draw only the car */
(function(){
const s=document.getElementById('neon');if(!s)return;
const file=s.querySelector('input[type=file]'),detail=s.querySelector('input[type=range]'),c=s.querySelector('canvas'),g=c.getContext('2d'),color=s.querySelector('select'),panel=s.querySelector('div');
const note=document.createElement('p');note.className='muted';note.setAttribute('role','status');c.before(note);
const LIB='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';let model,car,edges,W,H;
async function load(){const v=await import(LIB+'/vision_bundle.mjs');return v.ImageSegmenter.createFromOptions(await v.FilesetResolver.forVisionTasks(LIB+'/wasm'),{baseOptions:{modelAssetPath:'https://storage.googleapis.com/mediapipe-models/image_segmenter/deeplab_v3/float32/latest/deeplab_v3.tflite'},runningMode:'IMAGE',outputCategoryMask:true,outputConfidenceMasks:false})}
const canvas=(w,h)=>{const e=document.createElement('canvas');e.width=w;e.height=h;return e};
async function read(img){W=Math.min(800,img.width);H=Math.round(img.height*W/img.width);
const src=canvas(W,H),q=src.getContext('2d');q.drawImage(img,0,0,W,H);
model=model||load().catch(e=>{model=null;throw e});const r=(await model).segment(src),m=r.categoryMask,data=m.getAsUint8Array();
const mk=canvas(m.width,m.height),mg=mk.getContext('2d'),px=mg.createImageData(m.width,m.height);
for(let i=0;i<data.length;i++)if(data[i]==7||data[i]==6)px.data[i*4+3]=255;mg.putImageData(px,0,0);r.close();
const big=canvas(W,H),bg=big.getContext('2d');bg.drawImage(mk,0,0,W,H);const a=bg.getImageData(0,0,W,H).data;
car=new Uint8Array(W*H);let n=0;for(let i=0;i<W*H;i++)if(a[i*4+3]>127){car[i]=1;n++}
if(n<W*H*.03){car=null;return false}
const d=q.getImageData(0,0,W,H).data,l=new Float32Array(W*H);for(let i=0;i<W*H;i++)l[i]=d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11;
edges=new Float32Array(W*H);for(let y=8;y<H-8;y++)for(let x=8;x<W-8;x++){const i=y*W+x;if(!(car[i]&&car[i-7]&&car[i+7]&&car[i-7*W]&&car[i+7*W]))continue;
const at=(dx,dy)=>l[i+dx*2+dy*2*W];edges[i]=Math.hypot(at(1,-1)+2*at(1,0)+at(1,1)-at(-1,-1)-2*at(-1,0)-at(-1,1),at(-1,1)+2*at(0,1)+at(1,1)-at(-1,-1)-2*at(0,-1)-at(1,-1))}
return true}
function draw(){if(!car)return;const inside=edges.filter(v=>v>0).sort(),t=inside[Math.floor(inside.length*detail.value/100)]||1e9,rgb=color.value.split(',').map(Number);
const o=canvas(W,H),q=o.getContext('2d'),px=q.createImageData(W,H);
for(let y=4;y<H-4;y++)for(let x=4;x<W-4;x++){const i=y*W+x,rim=car[i]&&!(car[i-4]&&car[i+4]&&car[i-4*W]&&car[i+4*W]);if(rim||edges[i]>t)px.data.set([rgb[0],rgb[1],rgb[2],rim?255:190],i*4)}
q.putImageData(px,0,0);g.fillStyle='#050608';g.fillRect(0,0,W,H);g.shadowColor='rgb('+color.value+')';for(const b of[28,14,5]){g.shadowBlur=b;g.drawImage(o,0,0)}g.shadowBlur=0}
file.onchange=()=>{const f=file.files[0];if(!f)return;note.textContent='Finding your car… the first time takes a little longer.';const img=new Image();
img.onload=async()=>{try{c.width=Math.min(800,img.width);c.height=Math.round(img.height*c.width/img.width);if(await read(img)){c.style.display='block';panel.hidden=false;draw();note.textContent=''}else{c.style.display='none';panel.hidden=true;note.textContent='No car found. Try a clear side photo of the whole car.'}}catch(e){console.error(e);note.textContent='The car finder could not load. Check your connection and try again.'}file.value=''};
img.onerror=()=>note.textContent='This photo could not be opened. Try a JPG or PNG.';img.src=URL.createObjectURL(f)};
detail.onchange=color.onchange=draw;
})();


(function(){
 if(document.getElementById('craftss-premium-layer'))return;
 const css=document.createElement('style');css.id='craftss-premium-layer';css.textContent="\n:root{--ice:#91d8ff;--ice2:#43baff}\nbody{background:radial-gradient(ellipse at 50% -15%,#10283a 0%,#080d14 38%,#05070b 78%);color:#edf7ff}\nbody:before{content:\"\";position:fixed;inset:0;pointer-events:none;z-index:-1;opacity:.1;background-image:linear-gradient(rgba(145,216,255,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(145,216,255,.08) 1px,transparent 1px);background-size:72px 72px}\n.announcement{background:#07121d;color:#a8e2ff;border-bottom:1px solid #23445b;font-size:9px;letter-spacing:.22em}\nheader{background:rgba(4,8,14,.88);border-bottom:1px solid rgba(145,216,255,.18);box-shadow:0 12px 40px #0008}\n.logo img{background:transparent!important;filter:none!important;mix-blend-mode:screen;padding:0;object-fit:contain}\n.navlinks{gap:clamp(12px,2.2vw,30px);font-size:10px;letter-spacing:.16em}\n.navlinks a{position:relative;transition:color .25s}.navlinks a:hover{color:var(--ice)}\n.bag,.outlinebtn{border:1px solid #42627a;background:rgba(8,18,29,.65);color:#e8f6ff;transition:all .25s}\n.bag:hover,.outlinebtn:hover{border-color:var(--ice);color:var(--ice);box-shadow:0 0 22px #43baff22}\n.btn{background:linear-gradient(110deg,#b8eaff,#69c9ff 55%,#9ce1ff);border:1px solid #9cddff;color:#06111a;box-shadow:0 0 24px #54bfff35;transition:transform .25s,box-shadow .25s}\n.btn:hover{transform:translateY(-3px);box-shadow:0 8px 35px #4abaff55}\n.hero.wrap{width:100%;max-width:none;min-height:min(850px,88svh);padding:0 max(22px,calc((100% - 1220px)/2)) 64px;display:flex;align-items:flex-end;position:relative;isolation:isolate;overflow:hidden}\n.hero>div:first-child{width:min(710px,68%);padding:90px 0 0}\n.hero .eyebrow{color:#a4e1ff;letter-spacing:.34em;font-size:10px}\n.hero h1{font-size:clamp(52px,8.5vw,112px);line-height:.91;letter-spacing:-.075em;font-weight:800;text-transform:uppercase;margin:18px 0 22px;text-shadow:0 8px 50px #000}\n.hero h1 span{color:var(--ice);text-shadow:0 0 32px #49bfff55}\n.hero p{color:#e2edf5;max-width:560px;font-size:15px;line-height:1.8;text-shadow:0 2px 18px #000}\n.heroimage{position:absolute!important;inset:0;z-index:-2;height:100%!important;border:0!important;box-shadow:none!important}\n.heroimage img{width:100%;height:100%;object-fit:cover;object-position:center 48%;opacity:.82;filter:saturate(.85) contrast(1.08);animation:heroDrift 22s ease-in-out infinite alternate}\n.heroimage:before{content:\"\";position:absolute;inset:0;z-index:1;background:linear-gradient(90deg,#05090f 0%,rgba(5,9,15,.82) 28%,rgba(5,9,15,.15) 72%),linear-gradient(0deg,#070b11 0%,transparent 40%,rgba(4,9,15,.3) 100%)}\n.heroimage:after{content:\"\";position:absolute;inset:0;z-index:2;background:linear-gradient(110deg,transparent 40%,rgba(103,199,255,.12) 52%,transparent 64%);animation:lightSweep 9s ease-in-out infinite}\n@keyframes heroDrift{from{transform:scale(1)}to{transform:scale(1.075)}}\n@keyframes lightSweep{0%,100%{opacity:.15;transform:translateX(-8%)}50%{opacity:.8;transform:translateX(8%)}}\n.premium-strip{width:min(1220px,calc(100% - 44px));margin:-1px auto 0;display:grid;grid-template-columns:repeat(4,1fr);border:1px solid #263f52;background:linear-gradient(100deg,rgba(11,22,34,.96),rgba(6,12,20,.92));box-shadow:0 20px 60px #0008;position:relative;z-index:3}\n.premium-strip a{padding:18px 16px;display:flex;align-items:center;gap:12px;border-right:1px solid #263f52;min-height:78px;transition:background .25s}\n.premium-strip a:last-child{border:0}.premium-strip a:hover{background:#12304a}\n.premium-strip b{font-size:11px;letter-spacing:.1em;display:block}.premium-strip small{font-size:10px;color:#98aebe;display:block;margin-top:4px}\n.premium-icon{width:32px;height:32px;border:1px solid #4c8cb4;border-radius:50%;display:grid;place-items:center;color:var(--ice);font-size:15px;flex:none;box-shadow:0 0 18px #5bc4ff25}\n.section{padding:76px 0}.sectionhead{border-bottom:1px solid #243b4d;padding-bottom:19px}\n.eyebrow,.tag,.collection span,.price,.footbrand{color:var(--ice)!important}\n.section h2{font-size:clamp(30px,4.5vw,48px);font-weight:750;letter-spacing:-.055em}.muted{color:#9cafbd}\n.products.products{gap:28px}\n.products>.product,.products>.product:hover{background:linear-gradient(145deg,rgba(14,26,38,.98),rgba(5,10,16,.98));border:1px solid #263f52;box-shadow:0 22px 60px #0006;min-height:0;overflow:hidden;transition:border-color .35s,box-shadow .35s}\n.products>.product:hover{border-color:#5faad5;box-shadow:0 28px 70px #0009,0 0 28px #43baff16}\n.products>.product .productbody{padding:clamp(20px,3vw,42px)}\n.product .tag{font-size:9px;letter-spacing:.22em}.product h3{font-size:clamp(24px,3vw,36px);line-height:1.05;letter-spacing:-.05em;color:#f1f8ff}\n.product p{color:#a9bac7;font-size:13px;line-height:1.8}.product .price{font-size:22px;color:#b8eaff!important}\n.field label{color:#a7bdcc}\n.field select,.field input,.checkoutgrid input,.checkoutgrid select,.checkoutgrid textarea{background:#07111b;border:1px solid #29475c;color:#e8f6ff;border-radius:2px}\n.field select:focus,.field input:focus{outline:1px solid var(--ice);box-shadow:0 0 0 3px #4abaff1b}\n.mpower-controls,.illuminated-controls,.wood-controls,.tableau-controls,.miniature-controls,.custom-neon-controls{background:#07111b;border-color:#213e52}\n.mpower-controls span,.illuminated-controls span,.wood-controls span,.tableau-controls span,.miniature-controls span,.custom-neon-controls span{color:var(--ice)!important}\n.mpower-arrow,.illuminated-arrow,.wood-controls button,.tableau-controls button,.miniature-controls button,.custom-neon-controls button{background:#0d1b28;border-color:#42627a;color:#dff4ff}\n.collectiongrid{gap:12px}.collection{border:1px solid #29465b;background:linear-gradient(145deg,#13283a,#080f17);min-height:170px;position:relative;overflow:hidden;transition:transform .35s,border-color .35s,box-shadow .35s}\n.collection:after{content:\"\";position:absolute;inset:auto -30% -65% -30%;height:100%;background:radial-gradient(ellipse,#3fa9e933,transparent 65%);pointer-events:none}\n.collection:hover{transform:translateY(-5px);border-color:#6dbde9;box-shadow:0 18px 45px #0008}\n.collection b{font-size:17px;position:relative;z-index:1}\n.threecard{border:1px solid #29465b;background:linear-gradient(145deg,#132132,#080e15);overflow:hidden;transition:transform .3s,border-color .3s}\n.threecard:hover{transform:translateY(-5px);border-color:#65b5e4}\n.threecard img{filter:saturate(.88) contrast(1.08);transition:transform .7s}.threecard:hover img{transform:scale(1.04)}\n.customband{border:1px solid #315571;background:linear-gradient(110deg,#102338,#08111b 65%,#0a1722);box-shadow:0 18px 60px #0007;position:relative;overflow:hidden}\nfooter{border-color:#263e51;color:#8fa6b6}\n.deposit-policy{background:#0d2030;border-color:#4e8bb0;color:#c8edff}\n.drawer{backdrop-filter:blur(10px)}.cartbox{background:linear-gradient(160deg,#101e2a,#070c12);border-color:#31506a}\n.extra{gap:7px}.extra .outlinebtn{font-size:9px;letter-spacing:.04em}\n.premium-reveal{opacity:0;transform:translateY(22px);transition:opacity .8s ease,transform .8s ease}\n.premium-reveal.is-visible{opacity:1;transform:none}\n@media(max-width:800px){.hero.wrap{min-height:78svh;padding:0 22px 34px}.hero>div:first-child{width:100%;padding-top:60px}\n.heroimage img{object-position:60% center}.heroimage:before{background:linear-gradient(0deg,#070b11 0%,rgba(5,9,15,.82) 24%,rgba(5,9,15,.18) 85%)}\n.premium-strip{grid-template-columns:repeat(2,1fr);width:calc(100% - 28px)}.premium-strip a{padding:13px 10px;min-height:66px}\n.premium-strip a:nth-child(2){border-right:0}.premium-strip a:nth-child(-n+2){border-bottom:1px solid #263f52}\n.premium-strip b{font-size:10px}.products.products{gap:36px}.section{padding:50px 0}.navlinks{overflow-x:auto;justify-content:flex-start}}\n@media(max-width:560px){.hero.wrap{min-height:76svh;padding:0 16px 28px}.hero h1{font-size:clamp(43px,12vw,66px)}\n.hero p{font-size:13px}.premium-strip{width:calc(100% - 28px)}.premium-strip small{font-size:9px}.premium-icon{width:28px;height:28px}\n.collectiongrid{grid-template-columns:1fr 1fr}.collection{min-height:130px;padding:15px}\n.product .tag{font-size:8px}.product h3{font-size:27px}.product .productbody{padding:20px}}\n@media(prefers-reduced-motion:reduce){.heroimage img,.heroimage:after{animation:none!important}.premium-reveal{opacity:1;transform:none}}\n";document.head.appendChild(css);
 const hero=document.querySelector('.hero'),shop=document.getElementById('shop');
 if(hero&&shop&&!document.querySelector('.premium-strip')){
  const strip=document.createElement('div');strip.className='premium-strip premium-reveal';
  strip.innerHTML='<a href="#shop"><span class="premium-icon">✧</span><span><b>CRAFTED TO ORDER</b><small>Made around your passion</small></span></a><a href="#showroom"><span class="premium-icon">↻</span><span><b>INTERACTIVE SHOWROOM</b><small>Explore every angle</small></span></a><a href="#collections"><span class="premium-icon">◇</span><span><b>3D ATELIER</b><small>Ideas brought to life</small></span></a><a href="#custom"><span class="premium-icon">⌁</span><span><b>MADE FOR YOU</b><small>Custom projects welcome</small></span></a>';
  hero.after(strip);
 }
 const nav=document.querySelector('.navlinks');
 if(nav){const add=(label,href)=>{if(![...nav.querySelectorAll('a')].some(a=>a.getAttribute('href')===href)){const a=document.createElement('a');a.href=href;a.textContent=label;nav.append(a)}};add('3D ATELIER','#collections');add('MY GARAGE','#garage')}
 document.querySelectorAll('.sectionhead,.product,.threecard,.customband,.premium-strip').forEach(el=>el.classList.add('premium-reveal'));
 if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.premium-reveal').forEach(el=>io.observe(el))}
 else document.querySelectorAll('.premium-reveal').forEach(el=>el.classList.add('is-visible'));
})();


/* Signature collection navigator — generated from the six existing product cards */
(function(){
 if(document.getElementById('signature-discover'))return;
 const hero=document.querySelector('.hero'),products=[...document.querySelectorAll('.products>article')];
 if(!hero||!products.length)return;
 const section=document.createElement('section');
 section.id='signature-discover';section.className='wrap section premium-reveal';
 section.innerHTML='<div class="sectionhead"><div><div class="eyebrow">THE CRAFTSS SIGNATURE</div><h2>Find your piece.</h2><div class="muted">Six ways to bring your automotive passion into your space.</div></div><a class="outlinebtn" href="#shop">EXPLORE ALL PIECES →</a></div><div class="signature-grid"></div>';
 const grid=section.querySelector('.signature-grid');
 const cardCss=document.createElement('style');
 cardCss.textContent='.signature-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.signature-tile{display:block;position:relative;min-height:190px;overflow:hidden;border:1px solid #29465b;background:#0b1420;isolation:isolate}.signature-tile img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.68;z-index:-2;transition:transform .65s,opacity .4s}.signature-tile:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(0deg,rgba(3,8,14,.96),rgba(3,8,14,.05) 80%)}.signature-tile:hover{border-color:#91d8ff}.signature-tile:hover img{transform:scale(1.07);opacity:.92}.signature-tile span{position:absolute;left:17px;right:17px;bottom:15px}.signature-tile small{display:block;color:#91d8ff;font-size:8px;letter-spacing:.2em;margin-bottom:7px}.signature-tile b{font-size:16px;letter-spacing:-.02em}@media(max-width:700px){.signature-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.signature-tile{min-height:145px}.signature-tile span{left:12px;bottom:12px}.signature-tile b{font-size:13px}}';
 document.head.appendChild(cardCss);
 products.slice(0,6).forEach((product,i)=>{
  const img=product.querySelector('img'),name=product.querySelector('h3')?.textContent?.trim()||'Explore piece',tag=product.querySelector('.tag')?.textContent?.trim()||'CRAFTSS COLLECTION';
  const a=document.createElement('a');a.className='signature-tile';a.href='#p-'+i;
  if(img){const image=document.createElement('img');image.src=img.getAttribute('src');image.alt=name;a.append(image)}
  const label=document.createElement('span');label.innerHTML='<small>'+tag.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</small><b>'+name.replace(/&/g,'&amp;').replace(/</g,'&lt;')+' ↗</b>';a.append(label);grid.append(a);
 });
 hero.after(section);
})();


/* Phase 01 refinement: reveal injected collection section and add clear brand journey */
(function(){
 const section=document.getElementById('signature-discover');
 if(section){section.classList.add('is-visible');section.style.opacity='1';section.style.transform='none'}
 const hero=document.querySelector('.hero');
 if(hero&&!document.getElementById('craftss-journey')){
  const journey=document.createElement('section');
  journey.id='craftss-journey';journey.className='wrap section premium-reveal is-visible';
  journey.innerHTML='<div class="sectionhead"><div><div class="eyebrow">THE CRAFTSS PROCESS</div><h2>From passion to piece.</h2><div class="muted">A simple journey. A personal result.</div></div></div><div class="journey-grid"><article><span>01</span><h3>Choose your piece</h3><p>Explore the signature collections and find the design that speaks to you.</p></article><article><span>02</span><h3>Make it yours</h3><p>Select available options or tell us about the custom details you have in mind.</p></article><article><span>03</span><h3>Made with care</h3><p>Confirm your order and deposit, then follow up with our team as your piece is prepared.</p></article></div>';
  const shop=document.getElementById('shop');if(shop)shop.before(journey);
  const style=document.createElement('style');style.textContent='.journey-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.journey-grid article{padding:24px;border:1px solid #29465b;background:linear-gradient(145deg,#112338,#080f17);min-height:170px}.journey-grid article>span{color:#91d8ff;font-size:11px;letter-spacing:.2em}.journey-grid h3{margin:20px 0 8px;font-size:18px;color:#f1f8ff}.journey-grid p{margin:0;color:#a9bac7;font-size:12px;line-height:1.7}@media(max-width:650px){.journey-grid{grid-template-columns:1fr}.journey-grid article{min-height:0;padding:18px}.journey-grid h3{margin:10px 0 6px}}';document.head.appendChild(style);
 }
 const nav=document.querySelector('.navlinks');
 if(nav){nav.querySelectorAll('a').forEach(a=>{if(a.textContent.trim()==='COLLECTIONS')a.textContent='3D ATELIER';});}
})();


/* Phase 02: product detail experience, using the existing product data and checkout controls */
(function(){
 const cards=[...document.querySelectorAll('.products > .product')];
 if(!cards.length||document.getElementById('craftss-product-detail'))return;
 const css=document.createElement('style');
 css.textContent=`
 #craftss-product-detail{position:fixed;inset:0;z-index:10050;display:none;align-items:center;justify-content:center;padding:22px;background:rgba(2,7,12,.88);backdrop-filter:blur(14px)}
 #craftss-product-detail.open{display:flex}
 #craftss-product-detail .detail-shell{width:min(980px,100%);max-height:min(90vh,850px);overflow:auto;display:grid;grid-template-columns:1.08fr .92fr;background:linear-gradient(145deg,#101e2a,#070c12);border:1px solid #315571;box-shadow:0 30px 100px #000b;position:relative}
 #craftss-product-detail .detail-visual{min-height:440px;background:#050b12;position:relative;display:flex;align-items:center;justify-content:center;overflow:hidden}
 #craftss-product-detail .detail-visual img{width:100%;height:100%;max-height:620px;object-fit:contain;position:absolute;inset:0}
 #craftss-product-detail .detail-info{padding:clamp(24px,4vw,48px);display:flex;flex-direction:column;justify-content:center}
 #craftss-product-detail .detail-kicker{color:#91d8ff;font-size:10px;letter-spacing:.2em;text-transform:uppercase}
 #craftss-product-detail h2{font-size:clamp(30px,4vw,48px);line-height:1.04;margin:18px 0}
 #craftss-product-detail .detail-copy{color:#afc0cd;line-height:1.8;font-size:14px}
 #craftss-product-detail .detail-options{margin:24px 0;padding:17px;border:1px solid #29465b;background:#0a1520}
 #craftss-product-detail .detail-options strong{display:block;color:#eaf6ff;font-size:11px;letter-spacing:.12em;margin-bottom:8px}
 #craftss-product-detail .detail-options span{font-size:12px;color:#9fb5c5;line-height:1.8}
 #craftss-product-detail .detail-actions{display:flex;gap:10px;flex-wrap:wrap}
 #craftss-product-detail .detail-close{position:absolute;z-index:3;right:13px;top:13px;width:40px;height:40px;border:1px solid #42617a;background:#08131d;color:#eaf6ff;font-size:20px;cursor:pointer}
 #craftss-product-detail .detail-arrow{position:absolute;z-index:2;top:50%;transform:translateY(-50%);border:1px solid #8abddd;background:#071522dd;color:#eaf6ff;width:40px;height:44px;cursor:pointer}
 #craftss-product-detail .detail-prev{left:12px}#craftss-product-detail .detail-next{right:12px}
 #craftss-product-detail .detail-count{position:absolute;bottom:12px;left:50%;transform:translateX(-50%);background:#06101bcc;color:#dff4ff;padding:6px 11px;font-size:10px;letter-spacing:.12em}
 .product-detail-trigger{margin:0 0 12px;width:100%;background:transparent;border:1px solid #42617a;color:#bfe8ff;padding:11px 14px;font:inherit;font-size:10px;letter-spacing:.15em;cursor:pointer;transition:.25s}
 .product-detail-trigger:hover{border-color:#91d8ff;background:#91d8ff12;color:#fff}
 @media(max-width:700px){#craftss-product-detail{padding:10px}#craftss-product-detail .detail-shell{grid-template-columns:1fr;max-height:94vh}#craftss-product-detail .detail-visual{min-height:270px;height:34vh}#craftss-product-detail .detail-info{padding:23px}#craftss-product-detail h2{font-size:32px;margin:10px 0}#craftss-product-detail .detail-copy{font-size:12px}#craftss-product-detail .detail-options{margin:14px 0;padding:12px}}
 @media(prefers-reduced-motion:no-preference){#craftss-product-detail .detail-shell{animation:craftssDetailIn .28s ease-out}@keyframes craftssDetailIn{from{opacity:0;transform:translateY(12px) scale(.985)}to{opacity:1;transform:none}}}
 `;
 document.head.appendChild(css);
 const modal=document.createElement('div');modal.id='craftss-product-detail';modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('aria-label','Product details');
 modal.innerHTML='<div class="detail-shell"><button class="detail-close" type="button" aria-label="Close details">×</button><div class="detail-visual"><img alt=""><button class="detail-arrow detail-prev" type="button" aria-label="Previous image">‹</button><button class="detail-arrow detail-next" type="button" aria-label="Next image">›</button><span class="detail-count"></span></div><div class="detail-info"><div class="detail-kicker"></div><h2></h2><p class="detail-copy"></p><div class="detail-options"><strong>MAKE IT YOURS</strong><span></span></div><div class="detail-actions"><button type="button" class="btn detail-customize">CUSTOMISE THIS PIECE</button></div></div></div>';
 document.body.append(modal);
 const q=s=>modal.querySelector(s);let active=null,images=[],index=0,lastFocus=null;
 function paint(){if(!images.length)return;q('.detail-visual img').src=images[index].src;q('.detail-visual img').alt=images[index].alt||q('h2').textContent;q('.detail-count').textContent=(index+1)+' / '+images.length;q('.detail-prev').hidden=images.length<2;q('.detail-next').hidden=images.length<2}
 function close(){modal.classList.remove('open');document.body.style.overflow='';if(lastFocus)lastFocus.focus()}
 function open(card,trigger){
  active=card;lastFocus=trigger;const body=card.querySelector('.productbody');
  images=[...card.querySelectorAll('img')].filter(img=>img.getAttribute('src')&&!img.closest('[hidden]')).map(img=>({src:img.getAttribute('src'),alt:img.alt||''}));
  if(!images.length){const img=card.querySelector('img');if(img)images=[{src:img.getAttribute('src'),alt:img.alt||''}]}
  index=0;q('.detail-kicker').textContent=body.querySelector('.tag')?.textContent||'CRAFTSS_EG COLLECTION';
  q('h2').textContent=body.querySelector('h3')?.textContent||'CRAFTSS Piece';
  q('.detail-copy').textContent=body.querySelector('p')?.textContent.trim()||'A CRAFTSS_EG piece made around your passion.';
  const controls=[...body.querySelectorAll('.field')].map(field=>{const label=field.querySelector('label')?.textContent.trim();const value=field.querySelector('select,input')?.value||field.querySelector('.price')?.textContent.trim();return label&&value?label+': '+value:null}).filter(Boolean);
  const price=body.querySelector('.price')?.textContent.trim();if(price&&!controls.some(x=>x.includes(price)))controls.push('Price: '+price);
  q('.detail-options span').textContent=controls.length?controls.join('  ·  '):'Custom details and pricing can be discussed with our team.';
  paint();modal.classList.add('open');document.body.style.overflow='hidden';q('.detail-close').focus();
 }
 cards.forEach(card=>{
  const body=card.querySelector('.productbody'),actions=body?.querySelector('.productactions');if(!body||!actions)return;
  const b=document.createElement('button');b.type='button';b.className='product-detail-trigger';b.textContent='EXPLORE PRODUCT DETAILS  ↗';
  b.addEventListener('click',()=>open(card,b));body.insertBefore(b,actions);
 });
 q('.detail-close').addEventListener('click',close);
 modal.addEventListener('click',e=>{if(e.target===modal)close()});
 q('.detail-prev').addEventListener('click',()=>{index=(index-1+images.length)%images.length;paint()});
 q('.detail-next').addEventListener('click',()=>{index=(index+1)%images.length;paint()});
 q('.detail-customize').addEventListener('click',()=>{const target=active;close();target?.scrollIntoView({behavior:'smooth',block:'center'});const control=target?.querySelector('.productbody select,.productbody input');if(control)setTimeout(()=>control.focus({preventScroll:true}),350)});
 document.addEventListener('keydown',e=>{if(!modal.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft'&&images.length>1){index=(index-1+images.length)%images.length;paint()}if(e.key==='ArrowRight'&&images.length>1){index=(index+1)%images.length;paint()}});
})();


/* Phase 03-06: guided customisation, saved builds, service guide and assisted order follow-up */
(function(){
 if(document.getElementById('craftss-experience-suite'))return;
 const style=document.createElement('style');
 style.textContent=`
 #craftss-experience-suite{margin:36px auto 70px}
 .cx-panel{border:1px solid #29465b;background:linear-gradient(145deg,#101f2d,#080e16);padding:clamp(20px,3vw,34px);margin:18px 0}
 .cx-head{display:flex;justify-content:space-between;align-items:end;gap:20px;flex-wrap:wrap;margin-bottom:20px}
 .cx-kicker{color:#91d8ff;letter-spacing:.2em;font-size:9px;text-transform:uppercase}
 .cx-head h2{margin:8px 0;font-size:clamp(25px,3vw,38px)}
 .cx-muted{color:#9db0bf;font-size:12px;line-height:1.7}
 .cx-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
 .cx-step{padding:17px;border:1px solid #2b465b;background:#0a1420}
 .cx-step b{display:block;color:#e8f6ff;font-size:13px;margin-bottom:7px}
 .cx-step span{color:#91a8b9;font-size:11px;line-height:1.65}
 .cx-summary{display:grid;grid-template-columns:1fr auto;gap:14px;align-items:center;margin-top:18px;padding:16px;border:1px solid #3b6784;background:#0b1b29}
 .cx-summary strong{display:block;color:#eaf7ff;font-size:12px;margin-bottom:5px}
 .cx-summary p{margin:0;color:#9db4c5;font-size:11px;line-height:1.6}
 .cx-actions{display:flex;gap:9px;flex-wrap:wrap}
 .cx-btn{border:1px solid #5b91b2;background:#102a3d;color:#dff4ff;padding:11px 14px;font-size:10px;letter-spacing:.12em;cursor:pointer}
 .cx-btn:hover{background:#193e56;border-color:#91d8ff}
 .cx-saved{display:inline-block;color:#91d8ff;font-size:10px;margin-top:9px}
 .cx-faq{border-top:1px solid #29465b}
 .cx-faq details{border-bottom:1px solid #29465b;padding:15px 2px}
 .cx-faq summary{cursor:pointer;color:#e5f3ff;font-size:13px;list-style:none}
 .cx-faq summary:after{content:'+';float:right;color:#91d8ff}
 .cx-faq details[open] summary:after{content:'−'}
 .cx-faq p{color:#9fb3c2;font-size:12px;line-height:1.8;max-width:760px}
 .cx-input{width:100%;max-width:360px;padding:12px;background:#08131e;color:#eaf6ff;border:1px solid #36546b;margin-top:10px}
 .cx-pill{display:inline-block;border:1px solid #315571;color:#a9dfff;padding:5px 9px;font-size:9px;letter-spacing:.1em}
 .cx-trust{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:20px 0}
 .cx-trust div{padding:15px;border:1px solid #243e52;background:#09131e}
 .cx-trust b{display:block;color:#eaf6ff;font-size:11px;margin-bottom:5px}
 .cx-trust span{font-size:10px;color:#8fa6b6;line-height:1.5}
 .cx-float{position:fixed;right:18px;bottom:18px;z-index:9000;border:1px solid #91d8ff;background:#0a1b29;color:#e7f7ff;padding:12px 15px;box-shadow:0 8px 28px #0008;font-size:10px;letter-spacing:.1em;text-decoration:none}
 @media(max-width:680px){.cx-grid{grid-template-columns:1fr}.cx-trust{grid-template-columns:repeat(2,1fr)}.cx-summary{grid-template-columns:1fr}.cx-float{right:10px;bottom:10px}}
 `;
 document.head.appendChild(style);
 const section=document.createElement('section');section.id='craftss-experience-suite';section.className='wrap section';
 section.innerHTML=`
 <div class="cx-panel" id="cx-build">
  <div class="cx-head"><div><div class="cx-kicker">YOUR PERSONAL BUILD</div><h2>Make it yours.</h2><div class="cx-muted">Choose a product and configure it using the options already available in the collection. Your selections stay on this device until you choose to send them.</div></div><span class="cx-pill">LIVE CONFIGURATION</span></div>
  <div class="cx-grid">
   <div class="cx-step"><b>01 · Choose a piece</b><span>Select one of the six signature products below and open its details.</span></div>
   <div class="cx-step"><b>02 · Set your details</b><span>Choose materials, design style, car model, size or stand colour where available.</span></div>
   <div class="cx-step"><b>03 · Save or request</b><span>Save a build on this device or send the selected details to CRAFTSS_EG.</span></div>
  </div>
  <div class="cx-summary"><div><strong id="cx-title">Your build is waiting</strong><p id="cx-description">Choose a product below to start configuring your piece.</p><span class="cx-saved" id="cx-status" aria-live="polite"></span></div><div class="cx-actions"><button class="cx-btn" id="cx-save" type="button">SAVE BUILD</button><button class="cx-btn" id="cx-send" type="button">SEND BUILD REQUEST</button></div></div>
 </div>
 <div class="cx-trust"><div><b>Made to order</b><span>Pieces prepared around your selected design.</span></div><div><b>50% deposit</b><span>Orders are confirmed after the required deposit.</span></div><div><b>Across Egypt</b><span>Delivery available to all Egyptian governorates.</span></div><div><b>Personal support</b><span>Discuss custom details directly with our team.</span></div></div>
 <div class="cx-panel" id="cx-help"><div class="cx-head"><div><div class="cx-kicker">BEFORE YOU ORDER</div><h2>Good to know.</h2><div class="cx-muted">Clear answers to help you order with confidence.</div></div></div><div class="cx-faq">
 <details><summary>How do I confirm my order?</summary><p>Orders require a 50% deposit to be confirmed. After transferring through InstaPay, send the transfer screenshot to the CRAFTSS_EG team for confirmation.</p></details>
 <details><summary>Do you deliver outside Cairo?</summary><p>Yes. Delivery is available to all Egyptian governorates. Delivery timing and cost can be confirmed with the team for your location.</p></details>
 <details><summary>Can I request a different car model, size or design?</summary><p>Yes. Custom requests are welcome. Final pricing depends on the requested size, materials, car model and design details.</p></details>
 <details><summary>How can I follow my order?</summary><p>Order progress is currently coordinated directly with the CRAFTSS_EG team through WhatsApp. A live order-status portal requires a connected order database and customer verification, so this page does not display invented tracking statuses.</p></details>
 <details><summary>Can I change my design after ordering?</summary><p>Contact the team as soon as possible. Changes depend on the production stage and will be confirmed before any adjustment is made.</p></details>
 </div></div>
 <div class="cx-panel" id="cx-follow"><div class="cx-head"><div><div class="cx-kicker">ORDER SUPPORT</div><h2>Need an update?</h2><div class="cx-muted">Send your order reference to the team to request a status update. This is a WhatsApp-assisted enquiry, not an automated tracking lookup.</div></div></div><label class="cx-muted" for="cx-reference">Your order reference</label><br><input class="cx-input" id="cx-reference" maxlength="60" placeholder="Enter your order number"><div style="margin-top:12px"><button class="cx-btn" id="cx-track" type="button">REQUEST ORDER UPDATE</button></div></div>
 `;
 const custom=document.getElementById('custom');if(custom)custom.before(section);else document.querySelector('main')?.append(section);
 const cards=[...document.querySelectorAll('.products > .product')];
 const read=card=>{
  const body=card?.querySelector('.productbody');if(!body)return null;
  const title=body.querySelector('h3')?.textContent.trim()||'CRAFTSS piece';
  const opts=[...body.querySelectorAll('.field')].map(f=>{const l=f.querySelector('label')?.textContent.trim();const el=f.querySelector('select,input');return l&&el&&el.value?l+': '+el.value:null}).filter(Boolean);
  const notes=[...body.querySelectorAll('input[type=text]')].map(i=>i.value.trim()).filter(Boolean);
  const price=body.querySelector('.price')?.textContent.trim()||'Custom quote';
  return {title,details:[...opts,...notes].join(' | ')||'Standard product options',price};
 };
 let current=null;
 function sync(){const d=read(current);if(!d)return;section.querySelector('#cx-title').textContent=d.title;section.querySelector('#cx-description').textContent=d.details+' · '+d.price;section.querySelector('#cx-status').textContent='Configuration ready on this device.'}
 cards.forEach(card=>{
  card.addEventListener('change',()=>{current=card;sync()});
  card.addEventListener('input',()=>{current=card;sync()});
  const title=card.querySelector('h3')?.textContent||'';
  const b=document.createElement('button');b.type='button';b.className='cx-btn';b.style.margin='0 0 8px';b.textContent='BUILD THIS PIECE ↗';
  b.addEventListener('click',()=>{current=card;sync();section.scrollIntoView({behavior:'smooth',block:'center'});const input=card.querySelector('.productbody select,.productbody input');if(input)setTimeout(()=>input.focus({preventScroll:true}),350)});
  const body=card.querySelector('.productbody');if(body)body.insertBefore(b,body.querySelector('.product-detail-trigger')||body.firstChild);
 });
 const storageKey='craftss_saved_builds_v1';
 const getSaved=()=>{try{return JSON.parse(localStorage.getItem(storageKey)||'[]')}catch(e){return []}};
 section.querySelector('#cx-save').addEventListener('click',()=>{
  if(!current){section.querySelector('#cx-status').textContent='Choose a product first.';return}
  const d=read(current),saved=getSaved();saved.unshift({...d,savedAt:new Date().toISOString()});localStorage.setItem(storageKey,JSON.stringify(saved.slice(0,20)));
  section.querySelector('#cx-status').textContent='Saved on this device. '+saved.length+' build(s) stored locally.';
 });
 section.querySelector('#cx-send').addEventListener('click',()=>{
  if(!current){section.querySelector('#cx-status').textContent='Choose a product first.';return}
  const d=read(current),msg='Hello CRAFTSS_EG! I would like to discuss this build.\nProduct: '+d.title+'\nOptions: '+d.details+'\nPrice shown: '+d.price+'\nPlease confirm availability and final quote.';
  if(typeof sendWhatsApp==='function')sendWhatsApp(msg);else section.querySelector('#cx-status').textContent='WhatsApp ordering is unavailable right now. Please use the product order button.';
 });
 section.querySelector('#cx-track').addEventListener('click',()=>{
  const ref=section.querySelector('#cx-reference').value.trim();if(!ref){section.querySelector('#cx-reference').focus();return}
  if(typeof sendWhatsApp==='function')sendWhatsApp('Hello CRAFTSS_EG! I would like an update on my order. Order reference: '+ref+'.');else section.querySelector('#cx-status').textContent='Please use the WhatsApp contact option on the site.';
 });
 const garage=document.querySelector('a[href="#garage"]');
 if(garage){garage.addEventListener('click',()=>{const saved=getSaved();setTimeout(()=>{const panel=document.getElementById('craftss-experience-suite');if(panel){const status=panel.querySelector('#cx-status');if(status)status.textContent=saved.length+' saved custom build(s) are stored on this device. Saved builds are separate from product favourites.'}},0)})}
})();


/* Cart UX: add items quietly without opening the checkout drawer */
(function(){
 if(window.__craftssQuietAddToBag)return;
 window.__craftssQuietAddToBag=true;
 const style=document.createElement('style');
 style.textContent=`
 #craftss-cart-toast{position:fixed;right:22px;bottom:22px;z-index:11000;display:flex;align-items:center;gap:12px;padding:14px 18px;background:linear-gradient(135deg,#10283a,#08131e);border:1px solid #6daed2;color:#eaf7ff;box-shadow:0 12px 38px #0009;opacity:0;transform:translateY(12px);pointer-events:none;transition:opacity .22s ease,transform .22s ease;font-size:12px}
 #craftss-cart-toast.show{opacity:1;transform:translateY(0);pointer-events:auto}
 #craftss-cart-toast .toast-check{color:#91d8ff;font-size:18px}
 #craftss-cart-toast button{border:0;background:none;color:#91d8ff;text-decoration:underline;cursor:pointer;font:inherit;font-size:10px;letter-spacing:.08em}
 @media(max-width:600px){#craftss-cart-toast{left:12px;right:12px;bottom:12px;justify-content:space-between}}
 `;
 document.head.appendChild(style);
 const toast=document.createElement('div');toast.id='craftss-cart-toast';toast.setAttribute('role','status');toast.setAttribute('aria-live','polite');
 toast.innerHTML='<span class="toast-check">✓</span><span class="toast-message">Added to your bag</span><button type="button">VIEW BAG</button>';
 document.body.append(toast);
 toast.querySelector('button').addEventListener('click',()=>{toast.classList.remove('show');const drawer=document.getElementById('drawer');if(drawer){drawer.classList.add('open');document.body.style.overflow='hidden'}else if(typeof toggleCart==='function'){toggleCart(true)}});
 let hideTimer;
 window.addItem=function(item){
  bag.push(item);
  render();
  toast.querySelector('.toast-message').textContent='Added to your bag · '+bag.length+(bag.length===1?' item':' items');
  toast.classList.add('show');
  clearTimeout(hideTimer);
  hideTimer=setTimeout(()=>toast.classList.remove('show'),2600);
 };
})();


/* Simplified storefront: one clear path, fewer repeated panels and calls to action */
(function(){
 const run=()=>{
  ['signature-discover','craftss-journey'].forEach(id=>document.getElementById(id)?.remove());
  document.querySelectorAll('.premium-strip').forEach(el=>el.remove());
  const suite=document.getElementById('craftss-experience-suite');
  if(suite){
   const faq=suite.querySelector('#cx-help');
   if(faq){
    faq.classList.add('cx-faq-compact');
    faq.querySelector('.cx-head .cx-muted')?.remove();
    const custom=document.getElementById('custom');
    if(custom)custom.after(faq);else suite.after(faq);
   }
   suite.remove();
  }
  document.querySelectorAll('.product-detail-trigger').forEach(el=>el.remove());
  document.querySelectorAll('.product .productbody > .cx-btn').forEach(el=>el.remove());
  document.getElementById('craftss-product-detail')?.remove();
  document.querySelectorAll('.navlinks a').forEach(a=>{
   const href=a.getAttribute('href');
   if(href==='#garage'||href==='#showroom')a.remove();
  });
  const nav=document.querySelector('.navlinks');
  if(nav){
   const allowed=['#shop','#collections','#custom'];
   [...nav.querySelectorAll('a')].forEach(a=>{if(!allowed.includes(a.getAttribute('href')))a.remove()});
   const labels=['SHOP','3D ATELIER','CUSTOM'];
   [...nav.querySelectorAll('a')].forEach((a,i)=>{if(labels[i])a.textContent=labels[i]});
  }
  const hero=document.querySelector('.hero');
  if(hero){
   const p=hero.querySelector('p');
   if(p)p.textContent='Discover automotive wall art, illuminated designs and custom creations — made to bring your passion into your space.';
   const actions=hero.querySelector('.actions');
   if(actions){
    const links=[...actions.querySelectorAll('a')];
    if(links[0]){links[0].textContent='EXPLORE THE COLLECTION';links[0].setAttribute('href','#shop')}
    if(links[1]){links[1].textContent='CUSTOM ORDER';links[1].setAttribute('href','#custom')}
   }
  }
  const shop=document.getElementById('shop');
  if(shop){
   const desc=shop.querySelector('.sectionhead .muted');
   if(desc)desc.textContent='Choose your piece, select the available options and add it to your bag.';
  }
  const faq=document.querySelector('.cx-faq-compact');
  if(faq){
   faq.style.margin='34px auto 60px';
   faq.style.maxWidth='1220px';
   faq.classList.add('wrap','section');
   const heading=faq.querySelector('h2');if(heading)heading.textContent='A few things to know';
  }
  const custom=document.getElementById('custom');
  if(custom){
   const p=custom.querySelector('p');
   if(p)p.textContent='Have a specific car model or a custom idea in mind? Tell us what you want and we will help you create it.';
  }
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();
})();


/* Remove the non-working neon preview entry point and its unused section */
(function(){
 const removeNeonEntry=()=>{
  document.querySelectorAll('a[href="#neon"]').forEach(a=>{
   if(a.textContent.trim().toLowerCase().includes('see your car in neon'))a.remove();
  });
  document.getElementById('neon')?.remove();
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',removeNeonEntry,{once:true});
 else removeNeonEntry();
})();


/* THE MUSEUM OF MACHINES — REALISTIC 3D EXPERIENCE */
(function(){
 const boot=()=>{
  if(document.getElementById('craftss-museum'))return;
  const main=document.querySelector('main');
  const hero=document.querySelector('.hero');
  const shop=document.getElementById('shop');
  const products=document.querySelector('.products');
  if(!main||!hero||!shop||!products)return;

  const css=document.createElement('style');
  css.id='craftss-museum-style';
  css.textContent=`
  :root{--museum-ice:#9cddff;--museum-blue:#3f9ed0;--museum-black:#05080d}
  body{background:#05080d!important;color:#edf7ff}
  body:before{opacity:.14!important}
  .announcement{background:#07111c!important;color:#b8e7ff!important;border-bottom:1px solid #31536a!important}
  header{background:rgba(4,8,14,.92)!important;border-bottom:1px solid #31536a!important}
  .museum-navmark{font-size:9px;letter-spacing:.2em;color:#8bbbd8;margin-left:12px;white-space:nowrap}
  .museum-hero{position:relative!important;display:flex!important;align-items:center!important;min-height:min(780px,86svh)!important;padding:clamp(44px,8vw,110px) max(22px,calc((100% - 1220px)/2)) 90px!important;overflow:hidden!important;isolation:isolate!important;background:radial-gradient(ellipse at 50% 55%,#18364b 0%,#0a1723 38%,#05080d 78%)!important}
  .museum-hero .heroimage{position:absolute!important;inset:0!important;height:100%!important;z-index:-2!important;opacity:.42!important;border:0!important}
  .museum-hero .heroimage img{object-fit:cover!important;filter:grayscale(.35) saturate(.7) contrast(1.2)!important;opacity:.62!important}
  .museum-hero:before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(90deg,rgba(3,7,12,.96),rgba(3,7,12,.48) 58%,rgba(3,7,12,.18)),linear-gradient(0deg,#05080d 0%,transparent 35%); }
  .museum-hero:after{content:"";position:absolute;left:50%;top:-20%;width:min(68vw,900px);height:125%;transform:translateX(-50%);z-index:-1;pointer-events:none;background:conic-gradient(from 180deg at 50% 0%,transparent 0 38deg,rgba(104,195,245,.10) 42deg,transparent 48deg 132deg,rgba(104,195,245,.10) 138deg,transparent 144deg);filter:blur(14px)}
  .museum-hero>div:first-child{width:min(760px,100%)!important;padding:0!important}
  .museum-hero .eyebrow{color:#a9e3ff!important;letter-spacing:.36em!important}
  .museum-hero h1{font-size:clamp(48px,8.7vw,112px)!important;line-height:.88!important;letter-spacing:-.075em!important;text-transform:uppercase!important;font-weight:780!important;margin:22px 0!important}
  .museum-hero h1 span{color:#9cddff!important;text-shadow:0 0 36px #5cbcff55}
  .museum-hero p{max-width:560px!important;color:#c3d5e2!important;font-size:14px!important;line-height:1.9!important}
  .museum-hero .actions{margin-top:30px!important}
  .museum-enter{display:inline-flex;align-items:center;gap:13px;padding:15px 22px;border:1px solid #8dd8ff;background:linear-gradient(110deg,#bdeaff,#68c7fa);color:#06121b;font-size:10px;font-weight:900;letter-spacing:.17em;cursor:pointer;box-shadow:0 0 34px #54bfff35}
  .museum-enter:after{content:"↗";font-size:16px}
  .museum-outline{background:rgba(4,13,22,.6)!important;border-color:#547b96!important;color:#e6f5ff!important}
  .museum-floorline{position:absolute;left:0;right:0;bottom:0;height:140px;pointer-events:none;opacity:.42;background:linear-gradient(180deg,transparent,#07111b),repeating-linear-gradient(90deg,transparent 0 79px,rgba(132,204,239,.12) 80px),repeating-linear-gradient(0deg,transparent 0 49px,rgba(132,204,239,.10) 50px);mask-image:linear-gradient(transparent,#000)}
  .museum-portal-label{position:absolute;right:clamp(20px,5vw,80px);top:50%;transform:translateY(-50%);writing-mode:vertical-rl;color:#a8d9f3;font-size:9px;letter-spacing:.35em;opacity:.8}
  #shop.museum-gallery{width:100%;max-width:none;padding:80px max(22px,calc((100% - 1220px)/2)) 100px!important;position:relative;isolation:isolate;background:radial-gradient(ellipse at 50% 0%,#17354a 0%,#091521 32%,#05080d 78%)!important;overflow:hidden}
  #shop.museum-gallery:before{content:"";position:absolute;inset:0;z-index:-1;opacity:.22;background:linear-gradient(90deg,transparent 49.8%,#6fc7f0 50%,transparent 50.2%),repeating-linear-gradient(90deg,transparent 0 119px,rgba(115,186,222,.12) 120px),linear-gradient(180deg,transparent 72%,#05080d)}
  #shop.museum-gallery .sectionhead{max-width:1220px;margin:0 auto 52px;border:0;align-items:end}
  #shop.museum-gallery .sectionhead h2{font-size:clamp(34px,5vw,64px)!important;letter-spacing:-.065em!important;text-transform:uppercase}
  #shop.museum-gallery .sectionhead .eyebrow{letter-spacing:.3em}
  #shop.museum-gallery .sectionhead .muted{max-width:460px;color:#9bb7c9}
  .museum-gallery-heading{display:flex;align-items:center;gap:14px;color:#a9defb;font-size:9px;letter-spacing:.28em;margin-bottom:13px}
  .museum-gallery-heading:before,.museum-gallery-heading:after{content:"";height:1px;background:linear-gradient(90deg,transparent,#5f9cbd);width:45px}
  .museum-gallery-heading:after{background:linear-gradient(90deg,#5f9cbd,transparent);width:90px}
  .museum-architecture{position:absolute;left:0;right:0;top:230px;height:380px;pointer-events:none;z-index:-1;perspective:800px;opacity:.6}
  .museum-architecture:before{content:"";position:absolute;left:8%;right:8%;top:0;height:100%;transform:rotateX(58deg);transform-origin:top;background:repeating-linear-gradient(90deg,transparent 0 119px,rgba(108,189,229,.14) 120px),repeating-linear-gradient(0deg,transparent 0 69px,rgba(108,189,229,.12) 70px);border:1px solid #24445a;box-shadow:0 0 90px #398ab322}
  .museum-products{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:clamp(22px,4vw,54px)!important;align-items:stretch!important;perspective:1400px}
  .museum-products>.product{position:relative!important;display:flex!important;flex-direction:column!important;min-height:0!important;height:auto!important;align-self:stretch!important;overflow:hidden!important;border:1px solid rgba(108,173,208,.4)!important;background:linear-gradient(150deg,rgba(18,37,52,.98),rgba(5,11,18,.99))!important;box-shadow:0 24px 70px #0009, inset 0 1px #b8eaff12!important;transform:none!important;transition:transform .45s,border-color .45s,box-shadow .45s!important}
  .museum-products>.product:before{content:"";position:absolute;top:0;left:15%;right:15%;height:1px;z-index:4;background:linear-gradient(90deg,transparent,#b9eaff,transparent);box-shadow:0 0 20px #8bd8ff}
  .museum-products>.product:hover{transform:translateY(-8px)!important;border-color:#8dd8ff!important;box-shadow:0 34px 90px #000b,0 0 36px #55baff20!important}
  .museum-products>.product>div:first-child{position:relative!important;overflow:hidden!important;background:#04080d!important;border-bottom:1px solid #284a61!important}
  .museum-products .mpower-stage,.museum-products .illuminated-stage,.museum-products .wood-stage,.museum-products .tableau-stage,.museum-products .miniature-stage,.museum-products .custom-neon-stage{height:clamp(250px,30vw,390px)!important;aspect-ratio:auto!important}
  .museum-products .mpower-slide,.museum-products .illuminated-slide,.museum-products .wood-slide,.museum-products .tableau-slide,.museum-products .miniature-slide,.museum-products .custom-neon-slide{object-fit:cover!important;filter:saturate(.78) contrast(1.08)!important}
  .museum-products .productbody{padding:clamp(20px,3vw,34px)!important;display:flex;flex-direction:column;flex:1}
  .museum-products .tag{color:#9bdcff!important;letter-spacing:.24em!important}
  .museum-products h3{color:#eff8ff!important;font-size:clamp(22px,2.5vw,32px)!important;letter-spacing:-.045em!important}
  .museum-products p{color:#a9bdcb!important;line-height:1.8!important}
  .museum-products .price{color:#bdeaff!important}
  .museum-products .field select,.museum-products .field input{background:#07131e!important;border-color:#31536a!important}
  .museum-products .productactions{margin-top:auto!important;padding-top:18px}
  .museum-products .btn{box-shadow:0 0 24px #55bfff25}
  .museum-products .outlinebtn{border-color:#476c84!important}
  .museum-plinth{position:absolute;left:12%;right:12%;bottom:0;height:18px;pointer-events:none;background:linear-gradient(90deg,transparent,#6cb9e4 20%,#c1edff 50%,#6cb9e4 80%,transparent);filter:blur(8px);opacity:.45}
  .museum-exhibit-number{position:absolute;top:16px;left:16px;z-index:5;padding:7px 10px;background:#06111bdc;border:1px solid #5c91af;color:#bdeaff;font-size:9px;letter-spacing:.18em;backdrop-filter:blur(8px)}
  .museum-caption{display:flex;justify-content:space-between;gap:12px;align-items:center;padding:13px 18px;background:linear-gradient(90deg,#0c1a27,#07111b);color:#93b7cc;font-size:9px;letter-spacing:.16em;border-top:1px solid #284a61}
  .museum-caption span:last-child{color:#b9e8ff}
  .museum-scrollcue{display:flex;align-items:center;justify-content:center;gap:12px;margin:34px auto 0;color:#8ebbd5;font-size:9px;letter-spacing:.25em}
  .museum-scrollcue:before,.museum-scrollcue:after{content:"";height:1px;width:50px;background:linear-gradient(90deg,transparent,#568ba8)}
  .museum-scrollcue:after{transform:scaleX(-1)}
  #collections,#custom{position:relative}
  #collections .collection,#custom .customband{border-color:#31536a!important;background:linear-gradient(145deg,#11283a,#07111b)!important}
  .museum-reveal{opacity:0;transform:translateY(24px);transition:opacity .8s ease,transform .8s ease}
  .museum-reveal.museum-visible{opacity:1;transform:none}
  .museum-tour-hud{position:fixed;right:18px;bottom:18px;z-index:1000;display:flex;gap:8px;align-items:center;padding:10px 12px;background:rgba(5,14,23,.88);border:1px solid #426b84;backdrop-filter:blur(14px);color:#c9eaff;font-size:9px;letter-spacing:.14em;box-shadow:0 12px 35px #0008}
  .museum-tour-hud button{border:0;background:transparent;color:#bdeaff;font-size:10px;cursor:pointer;letter-spacing:.12em}
  .museum-tour-hud i{display:block;width:6px;height:6px;border-radius:50%;background:#8bd8ff;box-shadow:0 0 12px #8bd8ff}
  @media(max-width:800px){
   .museum-hero{min-height:74svh!important;padding:60px 22px 70px!important}
   .museum-portal-label{display:none}
   #shop.museum-gallery{padding:55px 16px 70px!important}
   .museum-products{grid-template-columns:1fr!important;gap:28px!important}
   .museum-products .mpower-stage,.museum-products .illuminated-stage,.museum-products .wood-stage,.museum-products .tableau-stage,.museum-products .miniature-stage,.museum-products .custom-neon-stage{height:clamp(260px,75vw,390px)!important}
   .museum-tour-hud{right:10px;bottom:10px}
  }
  @media(prefers-reduced-motion:reduce){.museum-reveal{opacity:1;transform:none;transition:none}.museum-products>.product{transition:none!important}}
  `;
  document.head.appendChild(css);

  hero.classList.add('museum-hero');
  const heroBody=hero.querySelector(':scope > div:first-child');
  if(heroBody){
   heroBody.innerHTML=`
    <div class="eyebrow">CRAFTSS_EG PRESENTS · A DIGITAL EXHIBITION</div>
    <h1>THE MUSEUM<br><span>OF MACHINES.</span></h1>
    <p>Where automotive passion becomes art. Explore a collection of illuminated pieces, sculptural forms and custom creations — each one crafted to be experienced.</p>
    <div class="actions"><a class="museum-enter" href="#shop">ENTER THE EXHIBITION</a><a class="btn alt museum-outline" href="#custom">COMMISSION A PIECE</a></div>
   `;
  }
  const floor=document.createElement('div');floor.className='museum-floorline';hero.appendChild(floor);
  const portal=document.createElement('div');portal.className='museum-portal-label';portal.textContent='EXHIBITION 001 · AUTOMOTIVE ART';hero.appendChild(portal);

  shop.classList.add('museum-gallery');
  shop.querySelector('.sectionhead').innerHTML=`
   <div>
    <div class="museum-gallery-heading">THE PERMANENT COLLECTION</div>
    <div class="eyebrow">EXHIBITION HALL · 001—006</div>
    <h2>Explore the exhibits.</h2>
    <div class="muted">Six pieces. Six interpretations of automotive passion. Select an exhibit to explore its details and make it yours.</div>
   </div>
  `;
  products.classList.add('museum-products');
  const architecture=document.createElement('div');architecture.className='museum-architecture';architecture.setAttribute('aria-hidden','true');shop.insertBefore(architecture,products);
  [...products.querySelectorAll(':scope > .product')].forEach((card,index)=>{
   card.classList.add('museum-reveal');
   const gallery=card.querySelector(':scope > div:first-child');
   if(gallery){
    const number=document.createElement('div');number.className='museum-exhibit-number';number.textContent='EXHIBIT · '+String(index+1).padStart(2,'0');
    gallery.appendChild(number);
    const plinth=document.createElement('div');plinth.className='museum-plinth';gallery.appendChild(plinth);
    const caption=document.createElement('div');caption.className='museum-caption';
    caption.innerHTML='<span>CRAFTSS DIGITAL ARCHIVE</span><span>OBJECT '+String(index+1).padStart(3,'0')+'</span>';
    gallery.appendChild(caption);
   }
  });
  const cue=document.createElement('div');cue.className='museum-scrollcue';cue.textContent='CONTINUE EXPLORING';shop.appendChild(cue);

  const nav=document.querySelector('.navlinks');
  if(nav){
   nav.innerHTML='<a href="#shop">THE EXHIBITION</a><a href="#collections">COLLECTIONS</a><a href="#custom">COMMISSION</a>';
   const mark=document.createElement('span');mark.className='museum-navmark';mark.textContent='MUSEUM · 001';nav.appendChild(mark);
  }
  const logo=document.querySelector('.logo');
  if(logo)logo.setAttribute('aria-label','CRAFTSS_EG Museum of Machines');

  const hud=document.createElement('div');hud.className='museum-tour-hud';hud.innerHTML='<i></i><span>EXHIBITION MODE</span><button type="button" aria-label="Back to entrance">↑ ENTRANCE</button>';
  document.body.appendChild(hud);
  hud.querySelector('button').addEventListener('click',()=>hero.scrollIntoView({behavior:'smooth',block:'start'}));

  const reveals=[...shop.querySelectorAll('.museum-reveal')];
  if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
   const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('museum-visible');io.unobserve(entry.target)}}),{threshold:.12});
   reveals.forEach(card=>io.observe(card));
  }else reveals.forEach(card=>card.classList.add('museum-visible'));
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();


/* MUSEUM WALKTHROUGH — scroll-driven 3D corridor */
(function(){
 const boot=()=>{
  const hall=document.querySelector('#shop.museum-gallery');
  const stage=document.querySelector('.museum-products');
  if(!hall||!stage||stage.dataset.walkthroughReady)return;
  stage.dataset.walkthroughReady='1';
  const css=document.createElement('style');
  css.id='craftss-museum-walkthrough-style';
  css.textContent=`
   #shop.museum-gallery{overflow:clip!important;perspective:1600px;perspective-origin:50% 42%}
   #shop.museum-gallery:after{content:"";position:absolute;z-index:0;pointer-events:none;left:50%;top:300px;bottom:40px;width:min(76%,1100px);transform:translateX(-50%);background:linear-gradient(90deg,transparent 0%,rgba(86,164,204,.045) 18%,rgba(137,213,248,.10) 50%,rgba(86,164,204,.045) 82%,transparent 100%);border-left:1px solid #6eb5da22;border-right:1px solid #6eb5da22}
   #shop.museum-gallery .sectionhead,#shop.museum-gallery .museum-products,#shop.museum-gallery .museum-scrollcue{position:relative;z-index:1}
   .museum-products{display:flex!important;flex-direction:column!important;gap:clamp(90px,13vw,190px)!important;perspective:1400px;transform-style:preserve-3d;padding:55px 0 100px}
   .museum-products>.product{width:min(100%,1060px)!important;min-height:500px!important;display:grid!important;grid-template-columns:1.08fr .92fr!important;align-items:stretch!important;transform-style:preserve-3d!important;transform:perspective(1400px) rotateY(var(--museum-y,0deg)) translateZ(var(--museum-z,0px)) translateY(var(--museum-lift,0px))!important;will-change:transform;backface-visibility:hidden}
   .museum-products>.product:nth-child(odd){align-self:flex-start!important;transform-origin:12% 50%!important}
   .museum-products>.product:nth-child(even){align-self:flex-end!important;transform-origin:88% 50%!important;grid-template-columns:.92fr 1.08fr!important}
   .museum-products>.product:nth-child(even)>div:first-child{order:2}
   .museum-products>.product:nth-child(even)>.productbody{order:1}
   .museum-products>.product>div:first-child{height:100%!important;min-height:500px;display:flex;flex-direction:column;justify-content:flex-end}
   .museum-products>.product .productbody{justify-content:center;min-width:0}
   .museum-products>.product .museum-caption{position:relative;margin-top:auto}
   .museum-products>.product:after{content:"";position:absolute;left:8%;right:8%;bottom:-42px;height:34px;pointer-events:none;background:radial-gradient(ellipse,rgba(100,190,239,.24),transparent 68%);filter:blur(10px);transform:rotateX(65deg);opacity:.7}
   .museum-corridor-axis{position:absolute;z-index:0;top:420px;bottom:110px;left:50%;width:1px;pointer-events:none;background:linear-gradient(transparent,#6fbce2aa 12%,#6fbce233 88%,transparent);box-shadow:0 0 26px #62bce855}
   .museum-corridor-axis:before,.museum-corridor-axis:after{content:"";position:absolute;left:50%;width:clamp(300px,78vw,1100px);height:1px;transform:translateX(-50%);background:linear-gradient(90deg,transparent,#6fbce244,transparent)}
   .museum-corridor-axis:before{top:16%}.museum-corridor-axis:after{bottom:16%}
   .museum-tour-hud{transition:opacity .25s}
   .museum-tour-hud span:after{content:" · WALKTHROUGH";color:#719bb4}
   @media(max-width:800px){
    .museum-products{gap:64px!important;padding:24px 0 70px}
    .museum-products>.product,.museum-products>.product:nth-child(even){width:100%!important;min-height:0!important;display:flex!important;flex-direction:column!important;align-self:stretch!important;transform:perspective(900px) rotateY(var(--museum-y,0deg)) translateZ(var(--museum-z,0px)) translateY(var(--museum-lift,0px))!important}
    .museum-products>.product:nth-child(even)>div:first-child,.museum-products>.product:nth-child(even)>.productbody{order:initial}
    .museum-products>.product>div:first-child{min-height:0!important;height:auto!important}
    .museum-products .mpower-stage,.museum-products .illuminated-stage,.museum-products .wood-stage,.museum-products .tableau-stage,.museum-products .miniature-stage,.museum-products .custom-neon-stage{height:clamp(260px,75vw,390px)!important}
    .museum-corridor-axis{top:320px}
   }
   @media(prefers-reduced-motion:reduce){
    .museum-products>.product,.museum-products>.product:nth-child(even){transform:none!important;will-change:auto;transition:none!important}
   }
  `;
  document.head.appendChild(css);
  const axis=document.createElement('div');axis.className='museum-corridor-axis';axis.setAttribute('aria-hidden','true');hall.insertBefore(axis,stage);
  const cards=[...stage.querySelectorAll(':scope > .product')];
  let scheduled=false;
  const update=()=>{
   scheduled=false;
   if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
   const vh=window.innerHeight||800,center=vh*.52;
   cards.forEach((card,index)=>{
    const r=card.getBoundingClientRect();
    const delta=(r.top+r.height*.5-center)/vh;
    const depth=Math.max(-1,Math.min(1,delta));
    const side=(index%2===0?1:-1);
    const rotate=side*(Math.max(-1,Math.min(1,depth)))*3.2;
    const z=(1-Math.min(1,Math.abs(depth)))*24;
    const lift=Math.max(-5,Math.min(5,-depth*5));
    card.style.setProperty('--museum-y',rotate.toFixed(2)+'deg');
    card.style.setProperty('--museum-z',z.toFixed(1)+'px');
    card.style.setProperty('--museum-lift',lift.toFixed(1)+'px');
   });
  };
  const schedule=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(update)}};
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule,{passive:true});
  update();
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();

/* CRAFTSS_EG bilingual storefront: English / Arabic with RTL */
(function(){
 if(window.__craftssLanguageReady)return;
 window.__craftssLanguageReady=true;
 const T={
 "DELIVERY AVAILABLE TO ALL GOVERNORATES IN EGYPT · MADE FOR AUTOMOTIVE ENTHUSIASTS":"التوصيل متاح لجميع محافظات مصر · لعشاق السيارات",
 "SHOP":"تسوّق","COLLECTIONS":"المجموعات","CUSTOM ORDERS":"طلبات خاصة","BAG (":"الحقيبة (",
 "AUTOMOTIVE ART · CUSTOM CREATIONS":"فن السيارات · تصميمات مخصصة","MADE FOR":"صُنع من أجل","YOUR PASSION.":"شغفك.","ON YOUR WALL.":"على حائطك.",
 "EXPLORE THE COLLECTION":"اكتشف المجموعة","CREATE SOMETHING CUSTOM":"صمّم قطعتك الخاصة","THE ART OF AUTOMOTIVE DESIGN":"فن تصميم السيارات","Signature pieces":"قطع مميزة",
 "Choose a design, select your options and order directly through WhatsApp.":"اختار التصميم والمواصفات واطلب مباشرة من خلال واتساب.",
 "M Power Neon Sign":"لوحة M Power المضيئة","Material":"الخامة","Wood · 80 cm":"خشب · 80 سم","Acrylic · 100 cm":"أكريليك · 100 سم","Price":"السعر","ADD TO BAG":"أضف إلى الحقيبة","ORDER ON WHATSAPP":"اطلب عبر واتساب","Fixed sizes: Wood 80 cm wide · Acrylic 100 cm.":"المقاسات الثابتة: الخشب بعرض 80 سم · الأكريليك بعرض 100 سم.",
 "Illuminated Car Posters":"لوحات سيارات مضيئة","Size":"المقاس","50 × 60 cm — 1,200 EGP":"50 × 60 سم — 1,200 جنيه","50 × 70 cm — 1,400 EGP":"50 × 70 سم — 1,400 جنيه","Standard · 100 cm":"قياسي · 100 سم","Custom size":"مقاس مخصص","CUSTOM SIZE / ORDER":"مقاس مخصص / اطلب الآن","Custom-size pricing is quoted according to the requested dimensions.":"يتم تحديد سعر المقاس المخصص حسب الأبعاد المطلوبة.",
 "Wooden Car Silhouettes":"مجسمات سيارات خشبية","Design style · 100 cm":"التصميم · 100 سم","Front + Side View":"أمامي + جانبي","Side View Only":"جانبي فقط","CHOOSE YOUR CAR":"اختار عربيتك","Standard size: 100 cm. Available for any car model in either style.":"المقاس القياسي 100 سم. متاح لأي موديل سيارة بالتصميمين.",
 "Tableau":"تابلوه","Car model":"موديل السيارة","Design notes":"ملاحظات التصميم","Custom quote":"السعر حسب الطلب","· based on model, size & design":"· حسب الموديل والمقاس والتصميم","CUSTOMISE / ORDER":"خصص واطلب",
 "Miniature Garage Collection":"مجموعة Miniature Garage","Choose your car":"اختار عربيتك","Select car model":"اختار موديل السيارة","Other...":"موديل آخر...","Stand colour":"لون القاعدة","Black Stand":"قاعدة سوداء","White Stand":"قاعدة بيضاء","· based on model & configuration":"· حسب الموديل والتجهيزات",
 "Custom Acrylic Neon Signs":"لافتات نيون أكريليك مخصصة","· based on size & design":"· حسب المقاس والتصميم","CREATE YOUR DESIGN":"صمّم قطعتك","GET A QUOTE":"اطلب عرض سعر","Choose your preferred colour, shape, design and dimensions with our team.":"اختار اللون والشكل والتصميم والمقاس المناسب بالتواصل مع فريقنا.",
 "BEYOND THE ORDINARY":"خارج حدود المعتاد","The 3D Atelier":"استوديو الطباعة ثلاثية الأبعاد","Separate categories, made to order. Pricing depends on size and design.":"أقسام متنوعة تُنفذ حسب الطلب. السعر حسب المقاس والتصميم.",
 "3D Car Models":"موديلات سيارات 3D","Miniature cars and automotive models. Price depends on size and design.":"مجسمات سيارات بمقاسات مختلفة. السعر حسب المقاس والتصميم.","REQUEST A MODEL":"اطلب موديل",
 "3D Figures & Models":"مجسمات وشخصيات 3D","Figures, collectibles and decorative models made to order.":"شخصيات ومجسمات وقطع ديكورية تُنفذ حسب الطلب.",
 "Custom 3D Printing":"طباعة ثلاثية الأبعاد مخصصة","Have an idea? We can design and produce a custom 3D project for you.":"عندك فكرة؟ نقدر نصمم وننفذ مشروعك بتقنية الطباعة ثلاثية الأبعاد.","START A CUSTOM REQUEST":"ابدأ طلبك الخاص",
 "PERSONALIZED · MADE TO ORDER":"تصميم خاص · يُنفذ حسب الطلب","Designed around you.":"مصمم على ذوقك.","START A CUSTOM ORDER":"ابدأ طلبًا مخصصًا",
 "CRAFTING DELIGHT IN EVERY DETAIL":"إبداع في كل تفصيلة","DELIVERY ACROSS EGYPT":"توصيل لجميع أنحاء مصر","© 2026 CRAFTSS_EG":"© 2027 CRAFTSS_EG",
 "Your bag":"حقيبتك","Your bag is empty.":"حقيبتك فارغة.","Delivery details":"بيانات التوصيل","Full name":"الاسم بالكامل","Phone number":"رقم الهاتف","Governorate":"المحافظة","Choose governorate":"اختار المحافظة",
 "Cairo":"القاهرة","Giza":"الجيزة","Alexandria":"الإسكندرية","Qalyubia":"القليوبية","Gharbia":"الغربية","Monufia":"المنوفية","Dakahlia":"الدقهلية","Sharqia":"الشرقية","Beheira":"البحيرة","Kafr El Sheikh":"كفر الشيخ","Damietta":"دمياط","Port Said":"بورسعيد","Ismailia":"الإسماعيلية","Suez":"السويس","Fayoum":"الفيوم","Beni Suef":"بني سويف","Minya":"المنيا","Asyut":"أسيوط","Sohag":"سوهاج","Qena":"قنا","Luxor":"الأقصر","Aswan":"أسوان","Red Sea":"البحر الأحمر","New Valley":"الوادي الجديد","Matrouh":"مطروح","North Sinai":"شمال سيناء","South Sinai":"جنوب سيناء",
 "Full address":"العنوان بالتفصيل","50% DEPOSIT REQUIRED":"مطلوب مقدم 50% لتأكيد الطلب","Payment method":"طريقة الدفع","InstaPay":"إنستاباي","Transfer screenshot":"صورة التحويل","No file selected":"لم يتم اختيار ملف","Order notes (optional)":"ملاحظات الطلب (اختياري)","SEND ORDER ON WHATSAPP":"إرسال الطلب عبر واتساب","REMOVE ×":"حذف ×",
 "VIEW PIECE":"عرض القطعة","♡ SAVE":"♡ حفظ","♥ SAVED":"♥ محفوظ","SEE IT ON YOUR WALL":"جرّبها على حائطك",
 "Digital showroom":"المعرض الرقمي","Swipe to spin. Tap a piece to open it.":"اسحب لتدوير المعرض. اضغط على قطعة لعرضها.",
 "Your car, in neon":"عربيتك بإضاءة النيون","Upload a photo of your car and watch it turn into light. A side view against a plain background works best.":"ارفع صورة لعربيتك وشوفها بتتحول لتصميم نيون. الأفضل صورة جانبية بخلفية بسيطة.",
 "UPLOAD YOUR CAR":"ارفع صورة عربيتك","Ice blue":"أزرق ثلجي","Red":"أحمر","Amber":"كهرماني","White":"أبيض","Detail":"مستوى التفاصيل","SAVE IMAGE":"احفظ الصورة","ORDER THIS ON WHATSAPP":"اطلب التصميم عبر واتساب",
 "EXHIBITION MODE":"وضع المعرض","↑ ENTRANCE":"↑ المدخل","THE EXHIBITION":"المعرض","COMMISSION":"طلبات خاصة","MUSEUM · 001":"المتحف · 001","THE PERMANENT COLLECTION":"المجموعة الدائمة","EXHIBITION HALL · 001—006":"قاعة العرض · 001—006","Explore the exhibits.":"اكتشف المعروضات.","Six pieces. Six interpretations of automotive passion. Select an exhibit to explore its details and make it yours.":"ست قطع، وست طرق مختلفة للتعبير عن شغف السيارات. اختار القطعة واكتشف تفاصيلها وخليها ملكك.","CONTINUE EXPLORING":"كمّل الاستكشاف","CRAFTSS DIGITAL ARCHIVE":"أرشيف CRAFTSS الرقمي",
 "ENTER THE WORLD OF CRAFTSS":"ادخل عالم CRAFTSS","MADE FOR YOUR PASSION":"صُنع لشغفك","Please choose both the car model and stand colour.":"من فضلك اختار موديل السيارة ولون القاعدة.",
 "Your sign text":"النص على اللافتة","Colour":"اللون","SEND THIS DESIGN ON WHATSAPP":"ابعت التصميم ده على واتساب",
 "PHOTO OF YOUR WALL":"صورة الحائط","LIGHTS OFF":"إطفاء الإضاءة","LIGHTS ON":"تشغيل الإضاءة","CLOSE":"إغلاق","Tilt":"الميل","Upload a photo of your wall, then drag the piece. Preview only, not to scale. Your photo stays on your device.":"ارفع صورة الحائط واسحب القطعة للمكان المناسب. المعاينة تقريبية وليست بالمقياس الحقيقي. الصورة تظل على جهازك.",
 "Your words":"كلامك هنا","Priced items:":"المنتجات المسعّرة:","50% deposit:":"مقدم 50%:"
 };
 const original=new WeakMap(),last=new WeakMap();let lang=localStorage.getItem('craftss-lang')==='ar'?'ar':'en';
 const tr=s=>{if(lang!=='ar')return s;if(T[s])return T[s];let v=s;Object.keys(T).sort((a,b)=>b.length-a.length).forEach(k=>{if(k.length>3&&v.includes(k))v=v.split(k).join(T[k])});return v};
 function scan(n){
  if(n.nodeType===Node.TEXT_NODE){if(!original.has(n)||(last.has(n)&&n.nodeValue!==last.get(n)))original.set(n,n.nodeValue);const v=lang==='ar'?tr(original.get(n)):original.get(n);if(n.nodeValue!==v)n.nodeValue=v;last.set(n,v);return}
  if(n.nodeType!==Node.ELEMENT_NODE&&n!==document)return;
  if(n.nodeType===Node.ELEMENT_NODE)['placeholder','aria-label','title'].forEach(a=>{if(n.hasAttribute(a)){const k='data-craftss-original-'+a;if(!n.hasAttribute(k))n.setAttribute(k,n.getAttribute(a));n.setAttribute(a,lang==='ar'?tr(n.getAttribute(k)):n.getAttribute(k))}});
  if(n.childNodes)[...n.childNodes].forEach(scan);
 }
 function apply(){
  document.documentElement.lang=lang;document.documentElement.dir='ltr';document.body.classList.toggle('craftss-ar',lang==='ar');scan(document.body);
  document.querySelectorAll('select option').forEach(o=>{if(!o.dataset.craftssOriginal)o.dataset.craftssOriginal=o.textContent;o.textContent=lang==='ar'?tr(o.dataset.craftssOriginal):o.dataset.craftssOriginal});
  document.querySelectorAll('[data-craftss-language]').forEach(b=>{b.textContent=lang==='ar'?'EN':'عربي';b.setAttribute('aria-label',lang==='ar'?'Switch to English':'التبديل إلى العربية')});
  document.title=lang==='ar'?'CRAFTSS_EG — فن السيارات والتصميمات المخصصة':'CRAFTSS_EG — Automotive Art & Custom Creations';
 }
 function toggle(){lang=lang==='en'?'ar':'en';localStorage.setItem('craftss-lang',lang);apply()}
 function add(parent){if(!parent||parent.querySelector('[data-craftss-language]'))return;const b=document.createElement('button');b.type='button';b.className='craftss-language-toggle';b.dataset.craftssLanguage='1';b.addEventListener('click',toggle);parent.appendChild(b)}
 const css=document.createElement('style');css.textContent=
 '.craftss-language-toggle{display:inline-flex;align-items:center;justify-content:center;min-width:58px;height:34px;min-height:34px;padding:0 12px;margin-inline-start:14px;border:1px solid #49677d;border-radius:2px;background:rgba(8,15,22,.88);color:#d9f1ff;font-size:11px;font-weight:700;letter-spacing:.04em;cursor:pointer;transition:background .2s,border-color .2s}'+
 '.craftss-language-toggle:hover{background:#9fd8ff;border-color:#9fd8ff;color:#07111a}'+
 '.nav .craftss-language-toggle{flex:0 0 auto;align-self:center}#ign .craftss-language-toggle{position:absolute;top:22px;right:22px}'+
 '.craftss-ar{direction:ltr!important}'+
 '.craftss-ar .hero,.craftss-ar .sectionhead,.craftss-ar .customband,.craftss-ar footer,.craftss-ar .productbody,.craftss-ar .threecard div,.craftss-ar .cartbox,.craftss-ar .carthead,.craftss-ar .cartfoot,.craftss-ar .checkoutgrid label{direction:rtl;text-align:right}'+
 '.craftss-ar .hero h1{letter-spacing:0;line-height:1.2;font-family:Tahoma,Arial,sans-serif}'+
 '.craftss-ar .eyebrow,.craftss-ar .tag,.craftss-ar .navlinks,.craftss-ar .museum-navmark{letter-spacing:0}'+
 '.craftss-ar .navlinks{direction:ltr}.craftss-ar .navlinks a{direction:rtl}'+
 '.craftss-ar .productactions,.craftss-ar .actions,.craftss-ar .options,.craftss-ar .collectiongrid,.craftss-ar .threegrid{direction:ltr}'+
 '.craftss-ar .productactions button,.craftss-ar .actions a,.craftss-ar .options .field,.craftss-ar .collection,.craftss-ar .threecard{direction:rtl}'+
 '.craftss-ar .museum-products>.product:nth-child(even)>div:first-child{order:2}.craftss-ar .museum-products>.product:nth-child(even)>.productbody{order:1}'+
 '.craftss-ar .museum-exhibit-number,.craftss-ar .museum-caption{text-align:right}'+
 '.craftss-ar .cartbox{border-left:1px solid #343a42;border-right:0}.craftss-ar .cartline{direction:rtl}'+
 '.craftss-ar input,.craftss-ar textarea,.craftss-ar select{direction:rtl;text-align:right}'+
 '.craftss-ar button,.craftss-ar .btn,.craftss-ar .outlinebtn{letter-spacing:0}'+
 '@media(max-width:800px){.nav .craftss-language-toggle{margin-inline-start:auto;margin-inline-end:0;min-width:52px;height:32px;min-height:32px;padding:0 9px}.craftss-ar .navlinks{direction:ltr}}';
 document.head.appendChild(css);
 function boot(){add(document.querySelector('.nav'));add(document.getElementById('ign'));const mo=new MutationObserver(rs=>rs.forEach(r=>{if(r.type==='childList')r.addedNodes.forEach(scan);else scan(r.target)}));mo.observe(document.body,{subtree:true,childList:true,characterData:true});apply()}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
/* BRAND DIRECTION: premium automotive atelier, not a museum */
(function(){
 const boot=()=>{
  const hero=document.querySelector('.hero');
  if(hero){
   const eyebrow=hero.querySelector('.eyebrow'),h=hero.querySelector('h1'),p=hero.querySelector('p'),actions=hero.querySelector('.actions');
   if(eyebrow)eyebrow.textContent='CRAFTSS_EG · AUTOMOTIVE ART & CUSTOM DESIGN';
   if(h)h.innerHTML='ART THAT<br><span>DRIVES YOU.</span>';
   if(p)p.textContent='Distinctive automotive pieces, thoughtfully designed and crafted to bring your passion into your space.';
   if(actions){const links=[...actions.querySelectorAll('a')];if(links[0]){links[0].textContent='DISCOVER THE COLLECTION';links[0].setAttribute('href','#shop')}if(links[1]){links[1].textContent='CREATE YOUR OWN';links[1].setAttribute('href','#custom')}}
   hero.querySelectorAll('.museum-floorline,.museum-portal-label').forEach(n=>n.remove());
  }
  const shop=document.querySelector('#shop');
  if(shop){
   const heading=shop.querySelector('.sectionhead');
   if(heading){const eyebrow=heading.querySelector('.eyebrow'),h=heading.querySelector('h2'),p=heading.querySelector('.muted'),decorative=heading.querySelector('.museum-gallery-heading');if(eyebrow)eyebrow.textContent='CRAFTSS COLLECTION · 01—06';if(h)h.textContent='Find your piece.';if(p)p.textContent='Explore our signature designs, choose your details and make your favourite piece yours.';if(decorative)decorative.remove()}
   shop.querySelectorAll('.museum-exhibit-number,.museum-caption,.museum-scrollcue,.museum-corridor-axis,.museum-architecture').forEach(n=>n.remove());
   shop.classList.remove('museum-gallery');shop.classList.add('craftss-collection');
   shop.querySelectorAll('.product').forEach(card=>card.classList.remove('museum-reveal','museum-visible'));
  }
  const nav=document.querySelector('.navlinks');if(nav)nav.innerHTML='<a href="#shop">SHOP</a><a href="#atelier">3D ATELIER</a><a href="#custom">CUSTOM</a>';
  document.querySelectorAll('.museum-tour-hud').forEach(n=>n.remove());
  document.querySelectorAll('.museum-enter').forEach(n=>n.classList.remove('museum-enter'));
  const css=document.createElement('style');
  css.textContent=
   '.museum-hero{min-height:76svh!important;align-items:center!important;padding-top:90px!important;padding-bottom:90px!important}'+
   '.museum-hero .heroimage{opacity:.55!important}'+
   '.museum-hero:before{background:linear-gradient(90deg,rgba(3,7,12,.9),rgba(3,7,12,.35) 65%,rgba(3,7,12,.15))!important}'+
   '.museum-hero h1{font-size:clamp(48px,8vw,104px)!important;line-height:.98!important;letter-spacing:-.065em!important}'+
   '#shop.craftss-collection{overflow:visible!important;perspective:none!important;background:radial-gradient(ellipse at 50% 0%,#102333 0,transparent 55%),#080c11!important;padding-top:72px!important}'+
   '#shop.craftss-collection:before,#shop.craftss-collection:after{display:none!important}'+
   '#shop.craftss-collection .sectionhead{max-width:1220px;margin:0 auto 34px!important;border-bottom:1px solid #263b4b!important;padding-bottom:22px!important}'+
   '#shop.craftss-collection .sectionhead h2{text-transform:none!important;letter-spacing:-.045em!important}'+
   '#shop.craftss-collection .museum-products{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;flex-direction:initial!important;gap:24px!important;padding:0!important;perspective:none!important;transform-style:flat!important}'+
   '#shop.craftss-collection .museum-products>.product,#shop.craftss-collection .museum-products>.product:nth-child(odd),#shop.craftss-collection .museum-products>.product:nth-child(even){width:100%!important;min-height:0!important;height:auto!important;display:flex!important;flex-direction:column!important;align-self:stretch!important;grid-template-columns:none!important;transform:none!important;transform-origin:center!important;will-change:auto!important;border:1px solid #273b4b!important;background:linear-gradient(160deg,#121b24,#0b1016)!important;box-shadow:0 16px 46px #0005!important;transition:border-color .25s,transform .25s,box-shadow .25s!important}'+
   '#shop.craftss-collection .museum-products>.product:hover{transform:translateY(-4px)!important;border-color:#6da9ca!important;box-shadow:0 22px 55px #0008,0 0 24px #5cbcff12!important}'+
   '#shop.craftss-collection .museum-products>.product:before,#shop.craftss-collection .museum-products>.product:after{display:none!important}'+
   '#shop.craftss-collection .museum-products>.product>div:first-child{order:0!important;min-height:0!important;height:auto!important}'+
   '#shop.craftss-collection .museum-products>.product>.productbody{order:1!important;padding:24px!important}'+
   '#shop.craftss-collection .museum-products .productbody{justify-content:flex-start!important}'+
   '#shop.craftss-collection .museum-products .product h3{font-size:clamp(21px,2.2vw,28px)!important;letter-spacing:-.025em!important}'+
   '#shop.craftss-collection .museum-products .tag{letter-spacing:.12em!important}'+
   '.craftss-language-toggle{border-radius:20px!important;background:#101a24!important}'+
   '@media(max-width:800px){#shop.craftss-collection .museum-products{grid-template-columns:1fr!important;gap:18px!important}#shop.craftss-collection{padding:48px 14px 64px!important}.museum-hero{min-height:72svh!important;padding:58px 18px!important}}'+
   '@media(prefers-reduced-motion:reduce){#shop.craftss-collection .museum-products>.product{transition:none!important}}';
  document.head.appendChild(css);
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();

/* FINAL CLEANUP: permanently remove the old exhibition walkthrough badge */
(function(){
 const removeWalkthrough=()=>{
  document.querySelectorAll('.museum-tour-hud').forEach(el=>el.remove());
 };
 removeWalkthrough();
 const observer=new MutationObserver(removeWalkthrough);
 const start=()=>observer.observe(document.body,{childList:true,subtree:true});
 if(document.body)start();else document.addEventListener('DOMContentLoaded',start,{once:true});
 const style=document.createElement('style');
 style.textContent='.museum-tour-hud{display:none!important;visibility:hidden!important;pointer-events:none!important}';
 document.head.appendChild(style);
})();

/* HERO CTA REFINEMENT — clear primary and secondary actions */
(function(){
 const css=document.createElement('style');
 css.textContent=`
  .hero .actions{
   display:flex!important;align-items:center!important;justify-content:flex-start!important;
   flex-wrap:wrap!important;gap:12px!important;margin-top:30px!important;
  }
  .hero .actions a{
   display:inline-flex!important;align-items:center!important;justify-content:center!important;
   min-height:48px!important;padding:0 22px!important;box-sizing:border-box!important;
   border:1px solid #8fd8ff!important;border-radius:2px!important;
   font-size:10px!important;font-weight:850!important;letter-spacing:.11em!important;
   line-height:1.2!important;text-decoration:none!important;white-space:nowrap!important;
   transition:background .22s ease,border-color .22s ease,transform .22s ease,box-shadow .22s ease!important;
  }
  .hero .actions a:first-child{
   color:#06121b!important;background:linear-gradient(110deg,#c5edff,#77cefa)!important;
   box-shadow:0 8px 26px #55bfff22!important;
  }
  .hero .actions a:last-child{
   color:#e7f6ff!important;background:rgba(7,16,25,.55)!important;border-color:#668ba5!important;
  }
  .hero .actions a:hover{transform:translateY(-2px)!important;border-color:#c4edff!important;box-shadow:0 10px 28px #55bfff30!important}
  .hero .actions a:first-child:hover{background:#dcf5ff!important}
  .hero .actions a:last-child:hover{background:#142635!important;color:#fff!important}
  @media(max-width:600px){
   .hero .actions{gap:10px!important}
   .hero .actions a{min-height:46px!important;padding:0 16px!important;font-size:9px!important;letter-spacing:.07em!important}
  }
 `;
 document.head.appendChild(css);
})();

/* CART DRAWER FIX: always restore page scrolling when the bag closes */
(function(){
 const original=window.toggleCart;
 window.toggleCart=function(open){
  const drawer=document.getElementById('drawer');
  if(!drawer){if(typeof original==='function')return original(open);return;}
  const shouldOpen=!!open;
  drawer.classList.toggle('open',shouldOpen);
  document.body.style.overflow=shouldOpen?'hidden':'';
  document.documentElement.style.overflow=shouldOpen?'hidden':'';
  if(!shouldOpen){
   document.body.classList.remove('cart-open');
   document.documentElement.classList.remove('cart-open');
  }else{
   document.body.classList.add('cart-open');
   document.documentElement.classList.add('cart-open');
  }
 };
 const closeIfBackdrop=event=>{
  const drawer=document.getElementById('drawer');
  if(drawer&&event.target===drawer)window.toggleCart(false);
 };
 document.addEventListener('click',closeIfBackdrop);
 document.addEventListener('keydown',event=>{
  if(event.key==='Escape'){
   const drawer=document.getElementById('drawer');
   if(drawer&&drawer.classList.contains('open'))window.toggleCart(false);
  }
 });
 const style=document.createElement('style');
 style.textContent='.cart-open{overscroll-behavior:none}.drawer{touch-action:pan-y}.cartbox{overscroll-behavior:contain}';
 document.head.appendChild(style);
})();


/* NAVIGATION RELIABILITY FIX — SHOP / 3D ATELIER / CUSTOM */
(function(){
 function bindCraftssNavigation(){
  const nav=document.querySelector('.navlinks');
  if(!nav)return;
  const links=[...nav.querySelectorAll('a')];
  const destinations=['#shop','#collections','#custom'];
  const labels=['SHOP','3D ATELIER','CUSTOM'];
  links.slice(0,3).forEach((link,index)=>{
   link.setAttribute('href',destinations[index]);
   link.textContent=labels[index];
   link.removeAttribute('target');
   link.addEventListener('click',function(event){
    const target=document.getElementById(destinations[index].slice(1));
    if(!target)return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const header=document.querySelector('header');
    const offset=(header?header.getBoundingClientRect().height:0)+12;
    const top=window.scrollY+target.getBoundingClientRect().top-offset;
    history.replaceState(null,'',destinations[index]);
    window.scrollTo({top:Math.max(0,top),behavior:'auto'});
   },true);
  });
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bindCraftssNavigation,{once:true});
 else bindCraftssNavigation();
})();


/* HEADER LOGO REFINEMENT */
(function(){
 const style=document.createElement('style');
 style.textContent=`
  header .logo{display:flex;align-items:center;justify-content:center;flex:0 0 auto;line-height:0}
  header .logo img{
   width:112px;height:74px;display:block;object-fit:contain;
   padding:0!important;background:transparent!important;
   filter:invert(1)!important;mix-blend-mode:screen!important;
   transform:scale(1.04);transform-origin:center;
   transition:filter .25s,transform .25s;
  }
  header .logo:hover img{transform:scale(1.09);filter:invert(1) drop-shadow(0 0 8px rgba(105,201,255,.38))!important}
  @media(max-width:800px){header .logo img{width:82px;height:58px}}
 `;
 document.head.appendChild(style);
})();
