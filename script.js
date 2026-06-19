const products = [
  {
    id: 1,
    title: "Classic White T-Shirt",
    category: "T-Shirt",
    price: 499,
    mrp: 999,
    rating: 4.3,
    reviews: 12453,
    badge: "Bestseller",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    description: "Soft cotton everyday t-shirt with a clean fit and premium comfort."
  },
  {
    id: 2,
    title: "Urban Black Hoodie",
    category: "Hoodie",
    price: 1299,
    mrp: 2499,
    rating: 4.5,
    reviews: 8234,
    badge: "Trending",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
    description: "Warm fleece hoodie designed for streetwear lovers and casual comfort."
  },
  {
    id: 3,
    title: "Denim Blue Jacket",
    category: "Jacket",
    price: 1999,
    mrp: 3999,
    rating: 4.4,
    reviews: 5671,
    badge: "New",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80",
    description: "Stylish denim jacket with a timeless cut and durable premium fabric."
  },
  {
    id: 4,
    title: "Slim Fit Jeans",
    category: "Jeans",
    price: 1099,
    mrp: 2199,
    rating: 4.2,
    reviews: 9821,
    badge: "Hot",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80",
    description: "Stretchable slim fit jeans for a modern look and all-day flexibility."
  },
  {
    id: 5,
    title: "Minimal Sneakers",
    category: "Shoes",
    price: 1799,
    mrp: 3499,
    rating: 4.6,
    reviews: 14320,
    badge: "Premium",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    description: "Clean silhouette sneakers that match both casual and elevated outfits."
  },
  {
    id: 6,
    title: "Oversized Beige Tee",
    category: "T-Shirt",
    price: 599,
    mrp: 1199,
    rating: 4.1,
    reviews: 3456,
    badge: "Fresh",
    image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=800&q=80",
    description: "Relaxed oversized tee crafted for a trendy modern streetwear aesthetic."
  },
  {
    id: 7,
    title: "Winter Essential Hoodie",
    category: "Hoodie",
    price: 1499,
    mrp: 2999,
    rating: 4.5,
    reviews: 6789,
    badge: "Cozy",
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80",
    description: "Heavyweight hoodie ideal for cool evenings and laid-back layering."
  },
  {
    id: 8,
    title: "Dark Wash Jeans",
    category: "Jeans",
    price: 1299,
    mrp: 2599,
    rating: 4.3,
    reviews: 7654,
    badge: "Classic",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
    description: "Elegant dark wash jeans with versatile styling and durable stitching."
  }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

const productsGrid = document.getElementById("productsGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortFilter = document.getElementById("sortFilter");
const resultsCount = document.getElementById("resultsCount");
const categoryNav = document.getElementById("categoryNav");
const cartCount = document.getElementById("cartCount");
const wishlistCount = document.getElementById("wishlistCount");
const cartDrawer = document.getElementById("cartDrawer");
const cartBtn = document.getElementById("cartBtn");
const closeCart = document.getElementById("closeCart");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const checkoutItems = document.getElementById("checkoutItems");
const checkoutItemCount = document.getElementById("checkoutItemCount");
const checkoutSubtotal = document.getElementById("checkoutSubtotal");
const checkoutDiscount = document.getElementById("checkoutDiscount");
const checkoutTotal = document.getElementById("checkoutTotal");
const shippingFee = document.getElementById("shippingFee");
const savingsNote = document.getElementById("savingsNote");
const checkoutForm = document.getElementById("checkoutForm");
const orderMessage = document.getElementById("orderMessage");
const productModal = document.getElementById("productModal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");
const goCheckout = document.getElementById("goCheckout");

function formatINR(amount) {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

function formatReviews(count) {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}k`;
  }
  return `${count}`;
}

function discountPercent(price, mrp) {
  return Math.round(((mrp - price) / mrp) * 100);
}

function saveState() {
  localStorage.setItem("cart", JSON.stringify(cart));
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
}

function updateCounts() {
  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalCartItems;
  wishlistCount.textContent = wishlist.length;
}

function getFilteredProducts() {
  let filtered = [...products];
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;
  const selectedSort = sortFilter.value;

  if (searchTerm) {
    filtered = filtered.filter(product =>
      product.title.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm)
    );
  }

  if (selectedCategory !== "all") {
    filtered = filtered.filter(product => product.category === selectedCategory);
  }

  if (selectedSort === "low-high") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (selectedSort === "high-low") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (selectedSort === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  return filtered;
}

function renderProducts() {
  const filteredProducts = getFilteredProducts();

  resultsCount.textContent = filteredProducts.length
    ? `Showing ${filteredProducts.length} of ${products.length} products`
    : "No products match your filters";

  if (!filteredProducts.length) {
    productsGrid.innerHTML = `<div class="empty-state">No products found. Try a different search or filter.</div>`;
    return;
  }

  productsGrid.innerHTML = filteredProducts.map(product => {
    const isWishlisted = wishlist.includes(product.id);
    const discount = discountPercent(product.price, product.mrp);

    return `
      <div class="product-card">
        <div class="product-image">
          <span class="product-tag">${product.badge}</span>
          <img src="${product.image}" alt="${product.title}">
          <button class="wishlist-toggle ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${product.id})">${isWishlisted ? '♥' : '♡'}</button>
        </div>
        <div class="product-content">
          <span class="product-category">${product.category}</span>
          <h3 class="product-title">${product.title}</h3>
          <span class="product-rating">${product.rating} ★<span class="reviews">(${formatReviews(product.reviews)})</span></span>
          <div class="price-row">
            <span class="price-now">${formatINR(product.price)}</span>
            <span class="price-mrp">${formatINR(product.mrp)}</span>
            <span class="price-discount">${discount}% off</span>
          </div>
          <span class="free-delivery-tag">Free Delivery</span>
          <div class="product-actions">
            <button onclick="openModal(${product.id})">View Details</button>
            <button class="add-cart" onclick="addToCart(${product.id})">Add to Cart</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function addToCart(productId) {
  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    const product = products.find(p => p.id === productId);
    cart.push({ ...product, quantity: 1 });
  }

  saveState();
  updateCounts();
  renderCart();
  renderCheckout();
}

function toggleWishlist(productId) {
  if (wishlist.includes(productId)) {
    wishlist = wishlist.filter(id => id !== productId);
  } else {
    wishlist.push(productId);
  }

  saveState();
  updateCounts();
  renderProducts();
}

function renderCart() {
  if (!cart.length) {
    cartItems.innerHTML = `<div class="empty-state cart-empty">Your cart is empty.</div>`;
    cartTotal.textContent = "₹0";
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.title}">
      <div class="cart-item-info">
        <h4>${item.title}</h4>
        <p>${formatINR(item.price)} x ${item.quantity}</p>
        <div class="qty-controls">
          <button onclick="changeQty(${item.id}, -1)">-</button>
          <span>${item.quantity}</span>
          <button onclick="changeQty(${item.id}, 1)">+</button>
        </div>
        <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    </div>
  `).join("");

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotal.textContent = formatINR(total);
}

function renderCheckout() {
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalMrp = cart.reduce((sum, item) => sum + item.mrp * item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = subtotalMrp - subtotal;
  const total = subtotal;

  checkoutItemCount.textContent = itemCount;
  checkoutSubtotal.textContent = formatINR(subtotalMrp);
  checkoutDiscount.textContent = `− ${formatINR(discount)}`;
  checkoutTotal.textContent = formatINR(total);

  if (!cart.length) {
    checkoutItems.innerHTML = `<div class="empty-state cart-empty">No items in checkout.</div>`;
    savingsNote.textContent = "";
    return;
  }

  checkoutItems.innerHTML = cart.map(item => `
    <div class="order-item">
      <img src="${item.image}" alt="${item.title}">
      <div class="order-item-info">
        <strong>${item.title}</strong>
        <p>Qty: ${item.quantity}</p>
      </div>
      <strong>${formatINR(item.price * item.quantity)}</strong>
    </div>
  `).join("");

  savingsNote.textContent = discount > 0 ? `🎉 Your Total Savings on this order: ${formatINR(discount)}` : "";
}

function changeQty(productId, delta) {
  const item = cart.find(product => product.id === productId);
  if (!item) return;

  item.quantity += delta;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== productId);
  }

  saveState();
  updateCounts();
  renderCart();
  renderCheckout();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveState();
  updateCounts();
  renderCart();
  renderCheckout();
}

function openCart() {
  cartDrawer.classList.add("open");
  overlay.classList.add("show");
}

function closeCartDrawer() {
  cartDrawer.classList.remove("open");
  overlay.classList.remove("show");
}

function openModal(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const discount = discountPercent(product.price, product.mrp);

  modalBody.innerHTML = `
    <div class="modal-layout">
      <img src="${product.image}" alt="${product.title}">
      <div class="modal-info">
        <span class="product-category">${product.category}</span>
        <h2>${product.title}</h2>
        <span class="product-rating">${product.rating} ★<span class="reviews">(${formatReviews(product.reviews)} ratings)</span></span>
        <div class="price-row">
          <span class="price-now">${formatINR(product.price)}</span>
          <span class="price-mrp">${formatINR(product.mrp)}</span>
          <span class="price-discount">${discount}% off</span>
        </div>
        <p class="modal-desc">${product.description}</p>
        <div class="modal-actions">
          <button class="btn btn-secondary" onclick="addToCart(${product.id}); closeProductModal();">Add to Cart</button>
          <button class="btn btn-cta" onclick="toggleWishlist(${product.id}); renderProducts();">Wishlist</button>
        </div>
      </div>
    </div>
  `;

  productModal.classList.add("show");
  overlay.classList.add("show");
}

function closeProductModal() {
  productModal.classList.remove("show");
  if (!cartDrawer.classList.contains("open")) {
    overlay.classList.remove("show");
  }
}

checkoutForm.addEventListener("submit", function (e) {
  e.preventDefault();

  if (!cart.length) {
    orderMessage.textContent = "Your cart is empty. Please add products before placing an order.";
    orderMessage.style.color = "#ff6161";
    return;
  }

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const city = document.getElementById("city").value.trim();
  const address = document.getElementById("address").value.trim();

  if (!fullName || !email || !phone || !city || !address) {
    orderMessage.textContent = "Please fill in all checkout fields.";
    orderMessage.style.color = "#ff6161";
    return;
  }

  orderMessage.textContent = `Order placed successfully. Thank you, ${fullName}!`;
  orderMessage.style.color = "#388e3c";

  cart = [];
  saveState();
  updateCounts();
  renderCart();
  renderCheckout();
  checkoutForm.reset();
});

cartBtn.addEventListener("click", openCart);
closeCart.addEventListener("click", closeCartDrawer);
closeModal.addEventListener("click", closeProductModal);

overlay.addEventListener("click", () => {
  closeCartDrawer();
  closeProductModal();
});

goCheckout.addEventListener("click", () => {
  closeCartDrawer();
});

searchInput.addEventListener("input", renderProducts);
categoryFilter.addEventListener("change", () => {
  syncCategoryPills(categoryFilter.value);
  renderProducts();
});
sortFilter.addEventListener("change", renderProducts);

function syncCategoryPills(value) {
  document.querySelectorAll(".cat-pill[data-cat]").forEach(pill => {
    pill.classList.toggle("active", pill.dataset.cat === value);
  });
}

categoryNav.querySelectorAll(".cat-pill[data-cat]").forEach(pill => {
  pill.addEventListener("click", () => {
    categoryFilter.value = pill.dataset.cat;
    syncCategoryPills(pill.dataset.cat);
    renderProducts();
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  });
});

updateCounts();
renderProducts();
renderCart();
renderCheckout();
