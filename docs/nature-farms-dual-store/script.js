const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle?.setAttribute('aria-expanded', 'false');
}));

document.querySelectorAll('.filter').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach(b => b.classList.toggle('active', b === btn));
  document.querySelectorAll('.product').forEach(card => {
    card.hidden = btn.dataset.filter !== 'all' && card.dataset.category !== btn.dataset.filter;
  });
}));

const drawer = document.getElementById('cart-drawer');
const itemsNode = document.getElementById('cart-items');
const countNode = document.getElementById('cart-count');
const totalNode = document.getElementById('cart-total');
let cart = [];
function openCart(){drawer.classList.add('open');drawer.setAttribute('aria-hidden','false')}
function closeCart(){drawer.classList.remove('open');drawer.setAttribute('aria-hidden','true')}
document.getElementById('cart-open').addEventListener('click',openCart);
document.getElementById('cart-close').addEventListener('click',closeCart);
document.getElementById('cart-x').addEventListener('click',closeCart);
function renderCart(){
  const count = cart.reduce((n,item)=>n+item.qty,0);
  const total = cart.reduce((n,item)=>n+item.price*item.qty,0);
  countNode.textContent = count;
  totalNode.textContent = '$'+total.toFixed(2);
  if(!cart.length){itemsNode.innerHTML='<p class="empty-cart">Your basket is waiting for something good.</p>';return;}
  itemsNode.innerHTML = cart.map((item,i)=>`<div class="cart-line"><div><strong>${item.name}</strong><span>Qty ${item.qty} · $${item.price.toFixed(2)}</span></div><div><strong>$${(item.price*item.qty).toFixed(2)}</strong><button data-remove="${i}">Remove</button></div></div>`).join('');
  itemsNode.querySelectorAll('[data-remove]').forEach(btn=>btn.addEventListener('click',()=>{cart.splice(Number(btn.dataset.remove),1);renderCart()}));
}
document.querySelectorAll('.add-cart').forEach(btn=>btn.addEventListener('click',()=>{
  const name=btn.dataset.name, price=Number(btn.dataset.price);
  const found=cart.find(item=>item.name===name);
  if(found) found.qty++; else cart.push({name,price,qty:1});
  renderCart();openCart();
}));
document.querySelectorAll('.quote-product').forEach(btn=>btn.addEventListener('click',()=>{
  const interest=document.querySelector('select[name="interest"]');
  if(interest) interest.value='Fresh berries';
  const message=document.querySelector('textarea[name="message"]');
  if(message) message.value=`Please let me know current availability and pricing for ${btn.dataset.product}.`;
  document.getElementById('inquiry').scrollIntoView({behavior:'smooth'});
}));
document.getElementById('basket-enquire').addEventListener('click',closeCart);

document.getElementById('inquiry-form').addEventListener('submit',event=>{
  event.preventDefault();
  document.getElementById('form-status').textContent='Thank you! This demo form is ready to connect to the Nature Farms email or CRM before launch.';
});
