const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
if(toggle&&nav){
  toggle.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
    toggle.textContent=open?'×':'☰';
  });
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded','false');
    toggle.textContent='☰';
  }));
}
const year=document.getElementById('year');
if(year) year.textContent=new Date().getFullYear();

// Accessible manual review slider. It intentionally does not auto-advance.
const cards=[...document.querySelectorAll('.review-card')];
const dots=[...document.querySelectorAll('.review-dot')];
let reviewIndex=0;
function showReview(index){
  if(!cards.length) return;
  reviewIndex=(index+cards.length)%cards.length;
  cards.forEach((card,i)=>{
    const active=i===reviewIndex;
    card.classList.toggle('is-active',active);
    card.setAttribute('aria-hidden',String(!active));
  });
  dots.forEach((dot,i)=>{
    const active=i===reviewIndex;
    dot.classList.toggle('is-active',active);
    dot.setAttribute('aria-pressed',String(active));
  });
}
dots.forEach((dot,i)=>dot.addEventListener('click',()=>showReview(i)));
document.querySelector('.review-prev')?.addEventListener('click',()=>showReview(reviewIndex-1));
document.querySelector('.review-next')?.addEventListener('click',()=>showReview(reviewIndex+1));
