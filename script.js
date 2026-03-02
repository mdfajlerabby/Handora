/*
  Handora - demo eCommerce logic
  - Uses localStorage to store products, cart, users, orders
  - Beginner friendly: single file with clear functions
*/

// ---------- Sample product data (seed) ----------
const SAMPLE_PRODUCTS = [
  {id: 'p1', name: 'Wireless Headphones', price: 59.99, category: 'Electronics', description: 'Comfortable wireless headphones with long battery life.', image: 'https://picsum.photos/400/300?random=11'},
  {id: 'p2', name: 'Smart Watch', price: 89.99, category: 'Electronics', description: 'Track activity and notifications on your wrist.', image: 'https://picsum.photos/400/300?random=12'},
  {id: 'p3', name: 'Blue Denim Jacket', price: 49.99, category: 'Fashion', description: 'Classic denim jacket for everyday wear.', image: 'https://picsum.photos/400/300?random=13'},
  {id: 'p4', name: 'Ceramic Vase', price: 24.99, category: 'Home & Kitchen', description: 'Handmade ceramic vase to style your home.', image: 'https://picsum.photos/400/300?random=14'},
  {id: 'p5', name: 'Sunglasses', price: 19.99, category: 'Accessories', description: 'UV-protective stylish sunglasses.', image: 'https://picsum.photos/400/300?random=15'},
  {id: 'p6', name: 'Coffee Maker', price: 79.99, category: 'Home & Kitchen', description: 'Brew fresh coffee every morning.', image: 'https://picsum.photos/400/300?random=16'},
  {id: 'p7', name: 'Portable Phone Charger', price: 29.99, category: 'Electronics', description: '20000mAh portable power bank for all devices.', image: 'https://picsum.photos/400/300?random=17'},
  {id: 'p8', name: 'Leather Wallet', price: 34.99, category: 'Accessories', description: 'Premium leather wallet with RFID protection.', image: 'https://picsum.photos/400/300?random=18'},
  {id: 'p9', name: 'Running Shoes', price: 89.99, category: 'Fashion', description: 'Comfortable athletic running shoes for all terrains.', image: 'https://picsum.photos/400/300?random=19'},
  {id: 'p10', name: 'Yoga Mat', price: 22.99, category: 'Home & Kitchen', description: 'Non-slip yoga mat for workout and meditation.', image: 'https://picsum.photos/400/300?random=20'},
  {id: 'p11', name: 'Bluetooth Speaker', price: 45.99, category: 'Electronics', description: 'Waterproof Bluetooth speaker with 12-hour battery.', image: 'https://picsum.photos/400/300?random=21'},
  {id: 'p12', name: 'Winter Beanie', price: 16.99, category: 'Fashion', description: 'Cozy knit beanie perfect for cold weather.', image: 'https://picsum.photos/400/300?random=22'},
  {id: 'p13', name: 'Desk Lamp', price: 32.99, category: 'Home & Kitchen', description: 'LED desk lamp with adjustable brightness.', image: 'https://picsum.photos/400/300?random=23'},
  {id: 'p14', name: 'Smartband Fitness Tracker', price: 54.99, category: 'Electronics', description: 'Track your fitness goals with advanced sensor.', image: 'https://picsum.photos/400/300?random=24'},
  {id: 'p15', name: 'Cotton T-Shirt Pack', price: 39.99, category: 'Fashion', description: 'Set of 3 comfortable 100% cotton t-shirts.', image: 'https://picsum.photos/400/300?random=25'},
  {id: 'p16', name: 'Stainless Steel Water Bottle', price: 28.99, category: 'Home & Kitchen', description: 'Keep drinks hot or cold for 24 hours.', image: 'https://picsum.photos/400/300?random=26'},
  {id: 'p17', name: 'Wireless Mouse', price: 24.99, category: 'Electronics', description: 'Precision wireless mouse with long battery life.', image: 'https://picsum.photos/400/300?random=27'},
  {id: 'p18', name: 'Casual Canvas Sneakers', price: 64.99, category: 'Fashion', description: 'Stylish and comfortable canvas sneakers.', image: 'https://picsum.photos/400/300?random=28'},
  {id: 'p19', name: 'Kitchen Knife Set', price: 59.99, category: 'Home & Kitchen', description: 'Professional 5-piece stainless steel knife set.', image: 'https://picsum.photos/400/300?random=29'},
  {id: 'p20', name: 'Backpack', price: 74.99, category: 'Accessories', description: 'Durable travel backpack with laptop compartment.', image: 'https://picsum.photos/400/300?random=30'},
  {id: 'p21', name: 'USB-C High-Speed Cable', price: 12.99, category: 'Electronics', description: 'Durable USB-C cable for fast charging and data transfer.', image: 'https://picsum.photos/400/300?random=31'},
  {id: 'p22', name: 'Silk Pillowcase', price: 26.99, category: 'Home & Kitchen', description: 'Luxurious silk pillowcase for better sleep.', image: 'https://picsum.photos/400/300?random=32'},
  {id: 'p23', name: 'Vintage Watch', price: 149.99, category: 'Accessories', description: 'Classic analog watch with elegant design.', image: 'https://picsum.photos/400/300?random=33'},
  {id: 'p24', name: 'Wireless Charging Pad', price: 35.99, category: 'Electronics', description: 'Fast wireless charging pad for all devices.', image: 'https://picsum.photos/400/300?random=34'},
  {id: 'p25', name: 'Linen Shorts', price: 44.99, category: 'Fashion', description: 'Breathable linen shorts for summer comfort.', image: 'https://picsum.photos/400/300?random=35'},
  {id: 'p26', name: 'Non-Stick Cookware Set', price: 89.99, category: 'Home & Kitchen', description: 'Complete 10-piece non-stick cookware set.', image: 'https://picsum.photos/400/300?random=36'}
];

// keys
const KEY_PRODUCTS = 'handora_products';
const KEY_CART = 'handora_cart';
const KEY_USER = 'handora_user';
const KEY_ORDERS = 'handora_orders';
const KEY_SESSION = 'handora_session';
const KEY_PROFILE = 'handora_profile';

// Save sample products to localStorage if not present
function seedProducts(){
  // Always ensure products in localStorage match SAMPLE_PRODUCTS (updates when products are added)
  localStorage.setItem(KEY_PRODUCTS, JSON.stringify(SAMPLE_PRODUCTS));
}

// Utils
function getProducts(){ return JSON.parse(localStorage.getItem(KEY_PRODUCTS) || '[]'); }
function saveProducts(list){ localStorage.setItem(KEY_PRODUCTS, JSON.stringify(list)); }

// Cart functions
function loadCart(){ return JSON.parse(localStorage.getItem(KEY_CART) || '[]'); }
function saveCart(cart){ localStorage.setItem(KEY_CART, JSON.stringify(cart)); updateCartCount(); }
function addToCart(productId, qty = 1){
  const cart = loadCart();
  const existing = cart.find(c=>c.id===productId);
  if(existing){ existing.qty += qty; }
  else cart.push({id: productId, qty});
  saveCart(cart);
}
function removeFromCart(productId){
  const cart = loadCart().filter(c=>c.id!==productId);
  saveCart(cart);
}
function updateQty(productId, qty){
  const cart = loadCart();
  const item = cart.find(c=>c.id===productId);
  if(!item) return;
  item.qty = Math.max(1, qty);
  saveCart(cart);
}
function clearCart(){ localStorage.removeItem(KEY_CART); updateCartCount(); }

function updateCartCount(){
  const count = loadCart().reduce((s,i)=>s+i.qty,0);
  document.querySelectorAll('#cart-count').forEach(el=>el.textContent = count);
}

// Rendering home featured products
function renderFeatured(){
  const container = document.getElementById('product-list');
  if(!container) return;
  const prods = getProducts().slice(0,6);
  container.innerHTML = prods.map(p=>`
    <div class="product-card">
      <a href="product-details.html?id=${p.id}"><img src="${p.image}" alt="${p.name}"></a>
      <h3>${p.name}</h3>
      <p class="muted">${p.category}</p>
      <p><strong>$${p.price.toFixed(2)}</strong></p>
      <div class="product-actions">
        <button class="btn" onclick="addToCart('${p.id}')">Add to Cart</button>
        <button class="btn" onclick="buyNow('${p.id}')">Buy Now</button>
      </div>
    </div>`).join('');
}

// Products page
function renderProductsPage(){
  const grid = document.getElementById('products-grid');
  const filter = document.getElementById('category-filter');
  const search = document.getElementById('search');
  if(!grid) return;
  const params = new URLSearchParams(window.location.search);
  const initialCategory = params.get('category') || 'all';

  const products = getProducts();
  const categories = Array.from(new Set(products.map(p=>p.category)));
  filter.innerHTML = '<option value="all">All</option>' + categories.map(c=>`<option value="${c}">${c}</option>`).join('');
  filter.value = initialCategory;

  function draw(){
    const q = search.value.toLowerCase();
    const cat = filter.value;
    const list = products.filter(p=> (cat==='all' || p.category===cat) && (p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)));
    grid.innerHTML = list.map(p=>`
      <div class="product-card">
        <a href="product-details.html?id=${p.id}"><img src="${p.image}" alt="${p.name}"></a>
        <h3>${p.name}</h3>
        <p class="muted">${p.category}</p>
        <p><strong>$${p.price.toFixed(2)}</strong></p>
        <div class="product-actions">
          <button class="btn" onclick="addToCart('${p.id}')">Add to Cart</button>
          <button class="btn" onclick="buyNow('${p.id}')">Buy Now</button>
        </div>
      </div>`).join('');
  }

  filter.addEventListener('change', draw);
  search.addEventListener('input', draw);
  draw();
}

// Product details page
function renderProductDetails(){
  const el = document.getElementById('product-detail');
  if(!el) return;
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const product = getProducts().find(p=>p.id===id);
  if(!product){ el.innerHTML = '<p>Product not found.</p>'; return; }
  el.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <div>
      <h2>${product.name}</h2>
      <p class="muted">${product.category}</p>
      <p>${product.description}</p>
      <p><strong>$${product.price.toFixed(2)}</strong></p>
      <div class="product-actions">
        <button class="btn" onclick="addToCart('${product.id}')">Add to Cart</button>
        <button class="btn" onclick="buyNow('${product.id}')">Buy Now</button>
      </div>
    </div>`;
}

// Buy Now: set quick-order in localStorage and navigate to checkout
function buyNow(productId){
  localStorage.setItem('handora_buyNow', JSON.stringify({id: productId, qty:1}));
  window.location.href = 'checkout.html';
}

// Cart page rendering
function renderCartPage(){
  const container = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');
  if(!container) return;
  const cart = loadCart();
  const products = getProducts();
  if(cart.length===0){ container.innerHTML = '<p>Your cart is empty.</p>'; totalEl.textContent = '$0.00'; return; }
  let total = 0;
  container.innerHTML = cart.map(item=>{
    const p = products.find(x=>x.id===item.id);
    const subtotal = p.price * item.qty; total += subtotal;
    return `
      <div class="product-card">
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p><strong>$${p.price.toFixed(2)}</strong></p>
        <p>Quantity: <button onclick="changeQty('${p.id}', -1)">-</button> ${item.qty} <button onclick="changeQty('${p.id}', 1)">+</button></p>
        <p><a href="#" onclick="removeFromCart('${p.id}');renderCartPage();return false;">Remove</a></p>
      </div>`;
  }).join('');
  totalEl.textContent = '$' + total.toFixed(2);
}
function changeQty(id, delta){
  const cart = loadCart(); const item = cart.find(i=>i.id===id); if(!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart(cart); renderCartPage();
}

// Checkout handling
function renderCheckout(){
  const form = document.getElementById('checkout-form');
  const summary = document.getElementById('checkout-summary');
  const buyNowItem = JSON.parse(localStorage.getItem('handora_buyNow') || 'null');
  const cart = loadCart();
  const products = getProducts();
  let items = [];
  if(buyNowItem){ items = [{id: buyNowItem.id, qty: buyNowItem.qty}]; }
  else items = cart;
  if(!summary) return;
  if(items.length===0){ summary.innerHTML = '<p>No items to checkout.</p>'; }
  else{
    let total = 0;
    summary.innerHTML = '<h3>Order Summary</h3>' + items.map(i=>{
      const p = products.find(x=>x.id===i.id);
      const sub = p.price * i.qty; total += sub;
      return `<p>${p.name} × ${i.qty} — $${sub.toFixed(2)}</p>`;
    }).join('') + `<p><strong>Total: $${total.toFixed(2)}</strong></p>`;
  }

  if(form) form.addEventListener('submit', function(e){
    e.preventDefault();
    submitOrder(items);
  });
}

function submitOrder(items){
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const address = document.getElementById('address').value.trim();
  const city = document.getElementById('city').value.trim();
  if(!name || !phone || !address || !city){ alert('Please fill all fields'); return; }
  const orders = JSON.parse(localStorage.getItem(KEY_ORDERS) || '[]');
  const id = 'ORD' + Date.now();
  // add simple tracking info
  const tracking = {id: 'TRK' + Math.floor(Math.random()*900000 + 100000), status: 'Pending', history: [{status:'Pending', date: new Date().toISOString()}]};
  const order = {id, name, phone, address, city, items, date: new Date().toISOString(), tracking};
  orders.push(order);
  localStorage.setItem(KEY_ORDERS, JSON.stringify(orders));
  // If it was a buyNow, clear it; else clear cart
  if(localStorage.getItem('handora_buyNow')) localStorage.removeItem('handora_buyNow'); else clearCart();
  document.getElementById('order-success').style.display = 'block';
  document.getElementById('order-id').textContent = 'Your order ID: ' + id;
  // trigger CSV download for this order (Excel-friendly)
  downloadOrderCSV(order);
}

// Auth flows (OTP simulation)
function sendOtp(phone){
  // For demo we use fixed OTP 1234 and save the phone until verify
  localStorage.setItem('handora_tmp_phone', phone);
  alert('Demo OTP sent: 1234');
}
function verifyOtp(otp){
  const phone = localStorage.getItem('handora_tmp_phone');
  if(!phone) return false;
  return otp === '1234';
}
function createAccount(password){
  const phone = localStorage.getItem('handora_tmp_phone');
  if(!phone){ alert('No phone in progress'); return; }
  const users = JSON.parse(localStorage.getItem(KEY_USER) || '[]');
  // default profile object
  const profile = {phone, password, name: '', avatar: ''};
  users.push(profile);
  localStorage.setItem(KEY_USER, JSON.stringify(users));
  localStorage.removeItem('handora_tmp_phone');
  // set session
  localStorage.setItem(KEY_SESSION, JSON.stringify({phone}));
}
function getSession(){ return JSON.parse(localStorage.getItem(KEY_SESSION) || 'null'); }
function logout(){ localStorage.removeItem(KEY_SESSION); window.location.href = 'index.html'; }

// Account page rendering
function renderAccount(){
  const sess = getSession();
  const profile = document.getElementById('profile');
  const ordersEl = document.getElementById('order-list');
  if(!profile) return;
  if(!sess){ profile.innerHTML = '<p>Please login first. <a href="login.html">Login</a></p>'; return; }
  // load profile data for logged-in phone
  const users = JSON.parse(localStorage.getItem(KEY_USER) || '[]');
  const me = users.find(u=>u.phone===sess.phone) || {phone: sess.phone, name:'', avatar:''};
  // fill profile UI fields if present
  const nameEl = document.getElementById('profile-name');
  const phoneEl = document.getElementById('profile-phone');
  const avatarImg = document.getElementById('profile-avatar-img');
  if(nameEl) nameEl.value = me.name || '';
  if(phoneEl) phoneEl.value = me.phone;
  if(avatarImg && me.avatar) avatarImg.src = me.avatar;

  const orders = JSON.parse(localStorage.getItem(KEY_ORDERS) || '[]').filter(o=>o.phone===sess.phone);
  if(ordersEl) ordersEl.innerHTML = orders.length ? orders.map(o=>`<div class="product-card"><p><strong>${o.id}</strong></p><p>${new Date(o.date).toLocaleString()}</p><p>${o.items.length} items</p><p><a href="#" onclick="showOrderTracking('${o.id}');return false;">Track Order</a></p></div>`).join('') : '<p>No orders yet.</p>';
}

// show tracking details (simple inline dialog)
function showOrderTracking(orderId){
  const orders = JSON.parse(localStorage.getItem(KEY_ORDERS) || '[]');
  const o = orders.find(x=>x.id===orderId);
  if(!o){ alert('Order not found'); return; }
  const hist = o.tracking && o.tracking.history ? o.tracking.history : [];
  const msg = [`Order ${o.id} - Tracking ${o.tracking ? o.tracking.id : 'N/A'}`, `Status: ${o.tracking ? o.tracking.status : 'N/A'}`, 'History:'];
  hist.forEach(h=> msg.push(`${h.date} — ${h.status}`));
  alert(msg.join('\n'));
}

// Save profile (name + avatar dataURL stored in users array)
function saveProfile(){
  const sess = getSession(); if(!sess){ alert('Please login first'); return; }
  const name = document.getElementById('profile-name').value.trim();
  const phone = sess.phone;
  const input = document.getElementById('profile-avatar');
  const users = JSON.parse(localStorage.getItem(KEY_USER) || '[]');
  const me = users.find(u=>u.phone===phone) || null;
  function doSave(avatarData){
    if(me){ me.name = name; if(avatarData) me.avatar = avatarData; }
    else users.push({phone, password:'', name, avatar: avatarData || ''});
    localStorage.setItem(KEY_USER, JSON.stringify(users));
    // update UI
    const avatarImg = document.getElementById('profile-avatar-img'); if(avatarImg && me && me.avatar) avatarImg.src = me.avatar;
    alert('Profile saved');
  }
  if(input && input.files && input.files[0]){
    const reader = new FileReader();
    reader.onload = function(e){ doSave(e.target.result); };
    reader.readAsDataURL(input.files[0]);
  } else {
    doSave(null);
  }
}

// Export utilities: build CSV and trigger download
function downloadCSV(filename, rows){
  const csvContent = rows.map(r=>r.map(cell=>`"${String(cell).replace(/"/g,'""')}"`).join(',')).join('\n');
  const blob = new Blob([csvContent], {type: 'text/csv;charset=utf-8;'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
}

function downloadOrderCSV(order){
  const rows = [];
  rows.push(['Order ID','Tracking ID','Name','Phone','Address','City','Date','Item Count','Total']);
  const products = getProducts();
  const total = order.items.reduce((s,it)=>{
    const p = products.find(x=>x.id===it.id); return s + (p ? p.price * it.qty : 0);
  },0);
  rows.push([order.id, order.tracking ? order.tracking.id : '', order.name, order.phone, order.address, order.city, order.date, order.items.length, total.toFixed(2)]);
  rows.push([]);
  rows.push(['Item Name','Qty','Unit Price','Subtotal']);
  order.items.forEach(i=>{
    const p = products.find(x=>x.id===i.id);
    if(p){ rows.push([p.name, i.qty, p.price.toFixed(2), (p.price*i.qty).toFixed(2)]); }
  });
  downloadCSV(order.id + '.csv', rows);
}

function exportAllOrdersCSV(){
  const orders = JSON.parse(localStorage.getItem(KEY_ORDERS) || '[]');
  if(orders.length===0){ alert('No orders to export'); return; }
  const rows = [];
  rows.push(['Order ID','Tracking ID','Name','Phone','Address','City','Date','Item Count','Total']);
  const products = getProducts();
  orders.forEach(order=>{
    const total = order.items.reduce((s,it)=>{
      const p = products.find(x=>x.id===it.id); return s + (p ? p.price * it.qty : 0);
    },0);
    rows.push([order.id, order.tracking ? order.tracking.id : '', order.name, order.phone, order.address, order.city, order.date, order.items.length, total.toFixed(2)]);
  });
  downloadCSV('handora_orders.csv', rows);
}

// Admin functions (demo only)
function renderAdmin(){
  const prodEl = document.getElementById('admin-products');
  const ordersEl = document.getElementById('admin-orders');
  if(!prodEl) return;
  const products = getProducts();
  prodEl.innerHTML = products.map(p=>`<div class="product-card"><h4>${p.name}</h4><p>${p.category}</p><p>$${p.price.toFixed(2)}</p><p><a href="#" onclick="adminDelete('${p.id}');return false;">Delete</a></p></div>`).join('');
  const orders = JSON.parse(localStorage.getItem(KEY_ORDERS) || '[]');
  ordersEl.innerHTML = orders.length ? orders.map(o=>`<div class="product-card"><p><strong>${o.id}</strong></p><p>${o.name} - ${o.phone}</p><p>${o.date}</p></div>`).join('') : '<p>No orders yet.</p>';
}
function adminAdd(){
  const name = document.getElementById('admin-name').value.trim();
  const price = parseFloat(document.getElementById('admin-price').value || 0);
  const category = document.getElementById('admin-category').value.trim();
  const image = document.getElementById('admin-image').value.trim() || 'https://picsum.photos/400/300?random=99';
  const desc = document.getElementById('admin-desc').value.trim();
  if(!name||!category||!price){ alert('Please fill name, category and price'); return; }
  const products = getProducts();
  const id = 'p' + (Date.now());
  products.push({id,name,price,category,description:desc,image});
  saveProducts(products); renderAdmin(); renderFeatured();
}
function adminDelete(id){
  const products = getProducts().filter(p=>p.id!==id); saveProducts(products); renderAdmin(); renderFeatured();
}

// User menu management
let userMenuInitialized = false;

function toggleUserMenu(e){
  e.stopPropagation();
  const dropdown = document.getElementById('user-dropdown');
  if(dropdown) dropdown.style.display = dropdown.style.display === 'none' ? 'block' : 'none';
}
function closeUserMenu(){
  const dropdown = document.getElementById('user-dropdown');
  if(dropdown) dropdown.style.display = 'none';
}
function updateUserMenu(){
  const sess = getSession();
  const accountLink = document.getElementById('account-link');
  const menuBtn = document.getElementById('user-menu-btn');
  const userPhone = document.getElementById('user-phone');
  
  if(sess && sess.phone){
    if(accountLink) accountLink.style.display = 'none';
    if(menuBtn){ 
      menuBtn.style.display = 'block'; 
      menuBtn.textContent = sess.phone.charAt(0).toUpperCase(); 
    }
    if(userPhone) userPhone.textContent = sess.phone;
  } else {
    if(accountLink) accountLink.style.display = 'block';
    if(menuBtn) menuBtn.style.display = 'none';
  }
}

// Modal management functions
function openProfileModal(){
  closeUserMenu();
  const sess = getSession();
  if(!sess) { alert('Please login first'); return; }
  const users = JSON.parse(localStorage.getItem(KEY_USER) || '[]');
  const me = users.find(u=>u.phone===sess.phone) || {phone: sess.phone, name:'', avatar:'', email:''};
  
  document.getElementById('modal-name').value = me.name || '';
  document.getElementById('modal-phone').value = me.phone;
  document.getElementById('modal-email').value = me.email || '';
  document.getElementById('modal-avatar').src = me.avatar || 'https://picsum.photos/80/80?random=5';
  
  document.getElementById('profile-modal').classList.add('show');
}

function closeProfileModal(){
  document.getElementById('profile-modal').classList.remove('show');
}

function openOrdersModal(){
  closeUserMenu();
  const sess = getSession();
  if(!sess) { alert('Please login first'); return; }
  const orders = JSON.parse(localStorage.getItem(KEY_ORDERS) || '[]');
  const userOrders = orders.filter(o=>o.phone===sess.phone);
  
  let html = '';
  if(userOrders.length === 0){
    html = '<p>No orders yet.</p>';
  } else {
    html = userOrders.map(o=>`
      <div class="order-item">
        <strong>Order #${o.id}</strong><br>
        <small>Phone: ${o.phone}</small><br>
        <small>Status: ${o.status || 'Processing'}</small><br>
        <small>Total: $${o.total?.toFixed(2) || '0.00'}</small><br>
        <small>Date: ${new Date(o.date).toLocaleDateString()}</small>
      </div>
    `).join('');
  }
  
  document.getElementById('modal-orders-list').innerHTML = html;
  document.getElementById('orders-modal').classList.add('show');
}

function closeOrdersModal(){
  document.getElementById('orders-modal').classList.remove('show');
}

function saveProfileFromModal(){
  const sess = getSession();
  if(!sess) return;
  
  const users = JSON.parse(localStorage.getItem(KEY_USER) || '[]');
  const idx = users.findIndex(u=>u.phone===sess.phone);
  if(idx === -1) return;
  
  users[idx].name = document.getElementById('modal-name').value;
  users[idx].email = document.getElementById('modal-email').value;
  
  // If avatar was updated, it will be in the tmp avatar from file input
  const avatarImg = document.getElementById('modal-avatar');
  if(avatarImg.src && !avatarImg.src.includes('picsum.photos')){
    users[idx].avatar = avatarImg.src;
  }
  
  localStorage.setItem(KEY_USER, JSON.stringify(users));
  alert('Profile saved!');
  closeProfileModal();
}

// Handle modal backdrop clicks
function initializeModals(){
  const profileModal = document.getElementById('profile-modal');
  const ordersModal = document.getElementById('orders-modal');
  
  if(profileModal){
    profileModal.addEventListener('click', function(e){
      if(e.target === profileModal) closeProfileModal();
    });
  }
  
  if(ordersModal){
    ordersModal.addEventListener('click', function(e){
      if(e.target === ordersModal) closeOrdersModal();
    });
  }
  
  // Avatar file preview in profile modal
  const avatarUpload = document.getElementById('modal-avatar-upload');
  if(avatarUpload){
    avatarUpload.addEventListener('change', function(e){
      const f = e.target.files[0];
      if(!f) return;
      const r = new FileReader();
      r.onload = function(ev){
        document.getElementById('modal-avatar').src = ev.target.result;
      };
      r.readAsDataURL(f);
    });
  }
}

// Page initializer: detect and run appropriate functions
function init(){
  seedProducts(); updateCartCount(); renderFeatured(); renderProductsPage(); renderProductDetails(); renderCartPage(); renderCheckout(); renderAccount(); renderAdmin(); updateUserMenu();

  // User menu interactions - only initialize once per page load
  if(!userMenuInitialized){
    const userMenuBtn = document.getElementById('user-menu-btn');
    const userDropdown = document.getElementById('user-dropdown');
    
    if(userMenuBtn){ 
      userMenuBtn.addEventListener('click', toggleUserMenu); 
    }
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function(e){
      if(userDropdown && !userDropdown.contains(e.target) && userMenuBtn && !userMenuBtn.contains(e.target)){
        closeUserMenu();
      }
    });
    
    userMenuInitialized = true;
  }

  // Wire auth page buttons
  const sendBtn = document.getElementById('send-otp');
  if(sendBtn){ sendBtn.addEventListener('click', ()=>{ const phone = document.getElementById('auth-phone').value.trim(); if(!phone){ alert('Enter phone'); return; } sendOtp(phone); document.getElementById('step-phone').style.display='none'; document.getElementById('step-otp').style.display='block'; }); }
  const verifyBtn = document.getElementById('verify-otp');
  if(verifyBtn){ verifyBtn.addEventListener('click', ()=>{ const otp = document.getElementById('auth-otp').value.trim(); if(verifyOtp(otp)){ document.getElementById('step-otp').style.display='none'; document.getElementById('step-create').style.display='block'; } else alert('Invalid OTP'); }); }
  const createBtn = document.getElementById('create-account');
  if(createBtn){ createBtn.addEventListener('click', ()=>{ const pw = document.getElementById('auth-password').value; if(!pw) { alert('Enter password'); return; } createAccount(pw); document.getElementById('step-create').style.display='none'; document.getElementById('auth-success').style.display='block'; setTimeout(()=>window.location.href='account.html',1000); }); }

  // Admin add
  const aAdd = document.getElementById('admin-add'); if(aAdd) aAdd.addEventListener('click', adminAdd);

  // profile save and avatar preview
  const saveProfileBtn = document.getElementById('save-profile'); if(saveProfileBtn) saveProfileBtn.addEventListener('click', saveProfile);
  const avatarInput = document.getElementById('profile-avatar'); if(avatarInput) avatarInput.addEventListener('change', function(e){ const f = e.target.files[0]; if(!f) return; const r = new FileReader(); r.onload = function(ev){ const img = document.getElementById('profile-avatar-img'); if(img) img.src = ev.target.result; }; r.readAsDataURL(f); });

  // export orders button
  const exportBtn = document.getElementById('export-orders-btn'); if(exportBtn) exportBtn.addEventListener('click', exportAllOrdersCSV);

  // Logout button on account page
  const logoutBtn = document.getElementById('logout'); if(logoutBtn) logoutBtn.addEventListener('click', ()=>{ logout(); });
}

// Theme management
function loadTheme(){
  const theme = localStorage.getItem('handora_theme') || 'light';
  if(theme === 'dark') document.body.classList.add('dark-theme');
  else document.body.classList.remove('dark-theme');
}
function toggleTheme(){
  const isDark = document.body.classList.toggle('dark-theme');
  localStorage.setItem('handora_theme', isDark ? 'dark' : 'light');
}

// expose some functions to window for HTML onclicks
window.addToCart = addToCart;
window.buyNow = buyNow;
window.removeFromCart = removeFromCart;
window.changeQty = changeQty;
window.adminDelete = adminDelete;
window.toggleTheme = toggleTheme;
window.toggleUserMenu = toggleUserMenu;
window.closeUserMenu = closeUserMenu;
window.logout = logout;
window.openProfileModal = openProfileModal;
window.closeProfileModal = closeProfileModal;
window.openOrdersModal = openOrdersModal;
window.closeOrdersModal = closeOrdersModal;
window.saveProfileFromModal = saveProfileFromModal;

document.addEventListener('DOMContentLoaded', function(){
  loadTheme();
  init();
  initializeModals();
});
