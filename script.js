const PRODUCTS = [
    // ========== ВАННЫ ==========
    { 
        id: 1, 
        name: "Акриловая ванна Bell 170x70", 
        price: 18999, 
        category: "Ванны", 
        img: "images/akril_vanna.png",
        specs: { material: "Акрил", size: "170x70 см", color: "Белый", weight: "40 кг" }
    },
    { 
        id: 2, 
        name: "Чугунная ванна Classic 150x70", 
        price: 28000, 
        category: "Ванны", 
        img: "images/chugun_vanna.png",
        specs: { material: "Чугун", size: "150x70 см", color: "Белый", weight: "110 кг" }
    },
    { 
        id: 3, 
        name: "Гидромассажная ванна AquaJet", 
        price: 45900, 
        category: "Ванны", 
        img: "images/massah_vanna.png",
        specs: { material: "Акрил", size: "180x80 см", color: "Белый", }
    },
    
    // ========== РАКОВИНЫ ==========
    { 
        id: 4, 
        name: "Подвесная раковина Gloss 60см", 
        price: 8999, 
        category: "Раковины", 
        img: "images/podvesnaya_rakovina.jpg",
        specs: { material: "Фарфор", size: "60x48 см", mounting: "Подвесная", color: "Белый" }
    },
    { 
        id: 5, 
        name: "Раковина-тюльпан Elegant", 
        price: 13450, 
        category: "Раковины", 
        img: "images/rakovina_tylpan.jpg",
        specs: { material: "Фарфор", size: "55x40 см", mounting: "Напольная", color: "Красный" }
    },
    { 
        id: 6, 
        name: "Керамическая раковина Lago", 
        price: 24000, 
        category: "Раковины", 
        img: "images/ceramic_rakovina.jpg",
        specs: { material: "Керамика", size: "50x38 см", mounting: "Накладная", color: "Белый" }
    },
    
    // ========== УНИТАЗЫ ==========
    { 
        id: 7, 
        name: "Унитаз компакт Clean", 
        price: 18250, 
        category: "Унитазы", 
        img: "images/compact_ynitaz.jpg",
        specs: { type: "Напольный",  material: "Фарфор", color: "Белый" }
    },
    { 
        id: 8, 
        name: "Унитаз подвесной Slim", 
        price: 24600, 
        category: "Унитазы", 
        img: "images/podvesnoy_ynitaz.png",
        specs: { type: "Подвесной",  material: "Фарфор", color: "Белый" }
    },
    { 
        id: 9, 
        name: "Биде настенное Soft", 
        price: 41500, 
        category: "Унитазы", 
        img: "images/bide_ynitaz.png",
        specs: { type: "Биде", material: "Фарфор", mounting: "Настенное", color: "Белый" }
    },
    
    // ========== БАССЕЙНЫ ==========
    { 
        id: 10, 
        name: "Каркасный бассейн Intex", 
        price: 21990, 
        category: "Бассейны", 
        img: "images/karcas_bassein.jpg",
        specs: { volume: "5500 л", size: "366x76 см", material: "ПВХ", depth: "100 см", pump: "в комплекте"  }
    },
    { 
        id: 11, 
        name: "Надувной бассейн Bestway", 
        price: 12490, 
        category: "Бассейны", 
        img: "images/nadyvnoi_bassein.jpg",
        specs: { volume: "4000 л", size: "305x76 см", material: "ПВХ", depth: "80 см" }
    },
    { 
        id: 12, 
        name: "Стационарный бассейн Premium", 
        price: 260000, 
        category: "Бассейны", 
        img: "images/static_bassein.jpg",
        specs: { volume: "45000 л", size: "6x3 м", material: "Композит", depth: "180 см" }
    },
    
    // ========== ПРОЧЕЕ (смесители, душевые, оборудование, материалы, аксессуары) ==========
    { 
        id: 13, 
        name: "Смеситель для раковины Vinir", 
        price: 7200, 
        category: "Прочее", 
        img: "images/smesitel.jpg",
        specs: { material: "Латунь", type: "Однорычажный", }
    },
    { 
        id: 14, 
        name: "Термостатический смеситель Aqua", 
        price: 12200, 
        category: "Прочее", 
        img: "images/termo_smesitel.jpg",
        specs: { material: "Латунь", type: "Термостатический", }
    },
    { 
        id: 15, 
        name: "Душевая стойка Rainfall", 
        price: 6850, 
        category: "Прочее", 
        img: "images/stoica.jpg",
        specs: { material: "Нержавейка", size: "680 мм", modes: "3 режима" }
    },
    { 
        id: 16, 
        name: "Полотенцесушитель Lyra", 
        price: 4990, 
        category: "Прочее", 
        img: "images/polotence.jpg",
        specs: { type: "Водяной", material: "Латунь", size: "50x80 см"   }
    },
    { 
        id: 17, 
        name: "Насос для бассейна FlowPro", 
        price: 14000, 
        category: "Прочее", 
        img: "images/nasos.jpeg",
        specs: { power: "1.25 кВт", flow: "8 м³/ч", voltage: "220В" }
    },
    { 
        id: 18, 
        name: "Песочный фильтр AquaFilter", 
        price: 21250, 
        category: "Прочее", 
        img: "images/filter.jpg",
        specs: { size: "300 мм", flow: "12 м³/ч" }
    },
    { 
        id: 19, 
        name: "Гибкая подводка (2шт, 50см)", 
        price: 650, 
        category: "Прочее", 
        img: "images/podvodka.png",
        specs: { material: "Нержавейка", connector: "1/2 дюйма" }
    },
    { 
        id: 20, 
        name: "Сифон для раковины", 
        price: 520, 
        category: "Прочее", 
        img: "images/sifon.jpg",
        specs: { material: "Пластик", type: "бутылочный", connector: "1 1/4\"" }
    },
    { 
        id: 21, 
        name: "Набор инструментов для сантехника", 
        price: 3250, 
        category: "Прочее", 
        img: "images/nabor.jpg",
        specs: { tools: "12 предметов", case: "пластиковый" }
    },
];

// КАТЕГОРИИ: Ванны, Раковины, Унитазы, Бассейны, Прочее
const allCategories = ["Все", "Ванны", "Раковины", "Унитазы", "Бассейны", "Прочее"];
let cart = {};
let userBalance = 50000;  // Начальный баланс 50 000 ₽
let currentCategory = "Все";
let selectedPaymentMethod = "card";

// DOM элементы
const categoriesContainer = document.getElementById("categoriesContainer");
const productsGrid = document.getElementById("productsGrid");
const categoryTitle = document.getElementById("categoryTitle");
const balanceAmountSpan = document.getElementById("balanceAmount");
const cartCounterSpan = document.getElementById("cartCounter");
const openCartModalBtn = document.getElementById("openCartModalBtn");
const cartModal = document.getElementById("cartModal");
const depositModal = document.getElementById("depositModal");
const orderFormModal = document.getElementById("orderFormModal");
const successModal = document.getElementById("successModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const closeDepositModal = document.getElementById("closeDepositModal");
const closeOrderModal = document.getElementById("closeOrderModal");
const closeSuccessModal = document.getElementById("closeSuccessModal");
const successOkBtn = document.getElementById("successOkBtn");
const balanceButton = document.getElementById("balanceButton");
const modalBalanceAmount = document.getElementById("modalBalanceAmount");
const customDepositBtn = document.getElementById("customDepositBtn");
const customAmount = document.getElementById("customAmount");
const orderForm = document.getElementById("orderForm");
const cancelOrderBtn = document.getElementById("cancelOrderBtn");
const orderSummary = document.getElementById("orderSummary");
const orderBalanceAmount = document.getElementById("orderBalanceAmount");
const paymentWarning = document.getElementById("paymentWarning");

// ========== ОСНОВНЫЕ ФУНКЦИИ ==========

function updateBalanceUI() {
    if (balanceAmountSpan) balanceAmountSpan.innerText = userBalance.toLocaleString();
    if (modalBalanceAmount) modalBalanceAmount.innerText = userBalance.toLocaleString();
    if (orderBalanceAmount) orderBalanceAmount.innerText = userBalance.toLocaleString();
    
    const total = getCartTotal();
    if (orderFormModal && orderFormModal.style.display === "flex" && total > 0) {
        if (userBalance >= total) {
            paymentWarning.innerHTML = `<i class="fas fa-check-circle"></i> Средств достаточно. Спишется ${total.toLocaleString()} ₽`;
            paymentWarning.style.color = "#1e6f5c";
        } else {
            paymentWarning.innerHTML = `<i class="fas fa-exclamation-triangle"></i> Не хватает ${(total - userBalance).toLocaleString()} ₽. Пополните баланс.`;
            paymentWarning.style.color = "#e74c3c";
        }
    }
}

function updateCartCounter() {
    const totalCount = Object.values(cart).reduce((a,b) => a+b, 0);
    if (cartCounterSpan) cartCounterSpan.innerText = totalCount;
}

function getProductById(id) { 
    return PRODUCTS.find(p => p.id === id); 
}

function getCartTotal() {
    let total = 0;
    for (const [id, qty] of Object.entries(cart)) {
        const product = getProductById(parseInt(id));
        if (product) total += product.price * qty;
    }
    return total;
}

function saveToLocal() {
    try {
        localStorage.setItem("santehnik_cart", JSON.stringify(cart));
        localStorage.setItem("santehnik_balance", userBalance.toString());
        console.log("Сохранено: баланс =", userBalance);
    } catch(e) {
        console.error("Ошибка сохранения:", e);
    }
}

function loadFromLocal() {
    try {
        const savedCart = localStorage.getItem("santehnik_cart");
        if (savedCart) {
            cart = JSON.parse(savedCart);
        } else {
            cart = {};
        }
        
        const savedBalance = localStorage.getItem("santehnik_balance");
        if (savedBalance !== null && !isNaN(parseFloat(savedBalance))) {
            userBalance = parseFloat(savedBalance);
        } else {
            userBalance = 50000;
        }
    } catch(e) {
        console.error("Ошибка загрузки:", e);
        cart = {};
        userBalance = 50000;
    }
    
    updateBalanceUI();
    updateCartCounter();
}

function showToast(msg, isError = false) {
    const toast = document.createElement("div");
    toast.className = "toast-msg";
    toast.style.cssText = "position:fixed; bottom:25px; left:50%; transform:translateX(-50%); background:" + (isError ? "#e74c3c" : "#1e2f3e") + "; color:white; padding:12px 28px; border-radius:60px; z-index:1200; font-weight:500; box-shadow:0 4px 12px rgba(0,0,0,0.2);";
    toast.innerHTML = `<i class="fas ${isError ? 'fa-exclamation-triangle' : 'fa-check-circle'}"></i> ${msg}`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
}

// ========== КОРЗИНА ==========

function addToCart(id) {
    if (!cart[id]) cart[id] = 0;
    cart[id]++;
    updateCartCounter();
    saveToLocal();
    renderProducts();
    showToast(`✅ ${getProductById(id).name} добавлен в корзину`);
}

function changeQuantity(id, delta) {
    const newQty = (cart[id] || 0) + delta;
    if (newQty <= 0) {
        delete cart[id];
    } else {
        cart[id] = newQty;
    }
    updateCartCounter();
    saveToLocal();
    renderCartModalContent();
    renderProducts();
}

function clearCart() { 
    cart = {}; 
    updateCartCounter(); 
    saveToLocal(); 
    renderCartModalContent(); 
    renderProducts(); 
    showToast("Корзина очищена"); 
}

// ========== ОФОРМЛЕНИЕ ЗАКАЗА ==========

function openOrderForm() {
    const total = getCartTotal();
    if (total === 0) { 
        showToast("Корзина пуста", true); 
        return; 
    }
    orderSummary.innerHTML = `Сумма заказа: <strong>${total.toLocaleString()} ₽</strong>`;
    updateBalanceUI();
    
    if (userBalance >= total) {
        paymentWarning.innerHTML = `<i class="fas fa-check-circle"></i> Средств достаточно. После оформления спишется ${total.toLocaleString()} ₽`;
        paymentWarning.style.color = "#1e6f5c";
    } else {
        paymentWarning.innerHTML = `<i class="fas fa-exclamation-triangle"></i> Недостаточно средств! Не хватает ${(total - userBalance).toLocaleString()} ₽. Пополните баланс.`;
        paymentWarning.style.color = "#e74c3c";
    }
    orderFormModal.style.display = "flex";
}

function submitOrder(e) {
    e.preventDefault();
    
    const fullName = document.getElementById("fullName").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const address = document.getElementById("address").value.trim();
    const deliveryMethod = document.querySelector('input[name="delivery"]:checked')?.value || "courier";
    const deliveryNames = { courier: "Курьерская доставка", pickup: "Самовывоз (Москва, ул. Строителей, 15)" };
    
    if (!fullName) { showToast("Введите ФИО", true); return; }
    if (!phone) { showToast("Введите телефон", true); return; }
    if (deliveryMethod !== "pickup" && !address) { showToast("Введите адрес доставки", true); return; }
    
    const total = getCartTotal();
    
    if (userBalance < total) { 
        showToast(`❌ Недостаточно средств! Не хватает ${(total - userBalance).toLocaleString()} ₽`, true);
        updateBalanceUI();
        return; 
    }
    
    userBalance -= total;
    updateBalanceUI();
    saveToLocal();
    
    const orderData = {
        number: "STN" + Date.now(),
        date: new Date().toLocaleString(),
        customer: fullName,
        phone: phone,
        email: document.getElementById("email").value.trim(),
        address: deliveryMethod === "pickup" ? "Самовывоз: г. Москва, ул. Строителей, 15" : address,
        entrance: document.getElementById("entrance").value,
        floor: document.getElementById("floor").value,
        apartment: document.getElementById("apartment").value,
        comment: document.getElementById("comment").value,
        delivery: deliveryNames[deliveryMethod],
        items: Object.entries(cart).map(([id, qty]) => ({ 
            name: getProductById(parseInt(id)).name, 
            price: getProductById(parseInt(id)).price, 
            qty 
        })),
        total: total,
        remainingBalance: userBalance
    };
    
    const ordersHistory = JSON.parse(localStorage.getItem("santehnik_orders") || "[]");
    ordersHistory.push(orderData);
    localStorage.setItem("santehnik_orders", JSON.stringify(ordersHistory));
    
    cart = {};
    updateCartCounter();
    saveToLocal();
    renderProducts();
    renderCartModalContent();
    
    orderFormModal.style.display = "none";
    cartModal.style.display = "none";
    
    document.getElementById("orderForm").reset();
    
    let itemsHtml = orderData.items.map(item => `<li>${item.name} — ${item.qty} шт. × ${item.price.toLocaleString()} ₽</li>`).join("");
    document.getElementById("successContent").innerHTML = `
        <div class="order-details">
            <p><strong>✅ Заказ №${orderData.number}</strong></p>
            <p>📅 ${orderData.date}</p>
            <p>👤 ${orderData.customer}</p>
            <p>📞 ${orderData.phone}</p>
            <p>📍 ${orderData.address}</p>
            <p>🚚 ${orderData.delivery}</p>
            ${orderData.comment ? `<p>📝 Комментарий: ${orderData.comment}</p>` : ''}
            <hr>
            <p><strong>Состав заказа:</strong></p>
            <ul style="text-align:left; margin-left:20px;">${itemsHtml}</ul>
            <hr>
            <p><strong>💰 Итого: ${orderData.total.toLocaleString()} ₽</strong></p>
            <p>💳 Остаток на балансе: <strong>${orderData.remainingBalance.toLocaleString()} ₽</strong></p>
        </div>
        <p style="margin-top:15px;">Спасибо за покупку! Ожидайте звонка оператора.</p>
    `;
    successModal.style.display = "flex";
    showToast(`🎉 Заказ №${orderData.number} оформлен! Остаток: ${userBalance.toLocaleString()} ₽`);
}

// ========== ОТОБРАЖЕНИЕ КОРЗИНЫ ==========

function renderCartModalContent() {
    const entries = Object.entries(cart);
    if (entries.length === 0) { 
        document.getElementById("cartItemsList").innerHTML = `<div style="text-align:center; padding:40px;"><i class="fas fa-basket-shopping" style="font-size:48px; opacity:0.3;"></i><p>Корзина пуста</p></div>`; 
        document.getElementById("cartTotalBlock").innerHTML = ""; 
        return; 
    }
    let total = 0;
    let html = "";
    for (const [id, qty] of entries) {
        const prod = getProductById(parseInt(id));
        const itemTotal = prod.price * qty;
        total += itemTotal;
        html += `
            <div class="cart-item">
                <div style="flex:2;">
                    <strong>${prod.name}</strong><br>
                    <small>${prod.price.toLocaleString()} ₽ × ${qty}</small>
                </div>
                <div style="font-weight:700; width:100px;">${itemTotal.toLocaleString()} ₽</div>
                <div class="item-actions">
                    <button class="cart-dec" data-id="${id}">−</button>
                    <button class="cart-inc" data-id="${id}">+</button>
                    <button class="cart-rem" data-id="${id}"><i class="fas fa-trash-alt"></i></button>
                </div>
            </div>
        `;
    }
    document.getElementById("cartItemsList").innerHTML = html;
    document.getElementById("cartTotalBlock").innerHTML = `Итого: ${total.toLocaleString()} ₽`;
    
    document.querySelectorAll(".cart-dec").forEach(btn => btn.addEventListener("click", (e) => changeQuantity(parseInt(btn.dataset.id), -1)));
    document.querySelectorAll(".cart-inc").forEach(btn => btn.addEventListener("click", (e) => changeQuantity(parseInt(btn.dataset.id), 1)));
    document.querySelectorAll(".cart-rem").forEach(btn => btn.addEventListener("click", (e) => { 
        delete cart[parseInt(btn.dataset.id)]; 
        updateCartCounter(); 
        saveToLocal(); 
        renderCartModalContent(); 
        renderProducts(); 
        showToast("Товар удалён из корзины");
    }));
}

// ========== ОТОБРАЖЕНИЕ ТОВАРОВ ==========

function getSpecIcon(key) {
    const icons = {
        material: "fa-cube", size: "fa-arrows-alt", color: "fa-palette", weight: "fa-weight-hanging",
        volume: "fa-water", pump: "fa-pump-water", power: "fa-bolt", flow: "fa-tachometer-alt",
        voltage: "fa-plug", warranty: "fa-shield-alt", type: "fa-tag", length: "fa-ruler",
        flush: "fa-toilet", modes: "fa-sliders-h", mounting: "fa-mount", jets: "fa-water",
        cartridge: "fa-cog", connector: "fa-plug", seat: "fa-chair", tools: "fa-tools",
        case: "fa-briefcase", rings: "fa-circle", depth: "fa-arrows-alt-v", installation: "fa-cogs",
        protection: "fa-shield-alt", sand: "fa-snowflake"
    };
    return icons[key] || "fa-info-circle";
}

function getSpecName(key) {
    const names = {
        material: "Материал", size: "Размер", color: "Цвет", weight: "Вес",
        volume: "Объём", pump: "Насос", power: "Мощность", flow: "Производительность",
        voltage: "Напряжение", warranty: "Гарантия", type: "Тип", length: "Длина",
        flush: "Слив", modes: "Режимы", mounting: "Монтаж", jets: "Форсунки",
        cartridge: "Картридж", connector: "Подключение", seat: "Сиденье", tools: "Инструменты",
        case: "Кейс", rings: "Кольца", depth: "Глубина", installation: "Инсталляция",
        protection: "Защита", sand: "Песок"
    };
    return names[key] || key;
}

function renderProducts() {
    let filtered = currentCategory === "Все" ? PRODUCTS : PRODUCTS.filter(p => p.category === currentCategory);
    categoryTitle.innerText = currentCategory === "Все" ? "Все товары" : currentCategory;
    
    productsGrid.innerHTML = filtered.map(prod => {
        let specsHtml = "";
        if (prod.specs) {
            specsHtml = '<div class="product-specs">';
            for (const [key, value] of Object.entries(prod.specs)) {
                const icon = getSpecIcon(key);
                specsHtml += `<p><i class="fas ${icon}"></i> ${getSpecName(key)}: ${value}</p>`;
            }
            specsHtml += '</div>';
        }
        
        return `
            <div class="product-card">
                <div class="product-img">
                    <img src="${prod.img}" alt="${prod.name}" loading="lazy" onerror="this.src='https://picsum.photos/id/1/300/200'">
                </div>
                <div class="product-info">
                    <div class="product-title">${prod.name}</div>
                    <div class="product-price">${prod.price.toLocaleString()} ₽</div>
                    ${specsHtml}
                    <button class="add-btn" data-id="${prod.id}">
                        <i class="fas fa-cart-plus"></i> ${cart[prod.id] ? `В корзине (${cart[prod.id]})` : "Купить"}
                    </button>
                </div>
            </div>
        `;
    }).join("");
    
    document.querySelectorAll(".add-btn").forEach(btn => btn.addEventListener("click", (e) => addToCart(parseInt(btn.dataset.id))));
}

function renderCategories() {
    const categoryIcons = {
        "Все": "list-ul",
        "Ванны": "bath",
        "Раковины": "water",
        "Унитазы": "toilet",
        "Бассейны": "swimmer",
        "Прочее": "box"
    };
    
    categoriesContainer.innerHTML = allCategories.map(cat => `
        <button class="cat-item ${currentCategory === cat ? 'active' : ''}">
            <i class="fas fa-${categoryIcons[cat] || 'tag'}"></i> ${cat}
        </button>
    `).join("");
    
    document.querySelectorAll(".cat-item").forEach(btn => btn.addEventListener("click", () => { 
        currentCategory = btn.innerText.trim(); 
        renderCategories(); 
        renderProducts(); 
    }));
}

// ========== ПОПОЛНЕНИЕ БАЛАНСА ==========

function openDepositModal() {
    updateBalanceUI();
    depositModal.style.display = "flex";
}

function addBalance(amount) {
    if (amount > 0) { 
        userBalance += amount; 
        updateBalanceUI();
        saveToLocal(); 
        showToast(`💰 Баланс пополнен на ${amount.toLocaleString()} ₽. Новый баланс: ${userBalance.toLocaleString()} ₽`); 
        depositModal.style.display = "none";
    } else {
        showToast("Введите корректную сумму", true);
    }
}

function initDeposit() {
    document.querySelectorAll(".deposit-amount-btn").forEach(btn => btn.addEventListener("click", () => addBalance(parseInt(btn.dataset.amount))));
    if (customDepositBtn) {
        customDepositBtn.addEventListener("click", () => { 
            let val = parseInt(customAmount.value); 
            if (val > 0) addBalance(val); 
            else showToast("Введите сумму", true); 
        });
    }
    document.querySelectorAll(".payment-card").forEach(card => { 
        card.addEventListener("click", () => { 
            document.querySelectorAll(".payment-card").forEach(c => c.classList.remove("selected")); 
            card.classList.add("selected"); 
            selectedPaymentMethod = card.dataset.method; 
            showToast(`Выбран способ: ${card.querySelector("span").innerText}`); 
        }); 
    });
}

// ========== ИНИЦИАЛИЗАЦИЯ ==========

function init() {
    console.log("Инициализация магазина...");
    loadFromLocal();
    renderCategories();
    renderProducts();
    initDeposit();
    
    if (openCartModalBtn) {
        openCartModalBtn.addEventListener("click", () => { renderCartModalContent(); cartModal.style.display = "flex"; });
    }
    if (closeModalBtn) closeModalBtn.addEventListener("click", () => cartModal.style.display = "none");
    if (balanceButton) balanceButton.addEventListener("click", openDepositModal);
    if (closeDepositModal) closeDepositModal.addEventListener("click", () => depositModal.style.display = "none");
    if (closeOrderModal) closeOrderModal.addEventListener("click", () => orderFormModal.style.display = "none");
    if (closeSuccessModal) closeSuccessModal.addEventListener("click", () => successModal.style.display = "none");
    if (successOkBtn) successOkBtn.addEventListener("click", () => successModal.style.display = "none");
    if (cancelOrderBtn) cancelOrderBtn.addEventListener("click", () => orderFormModal.style.display = "none");
    
    window.addEventListener("click", (e) => { 
        if (e.target === cartModal) cartModal.style.display = "none"; 
        if (e.target === depositModal) depositModal.style.display = "none";
        if (e.target === orderFormModal) orderFormModal.style.display = "none";
        if (e.target === successModal) successModal.style.display = "none";
    });
    
    const clearCartBtn = document.getElementById("clearCartModalBtn");
    const checkoutBtn = document.getElementById("checkoutModalBtn");
    
    if (clearCartBtn) clearCartBtn.addEventListener("click", clearCart);
    if (checkoutBtn) checkoutBtn.addEventListener("click", openOrderForm);
    if (orderForm) orderForm.addEventListener("submit", submitOrder);
    
    console.log("Инициализация завершена. Баланс:", userBalance);
}

document.addEventListener("DOMContentLoaded", init);