const cart = [];
const bagCount = document.querySelector(".bag-count");
const drawerCount = document.querySelector(".drawer-count");
const cartDrawer = document.querySelector(".cart-drawer");
const overlay = document.querySelector(".overlay");
const cartItems = document.querySelector(".cart-items");
const cartTotal = document.querySelector(".cart-total");

function updateCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  bagCount.textContent = count;
  drawerCount.textContent = `(${count})`;
  cartTotal.textContent = `$${cart.reduce((sum, item) => sum + item.price * item.quantity, 0)}`;

  if (!cart.length) {
    cartItems.innerHTML = '<p class="cart-empty">Your bag is ready for something good.</p>';
    return;
  }

  cartItems.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <div class="cart-item-box">KK</div>
      <div>
        <h3>${item.name}</h3>
        <p>$${item.price} · Qty ${item.quantity}</p>
      </div>
      <button class="remove-item" type="button" data-index="${index}" aria-label="Remove ${item.name}">×</button>
    </div>
  `).join("");
}

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  overlay.classList.add("open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  overlay.classList.remove("open");
}

document.querySelectorAll(".quick-add").forEach(button => {
  button.addEventListener("click", () => {
    const name = button.dataset.name;
    const price = Number(button.dataset.price);
    const existing = cart.find(item => item.name === name);
    if (existing) existing.quantity += 1;
    else cart.push({ name, price, quantity: 1 });
    updateCart();
    openCart();
  });
});

document.querySelector(".bag-button").addEventListener("click", openCart);
document.querySelector(".cart-close").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

cartItems.addEventListener("click", event => {
  const removeButton = event.target.closest(".remove-item");
  if (!removeButton) return;
  cart.splice(Number(removeButton.dataset.index), 1);
  updateCart();
});

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(filter => filter.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".product-card").forEach(card => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

document.querySelectorAll(".heart-button").forEach(button => {
  button.addEventListener("click", () => {
    button.classList.toggle("active");
    button.textContent = button.classList.contains("active") ? "♥" : "♡";
  });
});

const searchPanel = document.querySelector(".search-panel");
document.querySelector(".search-button").addEventListener("click", () => {
  searchPanel.classList.add("open");
  searchPanel.setAttribute("aria-hidden", "false");
  searchPanel.querySelector("input").focus();
});
document.querySelector(".search-close").addEventListener("click", () => {
  searchPanel.classList.remove("open");
  searchPanel.setAttribute("aria-hidden", "true");
});

document.querySelector(".announcement button").addEventListener("click", event => {
  event.currentTarget.parentElement.remove();
});

document.querySelector(".checkout-button").addEventListener("click", () => {
  if (!cart.length) return;
  alert("This demo checkout is ready to connect to your payment provider.");
});

updateCart();
