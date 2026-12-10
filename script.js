const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const pages=$$('.page'),ids=pages.map(p=>p.id),titles=pages.map(p=>p.dataset.title);
let cur=-1,busy=false;
/* Menu + sidebar */
$('#menu').innerHTML=pages.map((p,i)=>`<a href="#${p.id}" data-t="${titles[i]}">${titles[i]}<i></i></a>`).join('');
$('#side').innerHTML=pages.map((p,i)=>`<a href="#${p.id}" style="--k:${i}">${titles[i]}</a>`).join('');
const side=(o)=>{$('#side').classList.toggle('open',o);$('#shade').classList.toggle('show',o)};
$('#menuBtn').onclick=()=>side(true);$('#shade').onclick=()=>side(false);
$$('#menu a,#side a').forEach(a=>a.onclick=e=>{e.preventDefault();side(false);go(ids.indexOf(a.getAttribute('href').slice(1)))});
$$('[data-go]').forEach(b=>b.onclick=()=>go(ids.indexOf(b.dataset.go)));
/* Pager */
pages.forEach((p,i)=>{const d=document.createElement('div');d.className='pager';
 d.innerHTML=(i?`<button class="b" data-a>← ${titles[i-1]}</button>`:'<span></span>')+(i<pages.length-1?`<button class="n" data-a>${titles[i+1]} →</button>`:'');
 p.querySelector('.wrap').appendChild(d);
 d.querySelector('.b')?.addEventListener('click',()=>go(i-1));d.querySelector('.n')?.addEventListener('click',()=>go(i+1));
 p.querySelectorAll('[data-a]').forEach((e,k)=>{if(!e.style.getPropertyValue('--d'))e.style.setProperty('--d',k*90+'ms')});});
/* Page transition: next slides in from right, back from left */
function go(i){
 if(busy||i===cur||i<0||i>=pages.length)return;
 const dir=i>cur?1:-1,old=pages[cur],nw=pages[i],first=cur<0;cur=i;
 $$('#menu a,#side a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+ids[i]));
 history.replaceState(null,'','#'+ids[i]);$('#bar').style.width=(i/(pages.length-1)*100)+'%';
 const enter=()=>{nw.classList.add('active');scrollTo({top:0,behavior:'instant'});
  nw.animate([{opacity:0,transform:`translateX(${dir*90}px)`},{opacity:1,transform:'none'}],{duration:750,easing:'cubic-bezier(.22,1,.36,1)'}).finished.then(()=>busy=false)};
 if(first){enter();return}
 busy=true;
 const a=old.animate([{opacity:1,transform:'none'},{opacity:0,transform:`translateX(${-dir*90}px)`}],{duration:380,easing:'cubic-bezier(.5,0,.75,0)',fill:'forwards'});
 a.finished.then(()=>{a.cancel();old.classList.remove('active');enter()});
}
addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;if(e.key==='ArrowRight')go(cur+1);if(e.key==='ArrowLeft')go(cur-1)});
/* Scroll to navigate: keep scrolling past the bottom -> next page, past the top -> previous page */
const atBottom=()=>scrollY+innerHeight>=document.documentElement.scrollHeight-3,atTop=()=>scrollY<=2;
let acc=0,accT,lock=0;
addEventListener('wheel',e=>{
 if(e.ctrlKey||$('#side').classList.contains('open')||busy||Date.now()<lock)return;
 const d=e.deltaY;if(!d||(d>0&&!atBottom())||(d<0&&!atTop())){acc=0;return}
 acc+=d;clearTimeout(accT);accT=setTimeout(()=>acc=0,300);
 if(Math.abs(acc)>110){const n=acc>0?1:-1;acc=0;lock=Date.now()+1300;go(cur+n)}
},{passive:true});
let tx=0,ty=0;addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;
 if(Math.abs(dx)>80&&Math.abs(dx)>Math.abs(dy)*1.8)go(cur+(dx<0?1:-1));
 else if(Math.abs(dy)>120&&Math.abs(dy)>Math.abs(dx)*1.8){if(dy<0&&atBottom())go(cur+1);else if(dy>0&&atTop()&&cur>0)go(cur-1)}},{passive:true});
addEventListener('hashchange',()=>go(ids.indexOf(location.hash.slice(1))));
/* Tap/click pop (zoom out then in) */
document.addEventListener('touchstart',()=>{},{passive:true});
addEventListener('click',e=>{const t=e.target.closest('.btn,.card,.tag,.ib,.chips button,.pager button,.menu a,.crow,.brand,.stage,.bs .t');if(!t)return;
 t.animate([{transform:'scale(1)'},{transform:'scale(.94)',offset:.3},{transform:'scale(1.07)',offset:.65},{transform:'scale(1)'}],{duration:520,easing:'cubic-bezier(.22,1,.36,1)',composite:'add'})});
/* Theme */
const sun='<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const moon='<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/></svg>';
function theme(t){document.documentElement.dataset.theme=t;$('#theme').innerHTML=t==='dark'?sun:moon;try{localStorage.setItem('theme',t)}catch(e){}}
let st;try{st=localStorage.getItem('theme')}catch(e){}theme(st||'dark');
$('#theme').onclick=()=>theme(document.documentElement.dataset.theme==='dark'?'light':'dark');
/* Aurora */
(function(){
 const cv=$('#au'),ctx=cv.getContext('2d'),root=document.documentElement;
 const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const PAL={
  dark:{op:'lighter',k:1,c:[[22,236,140],[40,214,176],[158,72,244],[236,64,196]]},
  };
 /* bintang */
 [$('#aurora .st.a'),$('#aurora .st.b')].forEach(el=>{const s=[];
  for(let i=0;i<90;i++){const big=Math.random()<.12;
   s.push(`${(Math.random()*100).toFixed(1)}vw ${(Math.random()*72).toFixed(1)}vh 0 ${big?.6:0}px rgba(255,255,255,${(.35+Math.random()*.65).toFixed(2)})`)}
  el.style.boxShadow=s.join(',')});
 let W,H,T=0,pal,spr=[],last=0,raf=0;
 const sm=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
 function sprite(rgb){const s=document.createElement('canvas');s.width=1;s.height=256;
  const g=s.getContext('2d'),gr=g.createLinearGradient(0,0,0,256),c=rgb.join(',');
  gr.addColorStop(0,`rgba(${c},0)`);gr.addColorStop(.5,`rgba(${c},.22)`);gr.addColorStop(.88,`rgba(${c},.9)`);gr.addColorStop(1,`rgba(${c},0)`);
  g.fillStyle=gr;g.fillRect(0,0,1,256);return s}
 const isLight=()=>root.dataset.theme==='light';
 function build(){pal=PAL.dark;spr=pal.c.map(sprite)}
 function size(){const sc=Math.min(.5,960/innerWidth);W=cv.width=Math.ceil(innerWidth*sc);H=cv.height=Math.ceil(innerHeight*sc)}
 /* tirai: dasar gelombang, tinggi, intensitas */
 const CUR=[
  {s:0,base:(u,t)=>H*(.80-.36*Math.sin(Math.PI*Math.pow(u,.85)))+H*(.03*Math.sin(u*9+t*.5)+.02*Math.sin(u*17-t*.8)),len:(u,t)=>H*(.46+.08*Math.sin(u*5+t*.3)),a:u=>sm(0,.07,u)*sm(0,.07,1-u),o:1},
  {s:1,base:(u,t)=>H*(.64-.30*Math.sin(Math.PI*Math.pow(u,1.15)))+H*(.025*Math.sin(u*7-t*.4)+.02*Math.sin(u*14+t*.7)),len:(u,t)=>H*(.34+.06*Math.sin(u*6-t*.4)),a:u=>sm(0,.1,u)*sm(0,.1,1-u),o:.55},
  {s:2,base:(u,t)=>H*(.10+.52*Math.pow(u,1.15))+H*(.03*Math.sin(u*8+t*.45)+.015*Math.sin(u*19-t*.9)),len:(u,t)=>H*(.50+.07*Math.sin(u*4+t*.35)),a:u=>sm(.3,.58,u)*sm(0,.04,1-u),o:.95},
  {s:3,base:(u,t)=>H*(.30+.44*Math.pow(u,1.2))+H*(.03*Math.sin(u*10-t*.5)),len:(u,t)=>H*(.30+.05*Math.sin(u*7+t*.5)),a:u=>sm(.52,.8,u)*sm(0,.04,1-u),o:.6}];
 function draw(t){ctx.clearRect(0,0,W,H);if(isLight())return;ctx.globalCompositeOperation=pal.op;const step=2;
  for(const c of CUR){const sp=spr[c.s],ph=c.s*1.7,pulse=.78+.22*Math.sin(t*.45+ph);
   for(let x=0;x<W;x+=step){const u=x/W,a=c.a(u);if(a<.01)continue;
    const r=Math.max(.12,Math.min(1,.5+.34*Math.sin(x*.55+Math.sin(x*.07+t*.9)*3)+.24*Math.sin(x*.19-t*.6+ph)));
    const y=c.base(u,t),L=c.len(u,t);
    ctx.globalAlpha=Math.min(1,a*r*pulse*c.o*pal.k);
    ctx.drawImage(sp,0,0,1,256,x,y-L,step,L)}}
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}
 function loop(now){raf=requestAnimationFrame(loop);if(now-last<33)return;last=now;T+=.033;draw(T)}
 size();build();cv.style.opacity=isLight()?0:1;
 if(reduce){draw(6)}else raf=requestAnimationFrame(loop);
 let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{size();if(reduce)draw(6)},150)});
 new MutationObserver(()=>{cv.style.opacity=0;setTimeout(()=>{build();if(reduce)draw(6);cv.style.opacity=isLight()?0:1},380)}).observe(root,{attributes:true,attributeFilter:['data-theme']});
})();
/* Awan (tema terang): putih + mendung */
(function(){
 const box=$('#aurora .clouds');let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const TY={w:{top:'#ffffff',shade:'#bfd3ec',op:.96},s:{top:'#a3adbf',shade:'#7a849a',op:.92}};
 let id=0;
 function cloud(type,top,w,dur){
  const T=TY[type],i=id++,n=7+Math.floor(rnd()*4);let c='';
  for(let k=0;k<n;k++){const f=k/(n-1),r=24+46*Math.sin(Math.PI*(.06+.88*f))*(.7+rnd()*.5),cx=40+f*320+(rnd()-.5)*14,cy=118-r*.55;
   c+=`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}"/>`}
  c+='<rect x="48" y="94" width="304" height="36" rx="18"/>';
  const el=document.createElement('div');el.className='cl';
  el.style.cssText=`top:${top}%;width:${w}vw;opacity:${T.op};animation-duration:${dur}s;animation-delay:-${(rnd()*dur).toFixed(1)}s;--x:${(rnd()*70).toFixed(0)}vw`;
  el.innerHTML=`<svg viewBox="0 0 400 160" aria-hidden="true"><defs><filter id="cb${i}" x="-10%" y="-25%" width="120%" height="160%"><feGaussianBlur stdDeviation="3.4"/></filter><g id="cp${i}">${c}</g></defs><g filter="url(#cb${i})"><use href="#cp${i}" fill="${T.shade}" transform="translate(0,${type==='s'?11:8})"/><use href="#cp${i}" fill="${T.top}"/></g></svg>`;
  box.appendChild(el)}
 /* mendung di atas, awan putih menimpa di bawahnya */
 [['s',-2,54,230],['s',6,44,190],['s',15,50,260],['s',24,38,210]].forEach(a=>cloud(...a));
 [['w',9,30,150],['w',21,38,190],['w',33,26,130],['w',46,34,210],['w',60,40,240],['w',72,28,170],['w',82,36,200]].forEach(a=>cloud(...a));
})();
/* Typing */
const roles=['Mahasiswa Teknik Telekomunikasi','Network & Fiber Optic Enthusiast','Web & IoT Developer'];let r=0,c=0,del=false;
(function t(){const w=roles[r];$('#type').textContent=w.slice(0,c);
 if(!del&&c<w.length)c++;else if(!del){del=true;return setTimeout(t,1400)}else if(c>0)c--;else{del=false;r=(r+1)%roles.length}
 setTimeout(t,del?35:80)})();
/* Project filter */
$$('#chips button').forEach(b=>b.onclick=()=>{$$('#chips button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
 let k=0;$$('#pg .pj').forEach(p=>{const show=b.dataset.f==='all'||p.dataset.c===b.dataset.f;p.style.display=show?'':'none';
  if(show){p.style.animation='none';void p.offsetWidth;p.style.animation='';p.style.animationDelay=(k++*80)+'ms'}})});
/* Contact */
$('#send').onclick=()=>{location.href='mailto:ek4.rh3z4gregorius@gmail.com?subject='+encodeURIComponent($('#fs').value||'Salam dari website CV')+'&body='+encodeURIComponent($('#fm').value+'\n\n— '+$('#fn').value)};
$('#yr').textContent=new Date().getFullYear();
const h=ids.indexOf(location.hash.slice(1));go(h>=0?h:0);
