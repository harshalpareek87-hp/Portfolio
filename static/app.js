{
const $=(s,r=document)=>r.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));

// Opening: CSS plays it, this lets people skip it
const intro=$('#intro');$('button',intro).onclick=()=>{intro.hidden=true;root.style.setProperty('--d','0s')};setTimeout(()=>intro.hidden=true,4500);

// Words that fill in as you read
const say=$('.say'),words=say.textContent.trim().split(/\s+/);say.style.setProperty('--n',words.length);
say.replaceChildren(...words.flatMap((w,i)=>{const s=document.createElement('span');s.textContent=w;s.style.setProperty('--i',i);return[s,' ']}));

// One loop drives every scroll effect
const hero=$('#hero'),S=$$('[data-s]');let counted=false;
function count(){if(counted)return;counted=true;const t0=performance.now(),el=$$('[data-n]');(function f(t){const p=cl((t-t0)/1300),e=1-(1-p)**4;for(const x of el)x.textContent=Math.round(x.dataset.n*e).toLocaleString('en-IN');if(p<1)requestAnimationFrame(f)})(t0)}
function frame(){const vh=innerHeight;
 const x=cl(scrollY/(vh*.78));hero.style.setProperty('--x',(x*x).toFixed(4));
 for(const e of S){const b=e.getBoundingClientRect();if(b.bottom>-200&&b.top<vh+200)e.style.setProperty('--p',cl((vh-b.top)/(vh+b.height)).toFixed(4))}
 requestAnimationFrame(frame)}
if(!calm)requestAnimationFrame(frame);
const no=new IntersectionObserver(a=>{if(a[0].isIntersecting){no.disconnect();if(!calm)count()}},{threshold:.35});no.observe($('#numbers'));
const io=new IntersectionObserver(a=>a.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}));$$('.up').forEach(e=>io.observe(e));

// Theme
const tb=$('#theme'),name=()=>tb.textContent=root.dataset.theme==='dark'?'Light mode':'Dark mode';name();
new MutationObserver(()=>{name();}).observe(root,{attributes:true,attributeFilter:['data-theme']});
tb.onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.hpTheme=root.dataset.theme}catch(e){}};

// Certificates
const dg=$('dialog');$$('[data-img]').forEach(b=>b.onclick=()=>{$('img',dg).src=b.dataset.img;dg.showModal()});
$('#copy').onclick=async e=>{let ok=true;try{await navigator.clipboard.writeText($('#mail').textContent)}catch(x){ok=false;getSelection().selectAllChildren($('#mail'))}e.target.textContent=ok?'Copied':'Selected, press copy'};
}
