// Danh sách sản phẩm với ảnh offline trong thư mục "images"
const products = [
    { id: 1, name: "Áo thun", price: 200000, img: "images/aothun.jpg" },
    { id: 2, name: "Quần jean", price: 350000, img: "images/quan-jean.jpg" },
    { id: 3, name: "Giày thể thao", price: 500000, img: "images/giay.jpg" },
    { id: 4, name: "Mũ lưỡi trai", price: 150000, img: "images/mu.jpg" },
    { id: 5, name: "Áo khoác", price: 600000, img: "images/aokhoac.jpg" },
    { id: 6, name: "Túi xách", price: 400000, img: "images/tuixach.jpg" }
];

let cart = [];
let currentPage = 1;
const itemsPerPage = 2;
let filteredProducts = [...products];

// Load giỏ hàng từ localStorage
const savedCart = localStorage.getItem("cart");
if (savedCart) {
    cart = JSON.parse(savedCart);
    updateCart();
}

// Hiển thị sản phẩm theo trang
function renderProducts(list = filteredProducts) {
    const productsDiv = document.getElementById("products");
    productsDiv.innerHTML = "";

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const paginatedItems = list.slice(start, end);

    paginatedItems.forEach(product => {
        const productDiv = document.createElement("div");
        productDiv.className = "product";
        productDiv.innerHTML = `
            <img src="${product.img}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>Giá: ${product.price.toLocaleString()}₫</p>
            <button onclick="addToCart(${product.id})">Thêm vào giỏ</button>
        `;
        productsDiv.appendChild(productDiv);
    });

    renderPagination(list);
}

// Phân trang
function renderPagination(list) {
    const paginationDiv = document.getElementById("pagination");
    paginationDiv.innerHTML = "";
    const pageCount = Math.ceil(list.length / itemsPerPage);

    for (let i = 1; i <= pageCount; i++) {
        const btn = document.createElement("button");
        btn.textContent = i;
        btn.className = i === currentPage ? "active" : "";
        btn.onclick = () => { currentPage = i; renderProducts(list); };
        paginationDiv.appendChild(btn);
    }
}

// Thêm vào giỏ
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const cartItem = cart.find(item => item.id === productId);
    if(cartItem) {
        cartItem.quantity += 1;
    } else {
        cart.push({...product, quantity: 1});
    }
    updateCart();
}

// Xóa sản phẩm
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    renderCartPopup();
}

// Thay đổi số lượng
function changeQuantity(productId, delta) {
    const cartItem = cart.find(item => item.id === productId);
    if(cartItem) {
        cartItem.quantity += delta;
        if(cartItem.quantity <= 0) removeFromCart(productId);
    }
    updateCart();
    renderCartPopup();
}

// Cập nhật giỏ hàng và lưu localStorage
function updateCart() {
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    cartCount.textContent = totalItems;
    cartTotal.textContent = totalPrice.toLocaleString();

    // Lưu giỏ hàng vào localStorage
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Hiển thị popup giỏ hàng
function toggleCart() {
    renderCartPopup();
    const popup = document.getElementById("cart-popup");
    popup.style.display = "flex";
}

function closeCart() {
    const popup = document.getElementById("cart-popup");
    popup.style.display = "none";
}

// Render popup giỏ hàng
function renderCartPopup() {
    const cartItemsDiv = document.getElementById("cart-items");
    cartItemsDiv.innerHTML = "";

    cart.forEach(item => {
        const itemDiv = document.createElement("div");
        itemDiv.className = "cart-item";
        itemDiv.innerHTML = `
            <span>${item.name} x ${item.quantity}</span>
            <div>
                <button onclick="changeQuantity(${item.id}, -1)">-</button>
                <button onclick="changeQuantity(${item.id}, 1)">+</button>
                <button onclick="removeFromCart(${item.id})">Xóa</button>
            </div>
        `;
        cartItemsDiv.appendChild(itemDiv);
    });

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    document.getElementById("cart-total-popup").textContent = total.toLocaleString();
}

// Tìm kiếm & lọc giá
function filterProducts() {
    const search = document.getElementById("search").value.toLowerCase();
    const minPrice = parseInt(document.getElementById("min-price").value) || 0;
    const maxPrice = parseInt(document.getElementById("max-price").value) || Infinity;

    filteredProducts = products.filter(product => {
        const matchesName = product.name.toLowerCase().includes(search);
        const matchesPrice = product.price >= minPrice && product.price <= maxPrice;
        return matchesName && matchesPrice;
    });

    currentPage = 1;
    renderProducts();
}

// Sắp xếp
function sortProducts() {
    const sortValue = document.getElementById("sort").value;
    if (sortValue === "asc") {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortValue === "desc") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }
    currentPage = 1;
    renderProducts();
}

// Khởi tạo
renderProducts();
