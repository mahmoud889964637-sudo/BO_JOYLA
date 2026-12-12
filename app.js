
document.addEventListener("DOMContentLoaded", () => {

  // تحديث عدد المنتجات في السلة
  function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("saudi_cart") || "[]");
    document.querySelectorAll(".cart-count").forEach(el => {
      el.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    });
  }

  // إضافة منتج للسلة
  window.addToCart = function(product) {
    let cart = JSON.parse(localStorage.getItem("saudi_cart") || "[]");

    const existing = cart.find(item => item.id === product.id);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        ...product,
        quantity: 1
      });
    }

    localStorage.setItem("saudi_cart", JSON.stringify(cart));

    updateCartCount();
    alert("🛍️ تمت إضافة المنتج إلى سلة التسوق بنجاح!");
  };

  // حذف منتج من السلة
  window.removeFromCart = function(id) {
    let cart = JSON.parse(localStorage.getItem("saudi_cart") || "[]");
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem("saudi_cart", JSON.stringify(cart));
    location.reload();
  };

  // تغيير كمية المنتج
  window.changeQuantity = function(id, amount) {
    let cart = JSON.parse(localStorage.getItem("saudi_cart") || "[]");

    const item = cart.find(product => product.id === id);

    if (item) {
      item.quantity += amount;

      if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
      }
    }

    localStorage.setItem("saudi_cart", JSON.stringify(cart));
    location.reload();
  };

  // إظهار المنتجات في السلة
  window.renderCart = function() {
    const container = document.getElementById("cart-items");
    const totalElement = document.getElementById("cart-total");

    if (!container || !totalElement) return;

    const cart = JSON.parse(localStorage.getItem("saudi_cart") || "[]");

    if (cart.length === 0) {
      container.innerHTML = "<p>🛒 سلتك فارغة حاليًا</p>";
      totalElement.textContent = "0 ر.س";
      return;
    }

    let total = 0;

    container.innerHTML = cart.map(item => {
      total += item.price * item.quantity;

      return `
        <div class="cart-product">
          <img src="${item.image}" alt="${item.name}">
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
