const SHOP_PHONE = '+94742548186';
const HOME_LIMIT = 20; // Only show 20 products on homepage

// ── FORMAT PRICE AS LKR ──
function formatLKR(amount) {
    return 'LKR ' + amount.toLocaleString('en-LK', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

const PRODUCTS = [
    { code: 'CF-BA-00001', name: 'Japanese simple backpack', category: 'Clothing & Fashion', price: 1799, imagePath: 'Products/CF-BA-00001.jpg' },
    { code: 'EE-VS-00001', name: 'VR Box 2.0', category: 'Electrical & Electronics', price: 1199, imagePath: 'Products/EE-VS-00001.jpg' },
    { code: 'EE-WG-00001', name: 'Crown i50 ultra 3 smart watch', category: 'Electrical & Electronics', price: 2999, imagePath: 'Products/EE-WG-00001.jpg' },
    { code: 'EE-WG-00002', name: 'Crown Q300 series 10 smart watch', category: 'Electrical & Electronics', price: 2499, imagePath: 'Products/EE-WG-00002.jpg' },
    { code: 'EE-WG-00003', name: 'Crown L6 ultra smart watch', category: 'Electrical & Electronics', price: 1999, imagePath: 'Products/EE-WG-00003.jpg' },
    { code: 'EE-WG-00004', name: 'Crown L37 ultra 3 smart watch', category: 'Electrical & Electronics', price: 1999, imagePath: 'Products/EE-WG-00004.jpg' },
    { code: 'EE-WG-00005', name: 'T900 ultra smart watch', category: 'Electrical & Electronics', price: 1799, imagePath: 'Products/EE-WG-00005.jpg' },
    { code: 'EE-WG-00006', name: 'T800 ultra smart watch', category: 'Electrical & Electronics', price: 1799, imagePath: 'Products/EE-WG-00006.jpg' },
    { code: 'EE-WG-00007', name: '4 mode LED torch with side light', category: 'Electrical & Electronics', price: 799, imagePath: 'Products/EE-WG-00007.jpg' },

    { code: 'HK-CW-00001', name: 'Earth star fry pan-28cm', category: 'Home & Kitchen', price: 3399, imagePath: 'Products/HK-CW-00001.jpg' },
    { code: 'HK-CW-00002', name: 'Non stick steak frying pan', category: 'Home & Kitchen', price: 1999, imagePath: 'Products/HK-CW-00002.jpg' },
    { code: 'HK-CW-00003', name: 'Non stick grill pan-18cm', category: 'Home & Kitchen', price: 1299, imagePath: 'Products/HK-CW-00003.jpg' },
    { code: 'HK-CW-00004', name: 'Earth star fry pan-22cm', category: 'Home & Kitchen', price: 2699, imagePath: 'Products/HK-CW-00004.jpg' },
    { code: 'HK-CW-00005', name: 'Earth star fry pan-20cm', category: 'Home & Kitchen', price: 2599, imagePath: 'Products/HK-CW-00005.jpg' },
    { code: 'HK-CW-00006', name: 'Earth star fry pan-24cm', category: 'Home & Kitchen', price: 2999, imagePath: 'Products/HK-CW-00006.jpg' },
    { code: 'HK-CW-00007', name: 'Non stick grill pan-16cm', category: 'Home & Kitchen', price: 1199, imagePath: 'Products/HK-CW-00007.jpg' },
    { code: 'HK-CW-00008', name: 'Mini frying pan-16cm', category: 'Home & Kitchen', price: 1099, imagePath: 'Products/HK-CW-00008.jpg' },
    { code: 'HK-CW-00009', name: 'Mini frying pan-14cm', category: 'Home & Kitchen', price: 999, imagePath: 'Products/HK-CW-00009.jpg' },
    { code: 'HK-CW-00010', name: 'Multi design egg frying pan-1Each', category: 'Home & Kitchen', price: 599, imagePath: 'Products/HK-CW-00010.jpg' },
    { code: 'HK-CW-00011', name: 'Oven glove', category: 'Home & Kitchen', price: 599, imagePath: 'Products/HK-CW-00011.jpg' },
    { code: 'HK-CW-00012', name: '2 in 1 Egg boiler', category: 'Home & Kitchen', price: 1799, imagePath: 'Products/HK-CW-00012.jpg' },
    { code: 'HK-CW-00013', name: 'Ulundu vadai & Donut maker', category: 'Home & Kitchen', price: 699, imagePath: 'Products/HK-CW-00013.jpg' },
    { code: 'HK-CW-00014', name: 'Kitchen Scale', category: 'Home & Kitchen', price: 799, imagePath: 'Products/HK-CW-00014.jpg' },
    { code: 'HK-CW-00015', name: 'Knif sharpner', category: 'Home & Kitchen', price: 499, imagePath: 'Products/HK-CW-00015.jpg' },

    { code: 'HK-DG-00001', name: 'Motorcycle pizza cutter', category: 'Home & Kitchen', price: 899, imagePath: 'Products/HK-DG-00001.jpg' },
    { code: 'HK-HD-00001', name: 'Full bed mosquto net', category: 'Home & Kitchen', price: 1999, imagePath: 'Products/HK-HD-00001.jpg' },
    { code: 'HK-SC-00001', name: 'Universal fire stop fire extinguisher mount-500ml', category: 'Home & Kitchen', price: 999, imagePath: 'Products/HK-SC-00001.jpg' },
    { code: 'HK-SC-00002', name: 'Double drawyer soap rack', category: 'Home & Kitchen', price: 699, imagePath: 'Products/HK-SC-00002.jpg' },
    { code: 'HK-SC-00003', name: 'Portable soap box', category: 'Home & Kitchen', price: 399, imagePath: 'Products/HK-SC-00003.jpg' },
    { code: 'HK-SC-00004', name: 'Luxury wall mounted soap box', category: 'Home & Kitchen', price: 599, imagePath: 'Products/HK-SC-00004.jpg' },
    { code: 'HK-SC-00005', name: 'Lotus leaf soap box', category: 'Home & Kitchen', price: 399, imagePath: 'Products/HK-SC-00005.jpg' },
    { code: 'HK-SC-00006', name: '3 in 1 vaccum cleaner', category: 'Home & Kitchen', price: 1099, imagePath: 'Products/HK-SC-00006.jpg' },

    { code: 'HW-OC-00001', name: 'Portable travel toothbrush case', category: 'Health & Wellness', price: 399, imagePath: 'Products/HW-OC-00001.jpg' },

    { code: 'PC-FD-00001', name: 'My darling body spray-100ml', category: 'Personal Care', price: 1299, imagePath: 'Products/PC-FD-00001.jpg' },
    { code: 'PC-FD-00002', name: 'Snanish lady women perfume-22ml', category: 'Personal Care', price: 499, imagePath: 'Products/PC-FD-00002.jpg' },

    { code: 'SF-FE-00001', name: 'EMS 6 pack AB trainer', category: 'Sports & Fitness', price: 699, imagePath: 'Products/SF-FE-00001.jpg' },
    
];

// ── STATE ──
let cart = {};
let activeCategory = 'All';
let showingAll = false;       // whether user clicked "View All"
let currentSearch = '';

// ── CATEGORY FILTER ──
function selectCategory(cat) {
    activeCategory = cat;
    showingAll = false;
    currentSearch = '';
    document.getElementById('searchInput').value = '';

    // Update active button
    document.querySelectorAll('.cat-btn').forEach(btn => {
        btn.classList.toggle('active', btn.textContent.trim().replace('&', '&').replace(/&amp;/g, '&') === cat ||
            (cat === 'All' && btn.textContent.trim() === 'All'));
    });

    applyFiltersAndRender();
}

// ── SEARCH ──
function handleSearch() {
    currentSearch = document.getElementById('searchInput').value.toLowerCase().trim();
    showingAll = true; // show all results when searching
    applyFiltersAndRender();
}

// ── VIEW ALL ──
function showAllProducts(e) {
    e && e.preventDefault();
    showingAll = true;
    applyFiltersAndRender();
}

// ── CORE RENDER LOGIC ──
function applyFiltersAndRender() {
    let filtered = PRODUCTS;

    // Filter by category
    if (activeCategory !== 'All') {
        filtered = filtered.filter(p => p.category === activeCategory);
    }

    // Filter by search
    if (currentSearch) {
        filtered = filtered.filter(p =>
            p.code.toLowerCase().includes(currentSearch) ||
            p.name.toLowerCase().includes(currentSearch) ||
            p.category.toLowerCase().includes(currentSearch)
        );
    }

    const isHomepage = !currentSearch && activeCategory === 'All';
    const limit = (isHomepage && !showingAll) ? HOME_LIMIT : Infinity;
    const displayList = filtered.slice(0, limit);
    const hasMore = filtered.length > HOME_LIMIT && isHomepage && !showingAll;

    // Section title
    const titleEl = document.getElementById('sectionTitle');
    const viewAllLink = document.getElementById('viewAllLink');
    const viewAllBanner = document.getElementById('viewAllBanner');

    if (currentSearch) {
        titleEl.textContent = `Search Results`;
        viewAllLink.style.display = 'none';
        viewAllBanner.classList.remove('visible');
    } else if (activeCategory !== 'All') {
        titleEl.textContent = activeCategory;
        viewAllLink.style.display = 'none';
        viewAllBanner.classList.remove('visible');
    } else if (showingAll) {
        titleEl.textContent = 'All Products';
        viewAllLink.style.display = 'none';
        viewAllBanner.classList.remove('visible');
    } else {
        titleEl.textContent = 'New Arrivals';
        viewAllLink.style.display = 'flex';
        viewAllBanner.classList.toggle('visible', hasMore);
    }

    // Results label
    const label = document.getElementById('resultsLabel');
    if (currentSearch) {
        label.textContent = `${filtered.length} result${filtered.length !== 1 ? 's' : ''} for "${currentSearch}"`;
    } else if (hasMore) {
        label.textContent = `Showing ${displayList.length} of ${filtered.length} products`;
    } else {
        label.textContent = `Showing all ${filtered.length} product${filtered.length !== 1 ? 's' : ''}`;
    }

    renderProducts(displayList);
}

function getImageUrl(product) {
    if (product.imagePath && product.imagePath.trim() !== '') return product.imagePath;
    return 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 24 24" fill="%23cbd5e1"%3E%3Crect width="24" height="24" fill="%23e2e8f0"/%3E%3Ctext x="12" y="16" text-anchor="middle" font-size="10" fill="%2394a3b8"%3ENo Image%3C/text%3E%3C/svg%3E';
}

function renderProducts(list) {
    const grid = document.getElementById('productsGrid');
    if (!list.length) {
        grid.innerHTML = '<div class="no-results">No products found. Try a different search.</div>';
        return;
    }
    grid.innerHTML = list.map(p => {
        const inCart = cart[p.code] > 0;
        const imgUrl = getImageUrl(p);
        return `<div class="product-card">
                    <div class="product-img">
                        <img src="${imgUrl}" alt="${p.name}" loading="lazy" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'200\' height=\'200\' viewBox=\'0 0 24 24\'%3E%3Crect width=\'24\' height=\'24\' fill=\'%23f1f5f9\'/%3E%3Ctext x=\'12\' y=\'16\' text-anchor=\'middle\' font-size=\'9\' fill=\'%2394a3b8\'%3ENo Image%3C/text%3E%3C/svg%3E'">
                        <span class="product-code-badge">${p.code}</span>
                    </div>
                    <div class="product-info">
                        <div class="product-name">${p.name}</div>
                        <div class="product-category">${p.category}</div>
                        <div class="product-price">${formatLKR(p.price)}</div>
                    </div>
                    <button class="add-btn${inCart ? ' added' : ''}" onclick="addToCart('${p.code}')" id="btn-${p.code}">
                        ${inCart ? '✓ Added' : '+ Add to Cart'}
                    </button>
                </div>`;
    }).join('');
}

function addToCart(code) {
    const p = PRODUCTS.find(x => x.code === code);
    if (!p) return;
    cart[p.code] = (cart[p.code] || 0) + 1;
    updateCartBadge();
    renderCart();
    const btn = document.getElementById('btn-' + code);
    if (btn) { btn.textContent = '✓ Added'; btn.classList.add('added'); }
    showToast(p.name + ' added to cart');
}

function changeQty(code, delta) {
    cart[code] = (cart[code] || 0) + delta;
    if (cart[code] <= 0) delete cart[code];
    updateCartBadge();
    renderCart();
    applyFiltersAndRender();
}

function updateCartBadge() {
    const total = Object.values(cart).reduce((a, b) => a + b, 0);
    const badge = document.getElementById('cartBadge');
    badge.textContent = total;
    badge.classList.remove('pop');
    void badge.offsetWidth;
    badge.classList.add('pop');
}

function renderCart() {
    const container = document.getElementById('cartItems');
    const footer = document.getElementById('cartFooter');
    const keys = Object.keys(cart);
    if (!keys.length) {
        container.innerHTML = '<div class="cart-empty"><span class="emoji">🛒</span>Your cart is empty.<br>Add some products to get started!</div>';
        footer.style.display = 'none';
        return;
    }
    footer.style.display = 'flex';
    let total = 0;
    container.innerHTML = keys.map(code => {
        const p = PRODUCTS.find(x => x.code === code);
        const qty = cart[code];
        const sub = p.price * qty;
        total += sub;
        const imgUrl = getImageUrl(p);
        return `<div class="cart-item">
                    <img src="${imgUrl}" alt="${p.name}" class="cart-item-img" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'48\' height=\'48\'%3E%3Crect width=\'48\' height=\'48\' fill=\'%23e2e8f0\'/%3E%3C/svg%3E'">
                    <div class="item-details">
                        <div class="item-name">${p.name}</div>
                        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                            <span class="item-code">${p.code}</span>
                            <button class="copy-code-btn" id="copy-${code}" onclick="copyCode('${code}','${p.name}')">
                                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>
                                Copy code
                            </button>
                        </div>
                        <div class="item-price">${formatLKR(sub)}</div>
                    </div>
                    <div class="item-qty">
                        <button class="qty-btn" onclick="changeQty('${code}',-1)">−</button>
                        <span class="qty-num">${qty}</span>
                        <button class="qty-btn" onclick="changeQty('${code}',1)">+</button>
                    </div>
                </div>`;
    }).join('');
    document.getElementById('cartTotal').textContent = formatLKR(total);
    updateWhatsAppLink();
}

function copyCode(code, name) {
    navigator.clipboard.writeText(code).then(() => {
        const btn = document.getElementById('copy-' + code);
        if (btn) {
            btn.innerHTML = '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Copied!';
            btn.classList.add('copied');
            setTimeout(() => {
                btn.innerHTML = '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg> Copy code';
                btn.classList.remove('copied');
            }, 2000);
        }
        showToast(`📋 ${code} copied!`);
    });
}

function copyAllCodes() {
    const lines = Object.keys(cart).map(code => {
        const p = PRODUCTS.find(x => x.code === code);
        return `• ${p.code} — ${p.name} x${cart[code]}`;
    });
    const msg = `Hello! I'd like to order:\n\n${lines.join('\n')}\n\nPlease let me know the availability. Thank you!`;
    navigator.clipboard.writeText(msg).then(() => showToast('✅ Order details copied! Paste into WhatsApp.'));
}

function updateWhatsAppLink() {
    const lines = Object.keys(cart).map(code => {
        const p = PRODUCTS.find(x => x.code === code);
        return `• ${p.code} — ${p.name} x${cart[code]}`;
    });
    const msg = `Hello! I'd like to order:\n\n${lines.join('\n')}\n\nPlease let me know the availability. Thank you!`;
    document.getElementById('whatsappLink').href = `https://wa.me/${SHOP_PHONE}?text=${encodeURIComponent(msg)}`;
}

function toggleCart() {
    document.getElementById('cartPanel').classList.toggle('open');
    document.getElementById('overlay').classList.toggle('open');
    renderCart();
}

let toastTimer;
function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

// ── INIT ──
applyFiltersAndRender();

