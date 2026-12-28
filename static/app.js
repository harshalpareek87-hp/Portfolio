{
const $=(s,r=document)=>r.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ss=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)};

// The circle menu opens calmly: a dial counts to 100, then only the photo and the name appear, then the menu
const hub=$('#hub'),html=root.style,num=$('#count'),mark=$('.mark');let busy=false;
// places the count, the big name and the photo; the light on the glass ring turns towards the mouse
function place(){const W=innerWidth,H=innerHeight,b=$('.ring',hub),cy=b.offsetTop+b.offsetHeight/2,q=b.offsetWidth/2,S=W<700?1.75:1.25,mh=mark.offsetHeight,cd=q*S,top=Math.max(10,(H-mh-cd*.94)/2);num.style.top=cy+'px';mark.style.top=top+mh/2+'px';html.setProperty('--ps',S);html.setProperty('--py',top+mh+cd*.44-cy+'px')}
addEventListener('resize',()=>{if(!hub.hidden)place()});addEventListener('pointermove',e=>{if(hub.hidden)return;const r=$('.dial').getBoundingClientRect();html.setProperty('--ang',Math.atan2(e.clientY-r.y-r.height/2,e.clientX-r.x-r.width/2)*57.3+90+'deg')});
function openHub(first){if(busy)return;html.overflow='hidden';hub.hidden=false;if(calm){hub.className='';return}
 if(!first){hub.className='out';place();requestAnimationFrame(()=>requestAnimationFrame(()=>hub.className=''));return}
 busy=true;hub.className='prep';html.setProperty('--lit',0);place();document.fonts.ready.then(place);let ready=false;const ok=()=>ready=true;Promise.all([document.fonts.ready,...[...document.images].filter(i=>i.closest('#hero')||i.closest('#hub')).map(i=>i.decode?.().catch(()=>{}))]).then(ok,ok);setTimeout(ok,5000);
 const t0=performance.now();(function f(now){let p=cl((now-t0)/2200);p=p<.5?2*p*p:1-(2-2*p)**2/2;if(!ready)p=Math.min(p,.92);html.setProperty('--lit',p.toFixed(3));html.setProperty('--pc',(p*100).toFixed(1));num.textContent=Math.round(p*100);if(p<1)return requestAnimationFrame(f);hub.className='pop';setTimeout(()=>{busy=false;hub.className=''},1750)})(t0)}
function closeHub(id){if(hub.hidden||busy)return;html.overflow='';root.classList.add('go');const to=$('#'+id);scrollTo({top:id==='hero'?0:to.getBoundingClientRect().top+scrollY-30,behavior:'instant'});if(calm){hub.hidden=true;return}busy=true;hub.className='out';swell();setTimeout(()=>{hub.hidden=true;busy=false},1100)}
if(location.hash.length>1&&document.getElementById(location.hash.slice(1))){hub.hidden=true;root.classList.add('go')}
else setTimeout(()=>openHub(true));

// Sound: an original slow beat made in the browser, only when someone turns it on
const sb=$('#sound');let ac=null,out,echo,timer,beat=0,next=0;
const hz=n=>440*2**((n-69)/12),CH=[[38,57,60,64,65],[34,57,58,62,65],[31,55,58,62,65],[33,55,57,62,64]],PL=[77,null,null,72,null,74,null,null,69,null,null,null,72,null,null,65];
function tone(f,t,len,vol,type='sine',cut=1200,to=out,at=.01){const o=ac.createOscillator(),g=ac.createGain(),l=ac.createBiquadFilter();o.type=type;o.frequency.value=f;l.type='lowpass';l.frequency.value=cut;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+at);g.gain.exponentialRampToValueAtTime(.0008,t+len);o.connect(l).connect(g).connect(to);o.start(t);o.stop(t+len+.05);return o}
let hiss;function noise(t,len,vol,hp){const n=ac.createBufferSource(),g=ac.createGain(),f=ac.createBiquadFilter();n.buffer=hiss;f.type='highpass';f.frequency.value=hp;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0008,t+len);n.connect(f).connect(g).connect(out);n.start(t);n.stop(t+len)}
function step(i,t){const s=i%16,bar=Math.floor(i/16)%8,ch=CH[bar%4],q=60/76/4;
 if(s===0){for(const n of ch.slice(1)){tone(hz(n),t,q*17,.03,'sawtooth',520,out,1.1);tone(hz(n)*1.005,t,q*17,.024,'sawtooth',480,out,1.3)}tone(hz(ch[0]),t,q*9,.2,'sine',300)}
 if(s===10)tone(hz(ch[0]),t,q*5,.15,'sine',300);
 const p=PL[(s+(bar%2?6:0))%16];if(p)tone(hz(p),t,1.5,.05,'triangle',2200,echo);
 if(bar>1){if(s===0||s===7||s===10){const o=tone(110,t,.34,.42,'sine',400);o.frequency.setValueAtTime(110,t);o.frequency.exponentialRampToValueAtTime(42,t+.11)}if(s===4||s===12)noise(t,.2,.085,1500);if(s%2===0)noise(t+(s%4?.02:0),.045,.024,7500)}}
function swell(){if(!ac||sb.getAttribute('aria-pressed')!=='true')return;const t=ac.currentTime;for(const n of[50,57,62,69])tone(hz(n),t,2.6,.06,'triangle',1400,echo,.35)}
function sound(on){sb.setAttribute('aria-pressed',on);sb.setAttribute('aria-label',on?'Turn sound off':'Turn sound on');
 if(on&&!ac){ac=new(window.AudioContext||webkitAudioContext)();out=ac.createGain();out.gain.value=0;out.connect(ac.destination);echo=ac.createGain();const d=ac.createDelay(1),fb=ac.createGain();d.delayTime.value=.592;fb.gain.value=.42;echo.connect(out);echo.connect(d);d.connect(fb).connect(d);d.connect(out);hiss=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const h=hiss.getChannelData(0);for(let i=0;i<h.length;i++)h[i]=Math.random()*2-1}
 if(!ac)return;ac.resume();const n=ac.currentTime;out.gain.cancelScheduledValues(n);out.gain.setValueAtTime(out.gain.value,n);out.gain.linearRampToValueAtTime(on?.7:0,n+(on?1.6:.5));clearInterval(timer);
 if(on){beat=0;next=n+.1;timer=setInterval(()=>{while(next<ac.currentTime+.35){step(beat++,next);next+=60/76/4}},90)}else setTimeout(()=>{if(sb.getAttribute('aria-pressed')==='false')ac.suspend()},700)}
sb.onclick=()=>sound(sb.getAttribute('aria-pressed')!=='true');
let was=false;document.addEventListener('visibilitychange',()=>{if(document.hidden){was=sb.getAttribute('aria-pressed')==='true';if(was)sound(false)}else if(was)sound(true)});
hub.onclick=e=>{const a=e.target.closest('a');if(a){e.preventDefault();closeHub(a.hash.slice(1))}};
addEventListener('wheel',e=>{if(e.deltaY>8)closeHub('hero')},{passive:true});
let ty=0;addEventListener('touchstart',e=>ty=e.touches[0].clientY,{passive:true});addEventListener('touchmove',e=>{if(ty-e.touches[0].clientY>50)closeHub('hero')},{passive:true});
addEventListener('keydown',e=>{if(!hub.hidden&&['Escape','ArrowDown','PageDown'].includes(e.key))closeHub('hero')});
$('#home').onclick=()=>openHub();

// Light that follows the mouse: a soft glow behind the glass and a highlight on it
const beam=$('.beam'),at=[innerWidth/2,innerHeight/2],go=[...at];
if(matchMedia('(hover:hover) and (pointer:fine)').matches){addEventListener('pointermove',e=>{go[0]=e.clientX;go[1]=e.clientY;beam.style.opacity=1;if(calm)beam.style.translate=go[0]+'px '+go[1]+'px';const g=e.target.closest?.('.glass');if(g){const r=g.getBoundingClientRect();g.style.setProperty('--mx',e.clientX-r.left+'px');g.style.setProperty('--my',e.clientY-r.top+'px')}});root.addEventListener('pointerleave',()=>beam.style.opacity=0)}

// One loop drives every scroll effect
const hero=$('#hero'),S=$$('[data-s]');let counted=false;
function count(){if(counted)return;counted=true;const t0=performance.now(),el=$$('[data-n]');(function f(t){const p=cl((t-t0)/1300),e=1-(1-p)**4;for(const x of el)x.textContent=Math.round(x.dataset.n*e).toLocaleString('en-IN');if(p<1)requestAnimationFrame(f)})(t0)}
function frame(){const vh=innerHeight;at[0]+=(go[0]-at[0])*.12;at[1]+=(go[1]-at[1])*.12;beam.style.translate=at[0]+'px '+at[1]+'px';
 root.style.setProperty('--s',cl(scrollY/(root.scrollHeight-vh)).toFixed(4));
 for(const e of S){const b=e.getBoundingClientRect();if(b.bottom>-200&&b.top<vh+200)e.style.setProperty('--p',cl((vh-b.top)/(vh+b.height)).toFixed(4))}
 requestAnimationFrame(frame)}
if(!calm)requestAnimationFrame(frame);
const no=new IntersectionObserver(a=>{if(a[0].isIntersecting){no.disconnect();if(!calm)count()}},{threshold:.35});no.observe($('#numbers'));
const io=new IntersectionObserver(a=>a.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}));$$('.up').forEach(e=>io.observe(e));

// Theme
const tb=$('#theme'),name=()=>tb.setAttribute('aria-label',root.dataset.theme==='dark'?'Switch to light mode':'Switch to dark mode');name();
new MutationObserver(()=>{name();}).observe(root,{attributes:true,attributeFilter:['data-theme']});
tb.onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.hpTheme=root.dataset.theme}catch(e){}};

// Certificates
const dg=$('dialog');$$('[data-img]').forEach(b=>b.onclick=()=>{$('img',dg).src=b.dataset.img;$('.cap',dg).textContent=b.dataset.name||'';dg.showModal()});
}
