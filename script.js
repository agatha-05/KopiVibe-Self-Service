// === DATA MENU ===
const menuItems = [
    { id: 1, name: "Kopi Susu Gula Aren", category: "coffee", basePrice: 18000, desc: "Espresso, Fresh Milk, Aren Sugar", image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=300&h=300" },
    { id: 2, name: "Iced Americano", category: "coffee", basePrice: 15000, desc: "Double Shot Espresso, Ice, Water", image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&q=80&w=300&h=300" },
    { id: 3, name: "Matcha Latte", category: "non-coffee", basePrice: 22000, desc: "Pure Matcha, Steamed Milk", image: "https://images.unsplash.com/photo-1515825838458-f2a94b20105a?auto=format&fit=crop&q=80&w=300&h=300" },
    { id: 4, name: "Caramel Macchiato", category: "coffee", basePrice: 24000, desc: "Espresso, Vanilla, Caramel Drizzle", image: "https://images.unsplash.com/photo-1485808191679-5f8c7c8606af?auto=format&fit=crop&q=80&w=300&h=300" },
    { id: 5, name: "Chocolate Signature", category: "non-coffee", basePrice: 20000, desc: "Belgian Dark Chocolate, Fresh Milk", image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=300&h=300" },
    { id: 6, name: "Butter Croissant", category: "pastry", basePrice: 12000, desc: "Flaky, Buttery, Freshly Baked", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=300&h=300" }
];

// STATE APLIKASI
let cart = [];
let currentProduct = null;
let currentOptions = { size: 'Regular', sugar: 'Normal', extraPrice: 0 };
let currentCategory = 'all';

// ELEMENT REFERENCES
const menuContainer = document.getElementById('menu-container');
const cartBar = document.getElementById('cart-bar');
const totalItemsElem = document.getElementById('total-items');
const totalPriceElem = document.getElementById('total-price');

// === 1. RENDER & FILTER MENU ===
function renderMenu() {
    // Filter Data
    const filteredItems = currentCategory === 'all' 
        ? menuItems 
        : menuItems.filter(item => item.category === currentCategory);

    // Render HTML
    menuContainer.innerHTML = filteredItems.map(item => `
        <div class="glossy-card p-5 flex flex-col gap-4 group h-full animate-fade-in">
            <div class="w-full h-48 rounded-2xl overflow-hidden relative">
                <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover group-hover:scale-110 transition duration-700">
                <div class="absolute inset-0 bg-black/20 group-hover:bg-transparent transition"></div>
            </div>
            <div class="flex-1 flex flex-col justify-between">
                <div>
                    <h4 class="font-bold text-white text-xl leading-tight mb-1">${item.name}</h4>
                    <p class="text-xs text-stone-400 line-clamp-2 mb-3">${item.desc}</p>
                </div>
                <div class="flex justify-between items-center mt-2">
                    <p class="font-bold text-amber-500 text-lg">Rp ${item.basePrice.toLocaleString('id-ID')}</p>
                    <button onclick="openModal(${item.id})" class="w-10 h-10 rounded-full bg-white/10 hover:bg-amber-600 hover:text-white text-white flex items-center justify-center transition border border-white/20">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    if(filteredItems.length === 0) {
        menuContainer.innerHTML = `<div class="col-span-full text-center py-10 text-stone-500 italic">Belum ada menu di kategori ini.</div>`;
    }
}

function filterMenu(category) {
    currentCategory = category;
    
    // Update Tombol Tab
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active-tab');
        btn.classList.add('text-stone-400');
        btn.classList.remove('text-white');
    });
    
    const activeBtn = document.getElementById(`tab-${category}`);
    if(activeBtn) {
        activeBtn.classList.add('active-tab');
        activeBtn.classList.remove('text-stone-400');
        activeBtn.classList.add('text-white');
    }
    renderMenu();
}

// === 2. MODAL LOGIC ===
function openModal(id) {
    currentProduct = menuItems.find(item => item.id === id);
    currentOptions = { size: 'Regular', sugar: 'Normal', extraPrice: 0 };
    
    document.getElementById('modal-img').src = currentProduct.image;
    document.getElementById('modal-title').innerText = currentProduct.name;
    
    updateModalPrice();
    updateUISelection();
    document.getElementById('product-modal').classList.remove('hidden');
}

function closeModal() {
    document.getElementById('product-modal').classList.add('hidden');
}

function updateModalPrice() {
    const total = currentProduct.basePrice + currentOptions.extraPrice;
    const fmt = `Rp ${total.toLocaleString('id-ID')}`;
    document.getElementById('modal-price').innerText = fmt;
    document.getElementById('btn-price').innerText = fmt;
}

function selectSize(size, extra) {
    currentOptions.size = size;
    currentOptions.extraPrice = extra;
    updateModalPrice();
    updateUISelection();
}

function selectSugar(sugar) {
    currentOptions.sugar = sugar;
    updateUISelection();
}

function updateUISelection() {
    // Size UI
    document.getElementById('size-regular').classList.remove('active-option');
    document.getElementById('size-large').classList.remove('active-option');
    
    if(currentOptions.size === 'Regular') document.getElementById('size-regular').classList.add('active-option');
    else document.getElementById('size-large').classList.add('active-option');

    // Sugar UI
    ['normal', 'less', 'no'].forEach(type => {
        const btn = document.getElementById(`sugar-${type}`);
        btn.classList.remove('active-sugar');
        btn.classList.add('text-stone-400');
        btn.classList.remove('text-white');
    });
    const activeBtn = document.getElementById(`sugar-${currentOptions.sugar.toLowerCase()}`);
    activeBtn.classList.add('active-sugar');
    activeBtn.classList.remove('text-stone-400');
    activeBtn.classList.add('text-white');
}

// === 3. ADD TO CART ===
function addToCartFromModal() {
    const finalItem = {
        ...currentProduct,
        cartId: Date.now(),
        selectedSize: currentOptions.size,
        selectedSugar: currentOptions.sugar,
        finalPrice: currentProduct.basePrice + currentOptions.extraPrice
    };

    cart.push(finalItem);
    updateCartUI();
    closeModal();
    if (navigator.vibrate) navigator.vibrate(50);
}

function updateCartUI() {
    const totalItems = cart.length;
    const totalPrice = cart.reduce((sum, item) => sum + item.finalPrice, 0);

    totalItemsElem.innerText = totalItems;
    totalPriceElem.innerText = 'Rp ' + totalPrice.toLocaleString('id-ID');

    if (totalItems > 0) cartBar.classList.remove('translate-y-40');
    else cartBar.classList.add('translate-y-40');
}

// START
document.addEventListener('DOMContentLoaded', renderMenu);