// ── Hamburger ──────────────────────────────────
const ham=document.getElementById('ham'),mMenu=document.getElementById('mMenu');
ham.addEventListener('click',()=>{ham.classList.toggle('open');mMenu.classList.toggle('show')});
document.querySelectorAll('.mlink').forEach(l=>l.addEventListener('click',()=>{ham.classList.remove('open');mMenu.classList.remove('show')}));
document.addEventListener('click',e=>{if(!ham.contains(e.target)&&!mMenu.contains(e.target)){ham.classList.remove('open');mMenu.classList.remove('show')}});

// ── Custom Cursor ──────────────────────────────
if(window.matchMedia('(pointer:fine)').matches){
  const c=document.getElementById('cur'),cr=document.getElementById('curR');
  let mx=0,my=0,rx=0,ry=0;
  document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;c.style.left=mx+'px';c.style.top=my+'px'});
  (function loop(){rx+=(mx-rx)*.12;ry+=(my-ry)*.12;cr.style.left=rx+'px';cr.style.top=ry+'px';requestAnimationFrame(loop)})();
  document.querySelectorAll('a,button,.scard,.plat-card,.tc-card,.why-item,.pstep,.faq-q').forEach(el=>{
    el.addEventListener('mouseenter',()=>{c.style.width='5px';c.style.height='5px';c.style.background='var(--orange)';cr.style.width='46px';cr.style.height='46px';cr.style.borderColor='rgba(255,107,53,0.4)'});
    el.addEventListener('mouseleave',()=>{c.style.width='8px';c.style.height='8px';c.style.background='var(--teal)';cr.style.width='34px';cr.style.height='34px';cr.style.borderColor='rgba(0,229,200,0.4)'});
  });
}

// ── Scroll Reveal ──────────────────────────────
const io=new IntersectionObserver(es=>{
  es.forEach((e,i)=>{if(e.isIntersecting)setTimeout(()=>e.target.classList.add('vis'),i*60)})
},{threshold:.08,rootMargin:'0px 0px -30px 0px'});
document.querySelectorAll('.sr,.sl,.sr2').forEach(el=>io.observe(el));

// ── Counter ────────────────────────────────────
const co=new IntersectionObserver(es=>{
  es.forEach(e=>{if(e.isIntersecting){
    const t=+e.target.dataset.cnt;let n=0;
    const s=Math.ceil(t/55),tm=setInterval(()=>{n=Math.min(n+s,t);e.target.textContent=n;if(n>=t)clearInterval(tm)},26);
    co.unobserve(e.target);
  }})
},{threshold:.5});
document.querySelectorAll('[data-cnt]').forEach(c=>co.observe(c));

// ── FAQ ────────────────────────────────────────
document.querySelectorAll('.faq-q').forEach(q=>{
  q.addEventListener('click',()=>{
    const item=q.parentElement;
    const wasOpen=item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i=>i.classList.remove('open'));
    if(!wasOpen)item.classList.add('open');
  });
});

// ── Active nav ─────────────────────────────────
const secs=document.querySelectorAll('section[id]'),navAs=document.querySelectorAll('.nav-links a');
window.addEventListener('scroll',()=>{
  let cur='';secs.forEach(s=>{if(window.scrollY>=s.offsetTop-100)cur=s.id});
  navAs.forEach(a=>{const act=a.getAttribute('href')==='#'+cur;a.style.color=act?'var(--white)':'';a.style.fontWeight=act?'600':''});
},{passive:true});