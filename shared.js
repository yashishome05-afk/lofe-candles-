/* ============================================
   LOFE CANDLES - SHARED JAVASCRIPT
   Navigation, Cart, Animations, Utilities
   ============================================ */

// ---- API Base URL ----
const API_BASE = 'http://localhost:3000/api';

// ============================================
// CART MANAGEMENT (localStorage)
// ============================================
const Cart = {
    getItems() {
        return JSON.parse(localStorage.getItem('lofe_cart') || '[]');
    },
    saveItems(items) {
        localStorage.setItem('lofe_cart', JSON.stringify(items));
        this.updateBadge();
    },
    addItem(productId, qty = 1) {
        const items = this.getItems();
        const existing = items.find(i => i.id === productId);
        if (existing) {
            existing.qty += qty;
        } else {
            items.push({ id: productId, qty });
        }
        this.saveItems(items);
        showToast('Added to cart ✨');
    },
    removeItem(productId) {
        const items = this.getItems().filter(i => i.id !== productId);
        this.saveItems(items);
    },
    updateQty(productId, qty) {
        const items = this.getItems();
        const item = items.find(i => i.id === productId);
        if (item) {
            item.qty = Math.max(1, qty);
            this.saveItems(items);
        }
    },
    getTotal() {
        const items = this.getItems();
        return items.reduce((total, item) => {
            const product = PRODUCTS.find(p => p.id === item.id);
            return total + (product ? product.price * item.qty : 0);
        }, 0);
    },
    getCount() {
        return this.getItems().reduce((sum, i) => sum + i.qty, 0);
    },
    clear() {
        localStorage.removeItem('lofe_cart');
        this.updateBadge();
    },
    updateBadge() {
        const badges = document.querySelectorAll('.cart-badge');
        const count = this.getCount();
        badges.forEach(badge => {
            badge.textContent = count;
            badge.style.display = count > 0 ? 'flex' : 'none';
        });
    }
};

// ============================================
// WISHLIST MANAGEMENT
// ============================================
const Wishlist = {
    getItems() {
        return JSON.parse(localStorage.getItem('lofe_wishlist') || '[]');
    },
    toggle(productId) {
        let items = this.getItems();
        if (items.includes(productId)) {
            items = items.filter(id => id !== productId);
            showToast('Removed from wishlist');
        } else {
            items.push(productId);
            showToast('Added to wishlist 💛');
        }
        localStorage.setItem('lofe_wishlist', JSON.stringify(items));
    },
    has(productId) {
        return this.getItems().includes(productId);
    }
};

// ============================================
// AUTH MANAGEMENT
// ============================================
const Auth = {
    getUser() {
        return JSON.parse(localStorage.getItem('lofe_user') || 'null');
    },
    setUser(user) {
        localStorage.setItem('lofe_user', JSON.stringify(user));
    },
    getToken() {
        return localStorage.getItem('lofe_token') || null;
    },
    setToken(token) {
        localStorage.setItem('lofe_token', token);
    },
    logout() {
        localStorage.removeItem('lofe_user');
        localStorage.removeItem('lofe_token');
        window.location.href = 'login.html';
    },
    isLoggedIn() {
        return !!this.getToken();
    }
};

// ============================================
// TOAST NOTIFICATION
// ============================================
function showToast(message, duration = 3000) {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    requestAnimationFrame(() => {
        toast.classList.add('show');
    });
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, duration);
}

// ============================================
// SCROLL ANIMATIONS (IntersectionObserver)
// ============================================
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.animate-on-scroll, .animate-slide-left, .animate-slide-right, .animate-scale-in').forEach(el => {
        observer.observe(el);
    });
}

// ============================================
// PAGE TRANSITION
// ============================================
function navigateTo(url) {
    let overlay = document.querySelector('.page-transition-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'page-transition-overlay';
        document.body.appendChild(overlay);
    }
    overlay.classList.add('active');
    setTimeout(() => {
        window.location.href = url;
    }, 400);
}

// Intercept internal links
function initPageTransitions() {
    document.querySelectorAll('a[href]').forEach(link => {
        const href = link.getAttribute('href');
        if (href && href.endsWith('.html') && !href.startsWith('http')) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                navigateTo(href);
            });
        }
    });
}

// ============================================
// MOBILE MENU
// ============================================
function initMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    const overlay = document.getElementById('mobile-menu-overlay');
    if (!menuBtn || !menu) return;

    menuBtn.addEventListener('click', () => {
        menu.classList.toggle('active');
        if (overlay) overlay.classList.toggle('active');
    });
    if (overlay) {
        overlay.addEventListener('click', () => {
            menu.classList.remove('active');
            overlay.classList.remove('active');
        });
    }
}

// ============================================
// SEARCH
// ============================================
function initSearch() {
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');
    if (!searchInput || !searchResults) return;

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (query.length < 2) {
            searchResults.classList.add('hidden');
            return;
        }
        const results = PRODUCTS.filter(p =>
            p.name.toLowerCase().includes(query) ||
            p.scent.toLowerCase().includes(query) ||
            p.mood.toLowerCase().includes(query)
        );
        if (results.length > 0) {
            searchResults.innerHTML = results.map(p => `
                <a href="productdetails.html?id=${p.id}" class="flex items-center gap-4 p-3 hover:bg-surface-container-low rounded-lg transition-colors">
                    <img src="${p.image}" alt="${p.name}" class="w-12 h-12 object-cover rounded-lg">
                    <div>
                        <p class="font-headline text-sm text-on-surface">${p.name}</p>
                        <p class="text-xs text-outline">${p.scent} — $${p.price.toFixed(2)}</p>
                    </div>
                </a>
            `).join('');
            searchResults.classList.remove('hidden');
        } else {
            searchResults.innerHTML = '<p class="p-4 text-outline text-sm">No candles found</p>';
            searchResults.classList.remove('hidden');
        }
    });

    document.addEventListener('click', (e) => {
        if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
            searchResults.classList.add('hidden');
        }
    });
}

// ============================================
// NAV COMPONENT BUILDER
// ============================================
function getNavHTML(activePage = '') {
    const user = Auth.getUser();
    const cartCount = Cart.getCount();
    return `
    <nav class="fixed top-0 w-full flex justify-between items-center px-8 py-6 max-w-full bg-orange-50/80 dark:bg-stone-950/80 backdrop-blur-xl z-50 shadow-[0_20px_40px_rgba(138,79,55,0.06)]" id="main-nav">
        <div class="flex items-center gap-12">
            <a class="text-2xl font-serif italic text-orange-900 dark:text-orange-100" href="index.html">Lofe Candles</a>
            <div class="hidden md:flex gap-8 items-center">
                <a class="${activePage === 'shop' ? 'text-orange-900 dark:text-orange-200 border-b-2 border-orange-800/30' : 'text-orange-800/60 dark:text-stone-400 hover:text-orange-700'} pb-1 font-label text-sm tracking-widest uppercase transition-colors duration-300" href="shop.html">Shop</a>
                <a class="${activePage === 'about' ? 'text-orange-900 dark:text-orange-200 border-b-2 border-orange-800/30' : 'text-orange-800/60 dark:text-stone-400 hover:text-orange-700'} pb-1 font-label text-sm tracking-widest uppercase transition-colors duration-300" href="about.html">About</a>
                <a class="${activePage === 'contact' ? 'text-orange-900 dark:text-orange-200 border-b-2 border-orange-800/30' : 'text-orange-800/60 dark:text-stone-400 hover:text-orange-700'} pb-1 font-label text-sm tracking-widest uppercase transition-colors duration-300" href="contact.html">Contact</a>
                <a class="${activePage === 'tracking' ? 'text-orange-900 dark:text-orange-200 border-b-2 border-orange-800/30' : 'text-orange-800/60 dark:text-stone-400 hover:text-orange-700'} pb-1 font-label text-sm tracking-widest uppercase transition-colors duration-300" href="tracking.html">Track Order</a>
            </div>
        </div>
        <div class="flex items-center gap-6">
            <div class="hidden lg:flex items-center bg-surface-container-low px-4 py-1.5 rounded-full relative">
                <span class="material-symbols-outlined text-outline text-sm">search</span>
                <input id="search-input" class="bg-transparent border-none focus:ring-0 text-xs font-label w-40 text-on-surface-variant" placeholder="Search our scents..." type="text" />
                <div id="search-results" class="hidden absolute top-full left-0 right-0 mt-2 bg-surface-container-lowest rounded-xl shadow-xl border border-outline-variant/10 max-h-64 overflow-y-auto z-[999]"></div>
            </div>
            <a href="cart.html" class="text-orange-900 dark:text-orange-200 hover:scale-95 duration-200 relative">
                <span class="material-symbols-outlined">shopping_bag</span>
                <span class="cart-badge" style="display:${cartCount > 0 ? 'flex' : 'none'}">${cartCount}</span>
            </a>
            <a href="${user ? '#' : 'login.html'}" class="text-orange-900 dark:text-orange-200 hover:scale-95 duration-200" ${user ? 'onclick="Auth.logout(); return false;"' : ''}>
                <span class="material-symbols-outlined">${user ? 'logout' : 'person'}</span>
            </a>
            <button id="mobile-menu-btn" class="md:hidden text-orange-900 dark:text-orange-200">
                <span class="material-symbols-outlined">menu</span>
            </button>
        </div>
    </nav>
    <div id="mobile-menu-overlay" class="mobile-menu-overlay"></div>
    <div id="mobile-menu" class="mobile-menu">
        <div class="flex justify-between items-center mb-8">
            <span class="text-xl font-serif italic text-orange-900">Lofe</span>
            <button onclick="document.getElementById('mobile-menu').classList.remove('active');document.getElementById('mobile-menu-overlay').classList.remove('active');">
                <span class="material-symbols-outlined text-orange-900">close</span>
            </button>
        </div>
        <div class="flex flex-col gap-6">
            <a href="index.html" class="font-label text-sm tracking-widest uppercase text-orange-900 hover:text-orange-700">Home</a>
            <a href="shop.html" class="font-label text-sm tracking-widest uppercase text-orange-900 hover:text-orange-700">Shop</a>
            <a href="about.html" class="font-label text-sm tracking-widest uppercase text-orange-900 hover:text-orange-700">About</a>
            <a href="contact.html" class="font-label text-sm tracking-widest uppercase text-orange-900 hover:text-orange-700">Contact</a>
            <a href="cart.html" class="font-label text-sm tracking-widest uppercase text-orange-900 hover:text-orange-700">Cart</a>
            <a href="tracking.html" class="font-label text-sm tracking-widest uppercase text-orange-900 hover:text-orange-700">Track Order</a>
            <a href="login.html" class="font-label text-sm tracking-widest uppercase text-orange-900 hover:text-orange-700">Login / Signup</a>
        </div>
    </div>
    `;
}

// ============================================
// FOOTER COMPONENT BUILDER
// ============================================
function getFooterHTML() {
    return `
    <footer class="w-full py-16 px-12 grid grid-cols-1 md:grid-cols-4 gap-12 bg-stone-100 dark:bg-stone-900 rounded-t-[2rem] mt-20">
        <div class="space-y-6">
            <a class="text-xl font-serif text-orange-900 dark:text-orange-100" href="index.html">Lofe Candles</a>
            <p class="text-xs font-label tracking-widest uppercase text-orange-800/70">© 2024 Lofe Candles. Crafted for the Ethereal Atelier.</p>
            <div class="flex gap-4">
                <span class="material-symbols-outlined text-orange-900/40 hover:text-orange-900 cursor-pointer">local_post_office</span>
                <span class="material-symbols-outlined text-orange-900/40 hover:text-orange-900 cursor-pointer">nest_eco_leaf</span>
                <span class="material-symbols-outlined text-orange-900/40 hover:text-orange-900 cursor-pointer">public</span>
            </div>
        </div>
        <div class="space-y-4">
            <h4 class="font-headline text-orange-900 dark:text-orange-200 text-sm tracking-widest uppercase">Collections</h4>
            <ul class="space-y-3">
                <li><a class="text-xs font-label tracking-widest uppercase text-orange-800/70 hover:underline decoration-orange-300 underline-offset-4 transition-all" href="shop.html">All Candles</a></li>
                <li><a class="text-xs font-label tracking-widest uppercase text-orange-800/70 hover:underline decoration-orange-300 underline-offset-4 transition-all" href="shop.html?category=scented">Scented</a></li>
                <li><a class="text-xs font-label tracking-widest uppercase text-orange-800/70 hover:underline decoration-orange-300 underline-offset-4 transition-all" href="shop.html?category=gift">Gift Sets</a></li>
                <li><a class="text-xs font-label tracking-widest uppercase text-orange-800/70 hover:underline decoration-orange-300 underline-offset-4 transition-all" href="shop.html?category=decorative">Decorative</a></li>
            </ul>
        </div>
        <div class="space-y-4">
            <h4 class="font-headline text-orange-900 dark:text-orange-200 text-sm tracking-widest uppercase">Support</h4>
            <ul class="space-y-3">
                <li><a class="text-xs font-label tracking-widest uppercase text-orange-800/70 hover:underline decoration-orange-300 underline-offset-4 transition-all" href="about.html">About Us</a></li>
                <li><a class="text-xs font-label tracking-widest uppercase text-orange-800/70 hover:underline decoration-orange-300 underline-offset-4 transition-all" href="contact.html">Contact</a></li>
                <li><a class="text-xs font-label tracking-widest uppercase text-orange-800/70 hover:underline decoration-orange-300 underline-offset-4 transition-all" href="tracking.html">Track Order</a></li>
            </ul>
        </div>
        <div class="space-y-4">
            <h4 class="font-headline text-orange-900 dark:text-orange-200 text-sm tracking-widest uppercase">Legal</h4>
            <ul class="space-y-3">
                <li><a class="text-xs font-label tracking-widest uppercase text-orange-800/70 hover:underline decoration-orange-300 underline-offset-4 transition-all" href="#">Privacy Policy</a></li>
                <li><a class="text-xs font-label tracking-widest uppercase text-orange-800/70 hover:underline decoration-orange-300 underline-offset-4 transition-all" href="#">Terms of Service</a></li>
                <li><a class="text-xs font-label tracking-widest uppercase text-orange-800/70 hover:underline decoration-orange-300 underline-offset-4 transition-all" href="#">Cookie Policy</a></li>
            </ul>
        </div>
    </footer>
    `;
}

// ============================================
// SHARED HEAD TAGS
// ============================================
function getHeadTags() {
    return `
    <meta charset="utf-8" />
    <meta content="width=device-width, initial-scale=1.0" name="viewport" />
    <script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"><\/script>
    <link href="https://fonts.googleapis.com/css2?family=Noto+Serif:ital,wght@0,400;0,700;1,400&family=Manrope:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
    <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="shared.css" />
    `;
}

// ============================================
// PRODUCT CARD BUILDER
// ============================================
function buildProductCard(product) {
    const isWished = Wishlist.has(product.id);
    return `
    <div class="product-card group cursor-pointer animate-on-scroll" onclick="navigateTo('productdetails.html?id=${product.id}')">
        <div class="aspect-[4/5] overflow-hidden rounded-lg bg-surface-container mb-6 glow-hover transition-all duration-500 relative">
            <img alt="${product.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="${product.image}" />
            <button onclick="event.stopPropagation(); Wishlist.toggle(${product.id}); this.querySelector('span').style.fontVariationSettings = Wishlist.has(${product.id}) ? \"'FILL' 1\" : \"'FILL' 0\";" class="absolute top-4 right-4 bg-white/80 backdrop-blur-sm rounded-full p-2 hover:bg-white transition-all opacity-0 group-hover:opacity-100">
                <span class="material-symbols-outlined text-primary text-lg" style="font-variation-settings: ${isWished ? "'FILL' 1" : "'FILL' 0"};">favorite</span>
            </button>
            <div class="absolute bottom-4 left-4">
                <span class="px-3 py-1 rounded-full bg-surface-bright/90 backdrop-blur-sm text-[10px] font-label uppercase tracking-widest text-primary font-bold">${product.mood}</span>
            </div>
        </div>
        <div class="space-y-2">
            <p class="text-xs font-label uppercase tracking-widest text-outline">${product.scent}</p>
            <h3 class="font-headline text-2xl text-on-surface">${product.name}</h3>
            <div class="flex items-center justify-between">
                <p class="font-body text-primary font-semibold">$${product.price.toFixed(2)}</p>
                <div class="flex items-center gap-1">
                    <span class="material-symbols-outlined text-primary text-sm" style="font-variation-settings: 'FILL' 1;">star</span>
                    <span class="text-xs text-outline">${product.rating}</span>
                </div>
            </div>
        </div>
    </div>
    `;
}

// ============================================
// STAR RATING BUILDER
// ============================================
function buildStars(rating) {
    let html = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            html += '<span class="material-symbols-outlined text-primary text-sm" style="font-variation-settings: \'FILL\' 1;">star</span>';
        } else if (i - rating < 1) {
            html += '<span class="material-symbols-outlined text-primary text-sm" style="font-variation-settings: \'FILL\' 1;">star_half</span>';
        } else {
            html += '<span class="material-symbols-outlined text-primary text-sm" style="font-variation-settings: \'FILL\' 0;">star</span>';
        }
    }
    return html;
}

// ============================================
// INIT ON EVERY PAGE
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Remove page transition overlay
    const overlay = document.querySelector('.page-transition-overlay');
    if (overlay) {
        setTimeout(() => overlay.classList.remove('active'), 50);
    }

    initScrollAnimations();
    initPageTransitions();
    initMobileMenu();
    initSearch();
    Cart.updateBadge();

    // Nav scroll effect
    const nav = document.getElementById('main-nav');
    if (nav) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                nav.classList.add('py-4');
                nav.classList.remove('py-6');
            } else {
                nav.classList.add('py-6');
                nav.classList.remove('py-4');
            }
        });
    }
});

// ============================================
// UTILITY: Generate Order ID
// ============================================
function generateOrderId() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let id = 'LOFE-';
    for (let i = 0; i < 8; i++) {
        id += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return id;
}

// ============================================
// UTILITY: Format Currency
// ============================================
function formatPrice(price) {
    return '$' + price.toFixed(2);
}
