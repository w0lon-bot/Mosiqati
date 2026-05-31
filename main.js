/**
 * Mosiqati - Main Application Logic
 */

// --- Data: Products & Categories ---

const products = [
    {
        id: 1,
        name: "جيتار فندر كلاسيك",
        category: "guitars",
        price: 450,
        image: "https://images.unsplash.com/photo-1550291652-6ea9114a47b1?auto=format&fit=crop&q=80&w=400",
        originalPrice: 520,
        badge: "الأكثر مبيعاً"
    },
    {
        id: 2,
        name: "عود شرقي ملكي",
        category: "oud",
        price: 320,
        image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&q=80&w=400",
        badge: "صناعة يدوية"
    },
    {
        id: 3,
        name: "بيانو ياماها ديجيتال",
        category: "pianos",
        price: 1200,
        image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&q=80&w=400",
        originalPrice: 1450
    },
    {
        id: 4,
        name: "طقم درمز احترافي",
        category: "drums",
        price: 850,
        image: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?auto=format&fit=crop&q=80&w=400"
    },
    {
        id: 5,
        name: "مايكروفون استوديو NT1",
        category: "studio",
        price: 210,
        image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=400",
        badge: "مميز"
    },
    {
        id: 6,
        name: "كامة صوت احترافية",
        category: "studio",
        price: 180,
        image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=400"
    },
    {
        id: 7,
        name: "جيتار إلكتريك إيبانيز",
        category: "guitars",
        price: 600,
        image: "https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?auto=format&fit=crop&q=80&w=400",
        originalPrice: 750,
        badge: "خصم 20%"
    },
    {
        id: 8,
        name: "عود للمبتدئين",
        category: "oud",
        price: 120,
        image: "https://images.unsplash.com/photo-1550186082-670cdd605817?auto=format&fit=crop&q=80&w=400"
    },
    {
        id: 101, name: "بطاقة هدية 50 دينار", category: "gifts", price: 50, image: "https://images.unsplash.com/photo-1549463599-2479261ed7a1?auto=format&fit=crop&q=80&w=400", badge: "رقمي"
    },
    {
        id: 102, name: "بطاقة هدية 100 دينار", category: "gifts", price: 100, image: "https://images.unsplash.com/photo-1512909006721-3d6018887183?auto=format&fit=crop&q=80&w=400", badge: "الأكثر مبيعاً"
    },
    {
        id: 103, name: "بطاقة هدية 200 دينار", category: "gifts", price: 200, image: "https://images.unsplash.com/photo-1549463599-1700771f7b1d?auto=format&fit=crop&q=80&w=400", badge: "مميز"
    }
];

// --- State Management ---

let currentView = 'home';
let viewHistory = ['home'];
let cart = JSON.parse(localStorage.getItem('mosiqati_cart')) || [];
let activeFilter = 'all';

// --- Initialization ---

document.addEventListener('DOMContentLoaded', () => {
    updateCartUI();
    renderStore();
    renderOffers();
    initAnimations();
    
    // Check URL for direct navigation (Simple router)
    const hash = window.location.hash.replace('#', '');
    if (hash && document.getElementById(`view-${hash}`)) {
        navigate(hash);
    }

    // Show Welcome Modal on first load
    setTimeout(showModal, 800);
});

// --- Navigation Logic ---

function navigate(viewId) {
    if (viewId === currentView) return;

    // Toggle Mobile Menu if open
    const mobileMenu = document.getElementById('mobile-menu');
    if (!mobileMenu.classList.contains('hidden')) {
        toggleMobileMenu();
    }

    // Hide all views
    document.querySelectorAll('.view-section').forEach(view => {
        view.classList.add('hidden');
    });

    // Show target view
    const targetView = document.getElementById(`view-${viewId}`);
    if (targetView) {
        targetView.classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Update History
        if (viewId !== 'home' && viewHistory[viewHistory.length - 1] !== viewId) {
            viewHistory.push(viewId);
        }
        currentView = viewId;
        window.location.hash = viewId;
        
        // Update Navbar Active State
        updateNavState(viewId);
        
        // Show/Hide Back Button
        const backBtn = document.getElementById('back-btn');
        if (viewId === 'home') {
            backBtn.classList.add('hidden');
        } else {
            backBtn.classList.remove('hidden');
        }

        // Trigger view-specific logic
        if (viewId === 'cart') renderCart();
    }
}

function goBack() {
    if (viewHistory.length > 1) {
        viewHistory.pop(); // Remove current
        const previousView = viewHistory[viewHistory.length - 1];
        navigate(previousView);
        viewHistory.pop(); // Remove the one added by navigate() to prevent infinite stack
    } else {
        navigate('home');
    }
}

function updateNavState(viewId) {
    document.querySelectorAll('.nav-btn').forEach(btn => {
        if (btn.getAttribute('data-view') === viewId) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const icon = document.getElementById('mobile-menu-icon');
    const isHidden = menu.classList.contains('hidden');
    
    if (isHidden) {
        menu.classList.remove('hidden');
        icon.classList.replace('fa-bars', 'fa-xmark');
        anime({
            targets: '#mobile-menu',
            translateY: [-20, 0],
            opacity: [0, 1],
            easing: 'easeOutExpo',
            duration: 400
        });
    } else {
        anime({
            targets: '#mobile-menu',
            translateY: [0, -20],
            opacity: [1, 0],
            easing: 'easeInExpo',
            duration: 300,
            complete: () => {
                menu.classList.add('hidden');
                icon.classList.replace('fa-xmark', 'fa-bars');
            }
        });
    }
}

// --- Store Logic ---

function renderStore() {
    const grid = document.getElementById('store-grid');
    if (!grid) return;

    const filtered = activeFilter === 'all' 
        ? products.filter(p => p.id < 100) // Exclude gifts from main store products
        : products.filter(p => p.category === activeFilter);

    grid.innerHTML = filtered.map(product => createProductCard(product)).join('');
}

function renderOffers() {
    const grid = document.getElementById('offers-grid');
    if (!grid) return;

    const offers = products.filter(p => p.originalPrice);
    grid.innerHTML = offers.map(product => createProductCard(product, true)).join('');
}

function createProductCard(product, isLarge = false) {
    const discount = product.originalPrice 
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
        : null;

    return `
        <div class="product-card group bg-dark/40 border border-white/5 rounded-[2rem] overflow-hidden flex flex-col">
            <div class="relative aspect-square overflow-hidden bg-darker">
                <img src="${product.image}" alt="${product.name}" class="product-img w-full h-full object-cover transition-transform duration-700">
                ${product.badge ? `<span class="absolute top-4 right-4 bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg z-10">${product.badge}</span>` : ''}
                ${discount ? `<span class="absolute top-4 left-4 bg-secondary text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg z-10">-${discount}%</span>` : ''}
                
                <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                    <button onclick="addToCart(${product.id})" class="w-12 h-12 bg-white text-dark rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300">
                        <i class="fa-solid fa-cart-plus"></i>
                    </button>
                </div>
            </div>
            <div class="p-6 flex flex-col flex-grow">
                <span class="text-xs text-slate-500 uppercase tracking-widest mb-2">${product.category}</span>
                <h3 class="text-xl font-bold text-white mb-4 line-clamp-1">${product.name}</h3>
                <div class="mt-auto flex items-end justify-between gap-2">
                    <div class="flex flex-col">
                        ${product.originalPrice ? `<span class="text-sm text-slate-500 line-through">${product.originalPrice} د.أ</span>` : ''}
                        <span class="text-2xl font-black text-white">${product.price} <span class="text-sm font-normal text-slate-400">دينار</span></span>
                    </div>
                    <button onclick="addToCart(${product.id})" class="bg-white/5 hover:bg-primary/20 text-primary border border-primary/20 px-4 py-2 rounded-xl text-sm font-bold transition-all">
                        شراء الآن
                    </button>
                </div>
            </div>
        </div>
    `;
}

function filterStore(category) {
    activeFilter = category;
    
    // Update UI Buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        if (btn.getAttribute('data-filter') === category) {
            btn.classList.replace('bg-white/5', 'bg-primary');
            btn.classList.add('active');
        } else {
            btn.classList.replace('bg-primary', 'bg-white/5');
            btn.classList.remove('active');
        }
    });

    if (currentView !== 'store') {
        navigate('store');
    }
    
    renderStore();
    
    // Animate grid entries
    anime({
        targets: '#store-grid > div',
        opacity: [0, 1],
        translateY: [20, 0],
        delay: anime.stagger(50),
        easing: 'easeOutExpo'
    });
}

// Add event listeners for filter buttons
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('filter-btn')) {
        const category = e.target.getAttribute('data-filter');
        filterStore(category);
    }
});

// --- Cart Logic ---

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartUI();
    showToast(`تم إضافة ${product.name} إلى السلة`, 'success');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
    renderCart();
}

function updateQuantity(productId, delta) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartUI();
            renderCart();
        }
    }
}

function saveCart() {
    localStorage.setItem('mosiqati_cart', JSON.stringify(cart));
}

function updateCartUI() {
    const count = cart.reduce((acc, item) => acc + item.quantity, 0);
    const badge = document.getElementById('cart-badge');
    
    badge.innerText = count;
    if (count > 0) {
        badge.classList.remove('scale-0');
        badge.classList.add('scale-100');
    } else {
        badge.classList.remove('scale-100');
        badge.classList.add('scale-0');
    }
}

function renderCart() {
    const emptyState = document.getElementById('cart-empty');
    const contentState = document.getElementById('cart-content');
    const container = document.getElementById('cart-items');
    
    if (cart.length === 0) {
        emptyState.classList.remove('hidden');
        contentState.classList.add('hidden');
        return;
    }

    emptyState.classList.add('hidden');
    contentState.classList.remove('hidden');

    container.innerHTML = cart.map(item => `
        <div class="p-6 md:p-8 flex items-center gap-6 group">
            <div class="w-20 h-20 md:w-32 md:h-32 rounded-3xl overflow-hidden bg-darker shrink-0 border border-white/5">
                <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover">
            </div>
            <div class="flex-grow">
                <h4 class="text-lg md:text-xl font-bold text-white mb-2">${item.name}</h4>
                <div class="flex items-center gap-4 text-slate-400">
                    <span class="text-xl font-black text-white">${item.price} دينار</span>
                </div>
            </div>
            <div class="flex flex-col items-end gap-4">
                <div class="flex items-center bg-white/5 rounded-xl border border-white/10">
                    <button onclick="updateQuantity(${item.id}, -1)" class="w-8 h-8 flex items-center justify-center hover:text-primary transition">-</button>
                    <span class="w-8 text-center text-white font-bold">${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)" class="w-8 h-8 flex items-center justify-center hover:text-primary transition">+</button>
                </div>
                <button onclick="removeFromCart(${item.id})" class="text-slate-500 hover:text-secondary text-sm flex items-center gap-1 transition">
                    <i class="fa-solid fa-trash-can"></i> حذف
                </button>
            </div>
        </div>
    `).join('');

    const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    document.getElementById('cart-total').innerText = total;
    document.querySelectorAll('.cart-subtotal').forEach(el => el.innerText = total);
}

function checkout() {
    if (cart.length === 0) return;
    
    showToast('جاري تحويلك لبوابة الدفع...', 'info');
    
    setTimeout(() => {
        showToast('تم إتمام الطلب بنجاح! شكراً لاختيارك موسيقاتي.', 'success');
        cart = [];
        saveCart();
        updateCartUI();
        navigate('home');
    }, 2000);
}

// --- Contact Form ---

async function handleContactSubmit(event) {
    event.preventDefault();
    const btn = document.getElementById('contact-submit-btn');
    const form = event.target;
    const successMsg = document.getElementById('contact-success');
    
    btn.disabled = true;
    document.getElementById('contact-btn-text').innerText = 'جاري الإرسال...';
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    form.classList.add('hidden');
    successMsg.classList.remove('hidden');
    showToast('شكراً لتواصلك معنا!', 'success');
}

// --- Utilities ---

function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    const icon = type === 'success' ? 'fa-circle-check' : (type === 'error' ? 'fa-circle-exclamation' : 'fa-info-circle');
    const color = type === 'success' ? 'text-green-400' : (type === 'error' ? 'text-red-400' : 'text-blue-400');
    
    toast.className = `toast glass p-4 rounded-2xl flex items-center gap-4 min-w-[280px] shadow-2xl`;
    toast.innerHTML = `
        <div class="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center ${color}">
            <i class="fa-solid ${icon}"></i>
        </div>
        <div class="flex-grow">
            <p class="text-white font-medium text-sm">${message}</p>
        </div>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('hide');
        setTimeout(() => toast.remove(), 500);
    }, 4000);
}

function initAnimations() {
    // Hero Product Cards Stagger
    anime({
        targets: '.hero-card',
        translateY: [40, 0],
        opacity: [0, 1],
        delay: anime.stagger(200),
        easing: 'easeOutExpo',
        duration: 2000
    });

    // Fade in sections on scroll (Simple observer)
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-reveal');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        // observer.observe(section);
    });
}

// --- Welcome Modal Logic ---

function showModal() {
    const modal = document.getElementById('welcome-modal');
    const content = modal.querySelector('div');
    
    modal.classList.remove('pointer-events-none', 'opacity-0');
    content.classList.remove('scale-90');
    content.classList.add('scale-100');
}

function hideModal() {
    const modal = document.getElementById('welcome-modal');
    const content = modal.querySelector('div');
    
    content.classList.replace('scale-100', 'scale-90');
    modal.classList.add('opacity-0');
    
    setTimeout(() => {
        modal.classList.add('pointer-events-none');
    }, 500);
}

function closeModalActions(viewId) {
    hideModal();
    setTimeout(() => {
        navigate(viewId);
    }, 300);
}
