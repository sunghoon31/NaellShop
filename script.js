// ========================
// PRODUCT DATA
// ========================
const products = [
    {
        id: 1,
        name: "Wireless Headphones Pro",
        category: "electronics",
        price: 1125000,
        originalPrice: 1500000,
        rating: 4.8,
        reviews: 234,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
        description: "Premium wireless headphones dengan noise cancellation terbaik di kelasnya.",
        discount: 25
    },
    {
        id: 2,
        name: "Smart Watch Series 5",
        category: "electronics",
        price: 2500000,
        rating: 4.6,
        reviews: 189,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
        description: "Smartwatch canggih dengan berbagai fitur kesehatan dan fitness."
    },
    {
        id: 3,
        name: "Leather Jacket Premium",
        category: "fashion",
        price: 850000,
        originalPrice: 1200000,
        rating: 4.9,
        reviews: 156,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop",
        description: "Jaket kulit asli dengan desain modern dan nyaman dipakai.",
        discount: 29
    },
    {
        id: 4,
        name: "Running Shoes Ultra",
        category: "sports",
        price: 650000,
        rating: 4.7,
        reviews: 312,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
        description: "Sepatu lari dengan teknologi cushioning terbaru untuk kenyamanan maksimal."
    },
    {
        id: 5,
        name: "Coffee Maker Deluxe",
        category: "home",
        price: 1200000,
        rating: 4.5,
        reviews: 98,
        image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=400&fit=crop",
        description: "Mesin kopi otomatis dengan berbagai pilihan menu kopi favorit."
    },
    {
        id: 6,
        name: "Casual T-Shirt Pack",
        category: "fashion",
        price: 150000,
        originalPrice: 200000,
        rating: 4.4,
        reviews: 445,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
        description: "Set kaos casual berbahan cotton premium, nyaman untuk aktivitas sehari-hari.",
        discount: 25
    },
    {
        id: 7,
        name: "Bluetooth Speaker",
        category: "electronics",
        price: 350000,
        rating: 4.6,
        reviews: 267,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
        description: "Speaker portable dengan kualitas suara jernih dan bass powerful."
    },
    {
        id: 8,
        name: "Yoga Mat Premium",
        category: "sports",
        price: 250000,
        rating: 4.8,
        reviews: 178,
        image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop",
        description: "Matras yoga anti-slip dengan bantalan extra untuk kenyamanan latihan."
    },
    {
        id: 9,
        name: "Desk Lamp LED",
        category: "home",
        price: 180000,
        rating: 4.3,
        reviews: 134,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop",
        description: "Lampu meja LED dengan brightness adjustment dan desain minimalis."
    },
    {
        id: 10,
        name: "Business Book Collection",
        category: "books",
        price: 450000,
        originalPrice: 600000,
        rating: 4.9,
        reviews: 89,
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=400&fit=crop",
        description: "Koleksi buku bisnis best-seller untuk pengembangan karir Anda.",
        discount: 25
    },
    {
        id: 11,
        name: "Wireless Mouse Gaming",
        category: "electronics",
        price: 450000,
        rating: 4.7,
        reviews: 201,
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop",
        description: "Mouse gaming wireless dengan DPI tinggi dan desain ergonomis."
    },
    {
        id: 12,
        name: "Backpack Travel Pro",
        category: "fashion",
        price: 550000,
        rating: 4.8,
        reviews: 167,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
        description: "Tas ransel travel dengan banyak kompartemen dan desain anti-maling."
    },
    {
        id: 13,
        name: "Dumbbell Set 10kg",
        category: "sports",
        price: 380000,
        rating: 4.6,
        reviews: 143,
        image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=400&fit=crop",
        description: "Set dumbbell dengan berbagai ukuran untuk latihan di rumah."
    },
    {
        id: 14,
        name: "Air Purifier Smart",
        category: "home",
        price: 1800000,
        originalPrice: 2400000,
        rating: 4.7,
        reviews: 112,
        image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&h=400&fit=crop",
        description: "Pembersih udara pintar dengan filter HEPA dan kontrol aplikasi.",
        discount: 25
    },
    {
        id: 15,
        name: "Novel Collection Set",
        category: "books",
        price: 300000,
        rating: 4.9,
        reviews: 234,
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop",
        description: "Koleksi novel best-seller dengan berbagai genre menarik."
    }
];

// ========================
// STATE MANAGEMENT
// ========================
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let currentPage = 1;
let itemsPerPage = 9;
let filteredProducts = [...products];
let currentCategory = 'all';

// ========================
// INITIALIZATION
// ========================
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    renderProducts();
    updateCartBadge();
    setupEventListeners();
    setupPagination();
}

// ========================
// EVENT LISTENERS
// ========================
function setupEventListeners() {
    // Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');
    menuToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
    });

    // Search
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });

    // Cart
    const cartBtn = document.getElementById('cartBtn');
    const cartModal = document.getElementById('cartModal');
    const closeCart = document.getElementById('closeCart');
    cartBtn.addEventListener('click', () => {
        cartModal.classList.add('active');
        renderCart();
    });
    closeCart.addEventListener('click', () => {
        cartModal.classList.remove('active');
    });

    // Product Modal
    const productModal = document.getElementById('productModal');
    const closeProduct = document.getElementById('closeProduct');
    closeProduct.addEventListener('click', () => {
        productModal.classList.remove('active');
    });

    // Close modals on outside click
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) cartModal.classList.remove('active');
        if (e.target === productModal) productModal.classList.remove('active');
    });

    // Category Filters
    const categoryLinks = document.querySelectorAll('[data-filter]');
    categoryLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const category = e.target.dataset.filter;
            filterByCategory(category);
            
            // Update active state
            categoryLinks.forEach(l => l.classList.remove('active'));
            e.target.classList.add('active');
        });
    });

    // Nav Category Links
    const navCategoryLinks = document.querySelectorAll('[data-category]');
    navCategoryLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const category = e.target.dataset.category;
            filterByCategory(category);
        });
    });

    // Price Filter
    const applyPriceFilter = document.getElementById('applyPriceFilter');
    applyPriceFilter.addEventListener('click', handlePriceFilter);

    // Rating Filter
    const ratingLinks = document.querySelectorAll('[data-rating]');
    ratingLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const rating = parseFloat(e.target.dataset.rating);
            filterByRating(rating);
        });
    });

    // Sort
    const sortSelect = document.getElementById('sortSelect');
    sortSelect.addEventListener('change', handleSort);

    // Pagination
    const prevPage = document.getElementById('prevPage');
    const nextPage = document.getElementById('nextPage');
    prevPage.addEventListener('click', () => changePage(currentPage - 1));
    nextPage.addEventListener('click', () => changePage(currentPage + 1));

    // Checkout
    const checkoutBtn = document.getElementById('checkoutBtn');
    checkoutBtn.addEventListener('click', handleCheckout);

    // Newsletter
    const newsletterForm = document.querySelector('.newsletter-form');
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = e.target.querySelector('input').value;
        showToast('Terima kasih! Anda telah berlangganan newsletter kami.', 'success');
        e.target.reset();
    });
}

// ========================
// RENDER FUNCTIONS
// ========================
function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const paginatedProducts = filteredProducts.slice(start, end);

    if (paginatedProducts.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 40px;">
                <p style="font-size: 18px; color: var(--text-light);">Tidak ada produk ditemukan</p>
            </div>
        `;
        return;
    }

    productsGrid.innerHTML = paginatedProducts.map(product => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                ${product.discount ? `<div class="product-badge">-${product.discount}%</div>` : ''}
                <button class="wishlist-btn ${wishlist.includes(product.id) ? 'active' : ''}" 
                        onclick="toggleWishlist(${product.id}); event.stopPropagation();">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-rating">
                    ${generateStars(product.rating)}
                    <span class="rating-count">(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="price">Rp ${formatPrice(product.price)}</span>
                    ${product.originalPrice ? `<span style="text-decoration: line-through; color: var(--text-light); font-size: 14px;">Rp ${formatPrice(product.originalPrice)}</span>` : ''}
                </div>
                <div class="product-footer">
                    <button class="btn-secondary add-to-cart" onclick="addToCart(${product.id}); event.stopPropagation();">
                        <i class="fas fa-shopping-cart"></i> Tambah
                    </button>
                    <button class="quick-view-btn" onclick="showProductDetail(${product.id}); event.stopPropagation();">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    // Add click event to product cards
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (!e.target.closest('button')) {
                const id = parseInt(card.dataset.id);
                showProductDetail(id);
            }
        });
    });

    setupPagination();
}

function renderCart() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart" style="font-size: 60px; margin-bottom: 20px; opacity: 0.3;"></i>
                <p>Keranjang belanja Anda kosong</p>
            </div>
        `;
        cartTotal.textContent = 'Rp 0';
        return;
    }

    cartItems.innerHTML = cart.map(item => {
        const product = products.find(p => p.id === item.id);
        return `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-title">${product.name}</div>
                    <div class="cart-item-price">Rp ${formatPrice(product.price)}</div>
                    <div class="cart-item-actions">
                        <div class="quantity-control">
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                            <span>${item.quantity}</span>
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        </div>
                        <button class="remove-btn" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i> Hapus
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    const total = cart.reduce((sum, item) => {
        const product = products.find(p => p.id === item.id);
        return sum + (product.price * item.quantity);
    }, 0);

    cartTotal.textContent = `Rp ${formatPrice(total)}`;
}

function showProductDetail(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const productModal = document.getElementById('productModal');
    const productDetail = document.getElementById('productDetail');

    productDetail.innerHTML = `
        <div class="product-detail-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="product-detail-info">
            <h2>${product.name}</h2>
            <div class="product-detail-rating">
                ${generateStars(product.rating)}
                <span>(${product.reviews} ulasan)</span>
            </div>
            <div class="product-detail-price">
                Rp ${formatPrice(product.price)}
                ${product.originalPrice ? `<span style="text-decoration: line-through; color: var(--text-light); font-size: 18px; margin-left: 10px;">Rp ${formatPrice(product.originalPrice)}</span>` : ''}
            </div>
            <div class="product-detail-description">
                <p>${product.description}</p>
                <h4 style="margin-top: 20px;">Spesifikasi:</h4>
                <ul style="margin-top: 10px; padding-left: 20px; line-height: 2;">
                    <li>Kualitas Premium</li>
                    <li>Garansi Resmi</li>
                    <li>Gratis Ongkir</li>
                    <li>Bisa COD</li>
                </ul>
            </div>
            <div class="product-detail-actions">
                <button class="btn-primary" onclick="addToCart(${product.id}); document.getElementById('productModal').classList.remove('active');">
                    <i class="fas fa-shopping-cart"></i> Tambah ke Keranjang
                </button>
                <button class="btn-secondary" style="background: var(--success-color);" onclick="buyNow(${product.id})">
                    <i class="fas fa-bolt"></i> Beli Sekarang
                </button>
            </div>
        </div>
    `;

    productModal.classList.add('active');
}

// ========================
// FILTER FUNCTIONS
// ========================
function filterByCategory(category) {
    currentCategory = category;
    currentPage = 1;

    if (category === 'all') {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter(p => p.category === category);
    }

    renderProducts();
}

function handlePriceFilter() {
    const minPrice = parseInt(document.getElementById('minPrice').value) || 0;
    const maxPrice = parseInt(document.getElementById('maxPrice').value) || Infinity;

    filteredProducts = products.filter(p => {
        const matchesCategory = currentCategory === 'all' || p.category === currentCategory;
        const matchesPrice = p.price >= minPrice && p.price <= maxPrice;
        return matchesCategory && matchesPrice;
    });

    currentPage = 1;
    renderProducts();
}

function filterByRating(minRating) {
    filteredProducts = products.filter(p => {
        const matchesCategory = currentCategory === 'all' || p.category === currentCategory;
        const matchesRating = p.rating >= minRating;
        return matchesCategory && matchesRating;
    });

    currentPage = 1;
    renderProducts();
}

function handleSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    filteredProducts = products.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(searchTerm) || 
                            p.description.toLowerCase().includes(searchTerm);
        const matchesCategory = currentCategory === 'all' || p.category === currentCategory;
        return matchesSearch && matchesCategory;
    });

    currentPage = 1;
    renderProducts();
}

function handleSort() {
    const sortValue = document.getElementById('sortSelect').value;

    switch(sortValue) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'rating':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
        default:
            filteredProducts = [...products];
    }

    renderProducts();
}

// ========================
// CART FUNCTIONS
// ========================
function addToCart(id) {
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ id, quantity: 1 });
    }

    saveCart();
    updateCartBadge();
    showToast('Produk ditambahkan ke keranjang!', 'success');
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartBadge();
    renderCart();
    showToast('Produk dihapus dari keranjang', 'error');
}

function updateQuantity(id, change) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            saveCart();
            renderCart();
        }
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    badge.textContent = totalItems;
}

function handleCheckout() {
    if (cart.length === 0) {
        showToast('Keranjang Anda kosong!', 'error');
        return;
    }

    showToast('Fitur checkout akan segera hadir!', 'success');
    // In real application, redirect to checkout page
}

function buyNow(id) {
    addToCart(id);
    document.getElementById('productModal').classList.remove('active');
    document.getElementById('cartModal').classList.add('active');
    renderCart();
}

// ========================
// WISHLIST FUNCTIONS
// ========================
function toggleWishlist(id) {
    const index = wishlist.indexOf(id);
    
    if (index > -1) {
        wishlist.splice(index, 1);
        showToast('Dihapus dari wishlist', 'error');
    } else {
        wishlist.push(id);
        showToast('Ditambahkan ke wishlist!', 'success');
    }

    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    renderProducts();
}

// ========================
// PAGINATION
// ========================
function setupPagination() {
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    const pageNumbers = document.getElementById('pageNumbers');
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');

    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages || totalPages === 0;

    pageNumbers.innerHTML = '';
    
    for (let i = 1; i <= totalPages; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.className = `page-number ${i === currentPage ? 'active' : ''}`;
        pageBtn.textContent = i;
        pageBtn.addEventListener('click', () => changePage(i));
        pageNumbers.appendChild(pageBtn);
    }
}

function changePage(page) {
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    if (page < 1 || page > totalPages) return;
    
    currentPage = page;
    renderProducts();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ========================
// UTILITY FUNCTIONS
// ========================
function formatPrice(price) {
    return new Intl.NumberFormat('id-ID').format(price);
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let stars = '';

    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }

    return stars;
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function showLoading() {
    document.getElementById('loadingSpinner').classList.add('active');
}

function hideLoading() {
    document.getElementById('loadingSpinner').classList.remove('active');
}

// ========================
// SMOOTH SCROLL
// ========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ========================
// LAZY LOADING IMAGES
// ========================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('fade-in');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ========================
// RESPONSIVE SIDEBAR TOGGLE
// ========================
window.addEventListener('resize', () => {
    const sidebar = document.getElementById('sidebar');
    if (window.innerWidth > 992) {
        sidebar.style.display = 'block';
    } else {
        sidebar.style.display = 'none';
    }
});

// Initialize responsive check
if (window.innerWidth <= 992) {
    document.getElementById('sidebar').style.display = 'none';
}

// ========================
// ADD TO CART FROM FEATURED PRODUCT
// ========================
const featuredAddToCart = document.querySelector('.featured-product .add-to-cart');
if (featuredAddToCart) {
    featuredAddToCart.addEventListener('click', () => {
        addToCart(1); // Featured product is ID 1
    });
}

// ========================
// PERFORMANCE OPTIMIZATION
// ========================
// Debounce function for search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to search
const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('input', debounce(handleSearch, 300));

// ========================
// ANALYTICS (Placeholder)
// ========================
function trackEvent(category, action, label) {
    console.log(`Analytics: ${category} - ${action} - ${label}`);
    // In production, send to analytics service
}

// Track add to cart
const originalAddToCart = addToCart;
addToCart = function(id) {
    const product = products.find(p => p.id === id);
    trackEvent('Ecommerce', 'Add to Cart', product.name);
    originalAddToCart(id);
};