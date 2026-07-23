// ==========================================
// SHARED JAVASCRIPT - main.js
// ==========================================

// ── Cart State Manager ──
const CartManager = (() => {
  let cart = JSON.parse(localStorage.getItem('bitenext_cart') || '[]');

  const save = () => localStorage.setItem('bitenext_cart', JSON.stringify(cart));

  const add = (item) => {
    const idx = cart.findIndex(c => c.id === item.id);
    if (idx > -1) cart[idx].qty++;
    else cart.push({ ...item, qty: 1 });
    save();
    updateCartUI();
    showToast(`${item.name} added to cart 🛒`);
  };

  const remove = (id) => {
    const idx = cart.findIndex(c => c.id === id);
    if (idx > -1) {
      if (cart[idx].qty > 1) cart[idx].qty--;
      else cart.splice(idx, 1);
      save();
      updateCartUI();
    }
  };

  const getQty = (id) => { const i = cart.find(c => c.id === id); return i ? i.qty : 0; };
  const getTotal = () => cart.reduce((s, i) => s + i.price * i.qty, 0);
  const getCount = () => cart.reduce((s, i) => s + i.qty, 0);
  const getCart = () => cart;
  const clear = () => { cart = []; save(); updateCartUI(); };

  return { add, remove, getQty, getTotal, getCount, getCart, clear };
})();

// ── Cart UI Update ──
function updateCartUI() {
  const count = CartManager.getCount();
  const total = CartManager.getTotal();

  // Update navbar badge
  document.querySelectorAll('.cart-badge').forEach(b => {
    b.textContent = count;
    b.style.display = count > 0 ? 'flex' : 'none';
  });

  // Update floating cart bar
  const floatEl = document.querySelector('.cart-float');
  if (floatEl) {
    if (count > 0) {
      floatEl.classList.add('visible');
      const info = floatEl.querySelector('.cart-float-info');
      if (info) info.innerHTML = `<strong>${count} item${count > 1 ? 's' : ''} in cart</strong>₹${total.toFixed(0)} total`;
    } else {
      floatEl.classList.remove('visible');
    }
  }
}

// ── Toast Notification ──
function showToast(msg, duration = 2500) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

// ── User State Helpers ──
function getUser() {
  return {
    name: localStorage.getItem('user_name') || 'Rahul Sharma',
    phone: localStorage.getItem('user_phone') || '+91 98765 43210',
    email: localStorage.getItem('user_email') || 'rahul@example.com',
    city: localStorage.getItem('user_city') || 'Delhi NCR'
  };
}

// ── Navbar Injection ──
function injectNavbar(activePage = '') {
  const cartCount = CartManager.getCount();
  const cartBadgeStyle = cartCount > 0 ? 'display:flex' : 'display:none';

  const user = getUser();
  const userInitials = user.name.charAt(0).toUpperCase();
  const activeCity = localStorage.getItem('user_city') || 'Delhi NCR';

  const navHTML = `
  <nav class="navbar">
    <div class="navbar-inner">
      <a href="index.html" class="navbar-logo">
        <img src="logo.png" alt="BiteNext" onerror="this.src='logo.png'">
        <span>BiteNext</span>
      </a>

      <div class="navbar-location" id="locationBtn" onclick="openLocationModal()">
        <span class="loc-icon">📍</span>
        <span class="loc-text" id="currentLocation">${activeCity}</span>
        <span class="loc-arrow">▼</span>
      </div>

      <div class="navbar-search" id="navSearch">
        <span class="search-icon">🔍</span>
        <input type="text" placeholder='Search for restaurants, cuisines or a dish...'
          id="navSearchInput" autocomplete="off"
          onfocus="this.closest('.navbar-search').classList.add('active')"
          onblur="setTimeout(()=>this.closest('.navbar-search').classList.remove('active'),250)"
          oninput="handleNavSearch(this.value)">
        <div class="search-results" id="navSearchResults"></div>
      </div>

      <div class="navbar-links" id="navLinks">
        <a href="index.html" class="${activePage==='home'?'nav-active':''}">🏠 Home</a>
        <a href="restaurants.html" class="${activePage==='restaurants'?'nav-active':''}">🍽️ Restaurants</a>
        <a href="dining.html" class="${activePage==='dining'?'nav-active':''}">🥂 Dining</a>
        <a href="order.html" class="${activePage==='order'?'nav-active':''}">🛵 Order</a>
        <a href="sitemap.html" class="${activePage==='sitemap'?'nav-active':''}">🗺️ Sitemap</a>
      </div>

      <div class="navbar-right">
        <a href="cart.html" class="cart-icon">
          🛒
          <span class="cart-badge" style="${cartBadgeStyle}">${cartCount}</span>
        </a>

        <!-- Profile Dropdown -->
        <div class="nav-profile-container" id="navProfileContainer">
          <div class="nav-avatar" onclick="toggleProfileDropdown(event)">${userInitials}</div>
          <div class="nav-profile-dropdown" id="navProfileDropdown">
            <div class="dropdown-header">
              <div class="dropdown-avatar">${userInitials}</div>
              <div>
                <div class="dropdown-user-name">${user.name}</div>
                <div class="dropdown-user-phone">${user.phone}</div>
              </div>
            </div>
            <div class="dropdown-divider"></div>
            <a href="profile.html" class="dropdown-item">👤 My Profile</a>
            <a href="profile.html?panel=orders" class="dropdown-item">🛵 My Orders</a>
            <a href="profile.html?panel=addresses" class="dropdown-item">📍 Saved Addresses</a>
            <a href="sitemap.html" class="dropdown-item">🗺️ Sitemap Directory</a>
            <div class="dropdown-divider"></div>
            <a href="login.html" class="dropdown-item logout-link" onclick="logoutUser()">🚪 Logout</a>
          </div>
        </div>
      </div>

      <div class="navbar-burger" onclick="document.getElementById('navLinks').classList.toggle('open')">
        <span></span><span></span><span></span>
      </div>
    </div>
  </nav>`;

  const el = document.getElementById('navbar-placeholder');
  if (el) el.innerHTML = navHTML;
}

// ── Footer Injection ──
function injectFooter() {
  const footerHTML = `
  <footer>
    <div class="footer-inner">
      <div class="footer-top">
        <div class="footer-brand">
          <div class="brand-logo">
            <img src="logo.png" alt="BiteNext" onerror="this.src='logo.png'">
            BiteNext
          </div>
          <p>Better food for more people. Discover restaurants, order online, or reserve tables.</p>
          <div class="footer-selectors">
            <select onchange="showToast('Country changed')">
              <option>🇮🇳 India</option>
              <option>🇦🇪 UAE</option>
              <option>🇺🇸 USA</option>
            </select>
            <select onchange="showToast('Language changed')">
              <option>English</option>
              <option>Hindi</option>
              <option>Tamil</option>
            </select>
          </div>
        </div>

        <div class="footer-col">
          <h4>About BiteNext</h4>
          <ul>
            <li><a href="contact.html">Who We Are</a></li>
            <li><a href="contact.html">Blog</a></li>
            <li><a href="contact.html">Work With Us</a></li>
            <li><a href="contact.html">Investor Relations</a></li>
            <li><a href="contact.html">Report Fraud</a></li>
            <li><a href="contact.html">Press Kit</a></li>
            <li><a href="contact.html">Contact Us</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>BiteNext Universe</h4>
          <ul>
            <li><a href="index.html">BiteNext Home</a></li>
            <li><a href="order.html">Online Delivery</a></li>
            <li><a href="dining.html">Dining Out</a></li>
            <li><a href="profile.html">My Profile</a></li>
            <li><a href="sitemap.html">Sitemap Directory</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>For Restaurants</h4>
          <ul>
            <li><a href="contact.html">Partner With Us</a></li>
            <li><a href="contact.html">Apps For You</a></li>
          </ul>
          <h4 style="margin-top:20px">Learn More</h4>
          <ul>
            <li><a href="contact.html">Privacy Policy</a></li>
            <li><a href="contact.html">Security</a></li>
            <li><a href="contact.html">Terms of Service</a></li>
            <li><a href="sitemap.html">Sitemap</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Social Links</h4>
          <div class="footer-social" style="margin-bottom:24px">
            <a href="https://linkedin.com" target="_blank" title="LinkedIn">in</a>
            <a href="https://instagram.com" target="_blank" title="Instagram">📷</a>
            <a href="https://twitter.com" target="_blank" title="Twitter">𝕏</a>
            <a href="https://youtube.com" target="_blank" title="YouTube">▶</a>
            <a href="https://facebook.com" target="_blank" title="Facebook">f</a>
          </div>
          <h4>Download App</h4>
          <div class="footer-apps">
            <a class="app-btn" href="#" onclick="showToast('App download link sent!')">
              <span class="app-icon">▶</span>
              <div><div style="font-size:9px;color:#888">Get it on</div><div style="color:white;font-size:13px;font-weight:600">Google Play</div></div>
            </a>
          </div>
          <div class="footer-apps" style="margin-top:8px">
            <a class="app-btn" href="#" onclick="showToast('App download link sent!')">
              <span class="app-icon">🍎</span>
              <div><div style="font-size:9px;color:#888">Download on the</div><div style="color:white;font-size:13px;font-weight:600">App Store</div></div>
            </a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p class="footer-copyright">By continuing past this page, you agree to our Terms of Service, Cookie Policy, Privacy Policy and Content Policies. All trademarks are properties of their respective owners. 2008-2026 © BiteNext™ Ltd. All rights reserved.</p>
      </div>
    </div>
  </footer>`;

  const el = document.getElementById('footer-placeholder');
  if (el) el.innerHTML = footerHTML;
}

// ── Search Suggestions ──
function handleNavSearch(query) {
  const results = document.getElementById('navSearchResults');
  if (!results) return;
  if (!query.trim()) { results.innerHTML = ''; return; }

  const dataset = typeof RESTAURANTS_DATA !== 'undefined' ? RESTAURANTS_DATA : [];
  const q = query.toLowerCase();
  
  const matches = dataset.filter(r =>
    r.name.toLowerCase().includes(q) ||
    r.cuisine.toLowerCase().includes(q) ||
    r.location.toLowerCase().includes(q)
  );

  results.innerHTML = matches.length
    ? matches.slice(0, 6).map(r => `
      <div class="search-result-item" onclick="window.location='restaurant-detail.html?id=${r.id}'">
        <img src="${r.img}" alt="${r.name}" onerror="this.src='https://via.placeholder.com/40'">
        <div>
          <div class="sri-name">${r.name}</div>
          <div class="sri-sub">${r.cuisine} · ${r.location}</div>
        </div>
      </div>`).join('')
    : `<div class="search-result-item" onclick="window.location='search.html?q=${encodeURIComponent(query)}'"><div class="sri-name">🔍 Search for "${query}"</div></div>`;
}

// ── Location Modal ──
function openLocationModal() {
  const modal = document.createElement('div');
  modal.id = 'locationModal';
  modal.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.5);z-index:9999;display:flex;align-items:center;justify-content:center;';
  
  const cities = typeof CITIES_DATA !== 'undefined' ? CITIES_DATA.slice(0, 9) : ['Delhi NCR','Mumbai','Bengaluru','Hyderabad','Chennai','Kolkata','Pune','Jaipur','Chandigarh'];
  
  modal.innerHTML = `
    <div style="background:white;border-radius:16px;padding:32px;width:420px;max-width:90vw;position:relative">
      <button onclick="document.getElementById('locationModal').remove()" style="position:absolute;top:16px;right:16px;background:none;font-size:20px;color:#999;cursor:pointer">×</button>
      <h3 style="font-size:20px;font-weight:700;margin-bottom:8px">📍 Set your location</h3>
      <p style="color:#696969;font-size:14px;margin-bottom:20px">Find great restaurants near you</p>
      <button onclick="detectLocation()" style="width:100%;padding:14px;background:#E23744;color:white;border:none;border-radius:50px;font-size:15px;font-weight:600;cursor:pointer;margin-bottom:16px">
        📡 Detect my location
      </button>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">
        ${cities.map(city =>
          `<div onclick="setLocation('${city}')" style="padding:10px;border:1.5px solid #e8e8e8;border-radius:8px;text-align:center;font-size:13px;font-weight:500;cursor:pointer;transition:all 0.2s" onmouseover="this.style.borderColor='#E23744';this.style.color='#E23744'" onmouseout="this.style.borderColor='#e8e8e8';this.style.color=''">${city}</div>`
        ).join('')}
      </div>
    </div>`;
  document.body.appendChild(modal);
  modal.addEventListener('click', e => { if (e.target === modal) modal.remove(); });
}

function setLocation(city) {
  localStorage.setItem('user_city', city);
  const locEl = document.getElementById('currentLocation');
  if (locEl) locEl.textContent = city;
  const heroLocEl = document.getElementById('heroLocation');
  if (heroLocEl) heroLocEl.textContent = city;
  const modal = document.getElementById('locationModal');
  if (modal) modal.remove();
  showToast(`📍 Location set to ${city}`);
}

function detectLocation() {
  if (navigator.geolocation) {
    showToast('📡 Detecting your location...');
    navigator.geolocation.getCurrentPosition(
      () => { setLocation('Delhi NCR'); },
      () => { showToast('Could not detect location. Selected Delhi NCR.'); setLocation('Delhi NCR'); }
    );
  } else { showToast('Geolocation not supported.'); }
}

// ── DOM Initialization ──
document.addEventListener('DOMContentLoaded', () => {
  updateCartUI();

  // Reveal animation for list cards
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.card, .restaurant-card, .menu-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    observer.observe(el);
  });
});

// ── Profile Dropdown Helpers ──
function toggleProfileDropdown(event) {
  event.stopPropagation();
  const dropdown = document.getElementById('navProfileDropdown');
  if (dropdown) {
    dropdown.classList.toggle('open');
  }
}

document.addEventListener('click', () => {
  const dropdown = document.getElementById('navProfileDropdown');
  if (dropdown) {
    dropdown.classList.remove('open');
  }
});

function logoutUser() {
  localStorage.setItem('user_name', 'Guest User');
  localStorage.setItem('user_phone', 'None');
  showToast('🚪 Logged out successfully');
}
