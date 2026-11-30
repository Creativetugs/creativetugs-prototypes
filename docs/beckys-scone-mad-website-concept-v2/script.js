const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
toggle.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded',String(open));
  toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded','false');
}));
document.querySelectorAll('.filter-btn').forEach(button=>{
  button.addEventListener('click',()=>{
    const filter=button.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach(item=>{
      const active=item===button;
      item.classList.toggle('active',active);
      item.setAttribute('aria-pressed',String(active));
    });
    document.querySelectorAll('.product-card').forEach(card=>{
      card.hidden=filter!=='all' && card.dataset.category!==filter;
    });
  });
});
document.getElementById('year').textContent=new Date().getFullYear();
