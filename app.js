
document.addEventListener("DOMContentLoaded", () => {

  // تشغيل التطبيق وتجهيز التخزين
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js")
        .catch(error => console.error("Service Worker:", error));
    });
  }

  function getCart() {
    try {
      return JSON.parse(localStorage.getItem("saudi_cart") || "[]");
    } catch {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem("saudi_cart", JSON.stringify(cart));
  }

  function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);

    document.querySelectorAll(".cart-count").forEach(element => {
      element.textContent = count;
    });
  }

  // إضافة منتج
  window.addToCart = function(product) {
    const cart = getCart();
    const existing = cart.find(item => item.id === product.id);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    saveCart(cart);
    updateCartCount();
    alert("🛍️ تمت إضافة المنتج إلى السلة!");
  };

  // حذف منتج
  window.removeFromCart = function(id) {
    const cart = getCart().filter(item => item.id !== id);
    saveCart(cart);
    location.reload();
  };

  // تغيير الكمية
  window.changeQuantity = function(id, amount) {
    const cart = getCart();
    const item = cart.find(product => product.id === id);

    if (item) {
      item.quantity += amount;

      if (item.quantity <= 0) {
        const index = cart.indexOf(item);
        cart.splice(index, 1);
      }
    }

    saveCart(cart);
    location.reload();
  };

  // عرض السلة
  window.renderCart = function() {
    const container = document.getElementById("cart-items");
    const totalElement = document.getElementById("cart-total");

    if (!container || !totalElement) return;

    const cart = getCart();

    if (cart.length === 0) {
      container.innerHTML = '<div class="empty">🛒 سلتك فارغة حاليًا</div>';
      totalElement.textContent = "0 ر.س";
      return;
    }

    let total = 0;

    container.innerHTML = cart.map(item => {
      total += item.price * item.quantity;

      return `
        <div class="cart-product">
          <img src="${item.image}" alt="">
          <div>
            <h3>${item.name}</h3>
            <p>${item.price} ر.س</p>
            <button onclick="changeQuantity('${item.id}',-1)">➖</button>
            <span>${item.quantity}</span>
            <button onclick="changeQuantity('${item.id}',1)">➕</button>
            <button onclick="removeFromCart('${item.id}')">🗑️ حذف</button>
          </div>
        </div>
      `;
    }).join("");

    totalElement.textContent = total.toFixed(2) + " ر.س";
  };

  updateCartCount();
  renderCart();

});
