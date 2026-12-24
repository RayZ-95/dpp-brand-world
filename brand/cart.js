(() => {
'use strict';
const KEY = 'dpp-study-cart';
const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money = n => '$' + n.toLocaleString('en-US');
const priceOf = text => Number(String(text).replace(/[^0-9.]/g, '')) || 0;

function readCart(){
 try {
  const raw = JSON.parse(localStorage.getItem(KEY) || '[]');
  return Array.isArray(raw) ? raw.filter(x => x && x.id && x.size) : [];
 } catch { return []; }
}
function writeCart(items){
 try { localStorage.setItem(KEY, JSON.stringify(items)); } catch {}
 renderCart();
}
function countOf(items){ return items.reduce((n, x) => n + x.qty, 0); }
function totalOf(items){ return items.reduce((n, x) => n + priceOf(x.price) * x.qty, 0); }

const header = document.querySelector('.top');
if (header && !document.getElementById('cartOpen')) {
 const btn = document.createElement('button');
 btn.type = 'button';
 btn.id = 'cartOpen';
 btn.className = 'cart-open';
 btn.innerHTML = 'Cart <span id="cartCount">0</span>';
 header.appendChild(btn);
}

const shell = document.createElement('div');
shell.innerHTML = `
 <div class="cart-layer" id="cartLayer" hidden>
  <button type="button" class="cart-scrim" data-cart-close aria-label="Close cart"></button>
  <aside class="cart-panel" role="dialog" aria-labelledby="cartTitle">
   <div class="cart-head"><h2 id="cartTitle">Cart</h2><button type="button" class="cart-close" data-cart-close aria-label="Close cart">×</button></div>
   <p class="cart-note">Study prototype. Nothing is charged and nothing is shipped.</p>
   <div id="cartBody"></div>
  </aside>
 </div>
 <div class="buy-layer" id="buyLayer" hidden>
  <button type="button" class="cart-scrim" data-buy-close aria-label="Close"></button>
  <div class="buy-dialog" role="dialog" aria-labelledby="buyTitle">
   <h2 id="buyTitle">Confirm</h2>
   <div id="buyBody"></div>
  </div>
 </div>
 <div class="cart-toast" id="cartToast" role="status" hidden></div>`;
document.body.appendChild(shell);

const layer = document.getElementById('cartLayer');
const buyLayer = document.getElementById('buyLayer');
let toastTimer;
function toast(message){
 const el = document.getElementById('cartToast');
 el.textContent = message;
 el.hidden = false;
 clearTimeout(toastTimer);
 toastTimer = setTimeout(() => { el.hidden = true; }, 2400);
}
function openCart(){ layer.hidden = false; renderCart(); }
function closeCart(){ layer.hidden = true; }
function closeBuy(){ buyLayer.hidden = true; }

function renderCart(){
 const items = readCart();
 const count = document.getElementById('cartCount');
 if (count) count.textContent = String(countOf(items));
 const body = document.getElementById('cartBody');
 if (!items.length) {
  body.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
  return;
 }
 body.innerHTML = items.map((item, i) => `
  <article class="cart-item">
   <img src="${esc(item.image)}" alt="">
   <div>
    <strong>${esc(item.name)}</strong>
    <small>Size ${esc(item.size)} · ${esc(item.price)}</small>
    <div class="cart-qty">
     <button type="button" data-qty="${i}" data-delta="-1" aria-label="Decrease quantity">−</button>
     <span>${item.qty}</span>
     <button type="button" data-qty="${i}" data-delta="1" aria-label="Increase quantity">+</button>
     <button type="button" class="cart-remove" data-remove="${i}">Remove</button>
    </div>
   </div>
  </article>`).join('') + `
  <div class="cart-total"><span>Total</span><strong>${money(totalOf(items))}</strong></div>
  <button type="button" class="buy-solid" id="cartCheckout">Checkout</button>`;
}

function addItem(item){
 const items = readCart();
 const found = items.find(x => x.id === item.id && x.size === item.size);
 if (found) found.qty += 1;
 else items.push({...item, qty: 1});
 writeCart(items);
}

function selectedSize(){
 const on = document.querySelector('[data-size].selected');
 return on ? on.dataset.size : '';
}

const host = document.getElementById('dpp');
const product = host && window.brandProducts ? window.brandProducts[host.dataset.id] : null;
if (product) {
 const image = document.querySelector('.detail img')?.getAttribute('src') || '';
 const box = document.createElement('div');
 box.className = 'buy-box';
 box.innerHTML = `
  <p class="buy-label">Size</p>
  <div class="size-row" role="group" aria-label="Choose size">${product.sizes.map(size => `<button type="button" class="size-chip" data-size="${esc(size)}">${esc(size)}</button>`).join('')}</div>
  <div class="buy-actions">
   <button type="button" class="buy-solid" id="buyNow">Buy now</button>
   <button type="button" class="buy-ghost" id="addCart">Add to cart</button>
  </div>
  <p class="buy-note">Study prototype. You can click these buttons. No payment is taken.</p>`;
 document.querySelector('.ask')?.after(box);

 box.addEventListener('click', e => {
  const chip = e.target.closest('[data-size]');
  if (chip) {
   box.querySelectorAll('[data-size]').forEach(b => b.classList.toggle('selected', b === chip));
   return;
  }
 });
 const current = () => ({
  id: host.dataset.id,
  name: product.name,
  price: product.price,
  image,
  size: selectedSize()
 });
 document.getElementById('addCart').onclick = () => {
  const item = current();
  if (!item.size) { toast('Choose a size first.'); return; }
  addItem(item);
  toast('Added to cart.');
 };
 document.getElementById('buyNow').onclick = () => {
  const item = current();
  if (!item.size) { toast('Choose a size first.'); return; }
  document.getElementById('buyTitle').textContent = 'Confirm purchase';
  document.getElementById('buyBody').innerHTML = `
   <p>${esc(item.name)}</p>
   <p>Size ${esc(item.size)} · ${esc(item.price)}</p>
   <p class="cart-note">Study prototype. Confirming does not charge a card or place a real order.</p>
   <div class="buy-actions"><button type="button" class="buy-solid" id="buyConfirm">Confirm</button><button type="button" class="buy-ghost" data-buy-close>Cancel</button></div>`;
  buyLayer.hidden = false;
  document.getElementById('buyConfirm').onclick = () => {
   closeBuy();
   toast('Purchase recorded for this study. No payment was taken.');
  };
 };
}

document.getElementById('cartOpen')?.addEventListener('click', openCart);
document.addEventListener('click', e => {
 if (e.target.closest('[data-cart-close]')) closeCart();
 if (e.target.closest('[data-buy-close]')) closeBuy();
 const qty = e.target.closest('[data-qty]');
 if (qty) {
  const items = readCart();
  const i = Number(qty.dataset.qty);
  if (!items[i]) return;
  items[i].qty += Number(qty.dataset.delta);
  writeCart(items.filter(x => x.qty > 0));
 }
 const remove = e.target.closest('[data-remove]');
 if (remove) {
  const items = readCart();
  items.splice(Number(remove.dataset.remove), 1);
  writeCart(items);
 }
 if (e.target.closest('#cartCheckout')) {
  const items = readCart();
  if (!items.length) return;
  document.getElementById('buyTitle').textContent = 'Confirm checkout';
  document.getElementById('buyBody').innerHTML = `
   <p>${countOf(items)} item${countOf(items) === 1 ? '' : 's'} · ${money(totalOf(items))}</p>
   <p class="cart-note">Study prototype. Confirming does not charge a card or place a real order.</p>
   <div class="buy-actions"><button type="button" class="buy-solid" id="checkoutConfirm">Confirm</button><button type="button" class="buy-ghost" data-buy-close>Cancel</button></div>`;
  buyLayer.hidden = false;
  document.getElementById('checkoutConfirm').onclick = () => {
   writeCart([]);
   closeBuy();
   closeCart();
   toast('Checkout recorded for this study. No payment was taken.');
  };
 }
});
renderCart();
})();
