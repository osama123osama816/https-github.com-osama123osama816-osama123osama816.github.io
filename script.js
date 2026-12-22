const products = [
  { id: 1, name: "قميص كتّان طبيعي", category: "ملابس", price: 890, tag: "جديد", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85" },
  { id: 2, name: "حقيبة كروس ناعمة", category: "حقائب", price: 1250, tag: "الأكثر مبيعًا", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85" },
  { id: 3, name: "فستان حرير صيفي", category: "ملابس", price: 1480, tag: "حصري", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=85" },
  { id: 4, name: "نظارة شمسية كلاسيك", category: "إكسسوارات", price: 720, tag: "جديد", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85" },
  { id: 5, name: "بلوزة أوف وايت", category: "ملابس", price: 980, tag: "", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85" },
  { id: 6, name: "حقيبة يد جلدية", category: "حقائب", price: 1650, tag: "محدود", image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=900&q=85" },
  { id: 7, name: "ساعة ذهبية رفيعة", category: "إكسسوارات", price: 2100, tag: "جديد", image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=85" },
  { id: 8, name: "جاكيت محبوك خفيف", category: "ملابس", price: 1320, tag: "", image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85" }
];

const cart = new Map();
const productGrid = document.getElementById("productGrid");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");

const formatPrice = value => new Intl.NumberFormat("ar-EG").format(value) + " ج.م";

function renderProducts(items = products) {
  productGrid.innerHTML = items.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ""}
        <button class="wishlist" aria-label="إضافة للمفضلة" data-wishlist="${product.id}">♡</button>
        <button class="quick-add" data-add="${product.id}">أضف للسلة</button>
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <span class="product-category">${product.category}</span>
        <strong class="product-price">${formatPrice(product.price)}</strong>
      </div>
    </article>
  `).join("");
}

function openCart() {
  cartDrawer.classList.add("open");
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  cartDrawer.classList.remove("open");
  overlay.classList.remove("open");
  document.body.style.overflow = "";
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 1800);
}

function renderCart() {
  const items = [...cart.values()];
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("drawerCount").textContent = `(${count})`;
  document.getElementById("cartTotal").textContent = formatPrice(total);

  if (!items.length) {
    document.getElementById("cartItems").innerHTML = '<div class="empty-cart"><span>سلتك فارغة حاليًا</span></div>';
    return;
  }

  document.getElementById("cartItems").innerHTML = items.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div>
        <h3>${item.name}</h3>
        <span class="cart-item-price">${formatPrice(item.price)}</span>
        <div class="quantity">
          <button data-minus="${item.id}" aria-label="تقليل الكمية">−</button>
          <span>${item.quantity}</span>
          <button data-plus="${item.id}" aria-label="زيادة الكمية">+</button>
        </div>
      </div>
      <button class="remove-item" data-remove="${item.id}" aria-label="حذف">×</button>
    </div>
  `).join("");
}

function addToCart(id) {
  const product = products.find(item => item.id === id);
  const existing = cart.get(id);
  cart.set(id, existing ? { ...existing, quantity: existing.quantity + 1 } : { ...product, quantity: 1 });
  renderCart();
  showToast("تمت الإضافة للسلة");
}

renderProducts();
renderCart();

productGrid.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  const wishlist = event.target.closest("[data-wishlist]");
  if (addButton) addToCart(Number(addButton.dataset.add));
  if (wishlist) {
    wishlist.classList.toggle("liked");
    wishlist.textContent = wishlist.classList.contains("liked") ? "♥" : "♡";
  }
});

document.getElementById("cartItems").addEventListener("click", event => {
  const plus = event.target.closest("[data-plus]");
  const minus = event.target.closest("[data-minus]");
  const remove = event.target.closest("[data-remove]");
  if (plus) {
    const id = Number(plus.dataset.plus);
    cart.get(id).quantity++;
  }
  if (minus) {
    const id = Number(minus.dataset.minus);
    cart.get(id).quantity--;
    if (cart.get(id).quantity === 0) cart.delete(id);
  }
  if (remove) cart.delete(Number(remove.dataset.remove));
  if (plus || minus || remove) renderCart();
});

document.getElementById("cartToggle").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

document.getElementById("filters").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  document.querySelectorAll(".filter").forEach(filter => filter.classList.remove("active"));
  button.classList.add("active");
  const category = button.dataset.category;
  renderProducts(category === "الكل" ? products : products.filter(product => product.category === category));
});

document.querySelectorAll("[data-category-link]").forEach(link => {
  link.addEventListener("click", () => {
    const category = link.dataset.categoryLink;
    document.querySelectorAll(".filter").forEach(filter => {
      filter.classList.toggle("active", filter.dataset.category === category);
    });
    renderProducts(products.filter(product => product.category === category));
  });
});

const searchBar = document.getElementById("searchBar");
document.getElementById("searchToggle").addEventListener("click", () => searchBar.classList.toggle("open"));
document.getElementById("searchClose").addEventListener("click", () => searchBar.classList.remove("open"));
document.getElementById("searchInput").addEventListener("input", event => {
  const query = event.target.value.trim();
  renderProducts(query ? products.filter(product => `${product.name} ${product.category}`.includes(query)) : products);
  document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.querySelector(".nav").classList.toggle("open");
});

document.getElementById("newsletterForm").addEventListener("submit", event => {
  event.preventDefault();
  showToast("تم الاشتراك بنجاح");
  event.target.reset();
});

document.getElementById("checkoutButton").addEventListener("click", () => {
  if (!cart.size) {
    showToast("السلة فارغة");
    return;
  }
  showToast("سيتم ربط الدفع قريبًا");
});