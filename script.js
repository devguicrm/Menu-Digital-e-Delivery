const WHATSAPP_NUMBER = "5541999999999";
const DELIVERY_FEE = 6;

const products = [
  {
    id: 1,
    name: "Burger Clássico",
    category: "lanches",
    icon: "🍔",
    description: "Pão brioche, hambúrguer artesanal, queijo, alface, tomate e molho especial.",
    price: 24.9
  },
  {
    id: 2,
    name: "Burger Bacon",
    category: "lanches",
    icon: "🥓",
    description: "Hambúrguer artesanal, cheddar, bacon crocante, cebola caramelizada e molho da casa.",
    price: 29.9
  },
  {
    id: 3,
    name: "X-Salada",
    category: "lanches",
    icon: "🥪",
    description: "Lanche tradicional com carne, queijo, presunto, ovo, alface, tomate e maionese.",
    price: 22.9
  },
  {
    id: 4,
    name: "Pizza Calabresa",
    category: "pizzas",
    icon: "🍕",
    description: "Mussarela, calabresa fatiada, cebola, azeitonas e orégano.",
    price: 49.9
  },
  {
    id: 5,
    name: "Pizza Quatro Queijos",
    category: "pizzas",
    icon: "🧀",
    description: "Mussarela, provolone, parmesão, catupiry e molho de tomate artesanal.",
    price: 54.9
  },
  {
    id: 6,
    name: "Pizza Frango Catupiry",
    category: "pizzas",
    icon: "🍗",
    description: "Frango desfiado, catupiry, milho, mussarela e orégano.",
    price: 56.9
  },
  {
    id: 7,
    name: "Coca-Cola 2L",
    category: "bebidas",
    icon: "🥤",
    description: "Refrigerante Coca-Cola 2 litros gelado.",
    price: 13.9
  },
  {
    id: 8,
    name: "Suco Natural",
    category: "bebidas",
    icon: "🧃",
    description: "Suco natural de laranja, limão ou maracujá.",
    price: 9.9
  },
  {
    id: 9,
    name: "Água Mineral",
    category: "bebidas",
    icon: "💧",
    description: "Água mineral sem gás 500ml.",
    price: 4.9
  },
  {
    id: 10,
    name: "Brownie",
    category: "sobremesas",
    icon: "🍫",
    description: "Brownie de chocolate com casquinha crocante e recheio macio.",
    price: 12.9
  },
  {
    id: 11,
    name: "Pudim",
    category: "sobremesas",
    icon: "🍮",
    description: "Pudim artesanal com calda de caramelo.",
    price: 10.9
  },
  {
    id: 12,
    name: "Combo Casal",
    category: "combos",
    icon: "🍟",
    description: "2 burgers clássicos, batata grande e refrigerante 2L.",
    price: 69.9
  },
  {
    id: 13,
    name: "Combo Família",
    category: "combos",
    icon: "👨‍👩‍👧‍👦",
    description: "Pizza grande, porção de batata, refrigerante 2L e sobremesa.",
    price: 89.9
  }
];

let cart = JSON.parse(localStorage.getItem("menuDeliveryCart")) || [];
let activeCategory = "todos";
let searchTerm = "";

const menuGrid = document.getElementById("menuGrid");
const categoryButtons = document.querySelectorAll(".category-btn");
const searchInput = document.getElementById("searchInput");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const openCart = document.getElementById("openCart");
const openCartHero = document.getElementById("openCartHero");
const floatingCart = document.getElementById("floatingCart");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const floatingCartCount = document.getElementById("floatingCartCount");
const subtotalElement = document.getElementById("subtotal");
const deliveryFeeElement = document.getElementById("deliveryFee");
const totalElement = document.getElementById("total");
const checkoutBtn = document.getElementById("checkoutBtn");
const clearCartBtn = document.getElementById("clearCart");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function formatCurrency(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function getCategoryLabel(category) {
  const labels = {
    lanches: "Lanches",
    pizzas: "Pizzas",
    bebidas: "Bebidas",
    sobremesas: "Sobremesas",
    combos: "Combos"
  };

  return labels[category] || category;
}

function renderProducts() {
  const filteredProducts = products.filter((product) => {
    const matchesCategory = activeCategory === "todos" || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  if (!filteredProducts.length) {
    menuGrid.innerHTML = `<p class="empty-cart">Nenhum item encontrado no cardápio.</p>`;
    return;
  }

  menuGrid.innerHTML = filteredProducts.map((product) => `
    <article class="product-card reveal visible">
      <div class="product-image">${product.icon}</div>
      <div class="product-body">
        <span class="product-category">${getCategoryLabel(product.category)}</span>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-footer">
          <span class="price">${formatCurrency(product.price)}</span>
          <button class="add-btn" onclick="addToCart(${product.id})">
            <i class="fa-solid fa-plus"></i> Adicionar
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

function saveCart() {
  localStorage.setItem("menuDeliveryCart", JSON.stringify(cart));
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  renderCart();
  openCartDrawer();
}

function increaseQuantity(productId) {
  const item = cart.find((cartItem) => cartItem.id === productId);

  if (item) {
    item.quantity += 1;
  }

  saveCart();
  renderCart();
}

function decreaseQuantity(productId) {
  const item = cart.find((cartItem) => cartItem.id === productId);

  if (!item) return;

  item.quantity -= 1;

  if (item.quantity <= 0) {
    cart = cart.filter((cartItem) => cartItem.id !== productId);
  }

  saveCart();
  renderCart();
}

function getSubtotal() {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function renderCart() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = getSubtotal();
  const deliveryType = document.getElementById("deliveryType")?.value || "Entrega";
  const deliveryFee = deliveryType === "Entrega" && subtotal > 0 ? DELIVERY_FEE : 0;
  const total = subtotal + deliveryFee;

  cartCount.textContent = totalItems;
  floatingCartCount.textContent = totalItems;
  subtotalElement.textContent = formatCurrency(subtotal);
  deliveryFeeElement.textContent = formatCurrency(deliveryFee);
  totalElement.textContent = formatCurrency(total);

  if (!cart.length) {
    cartItems.innerHTML = `<div class="empty-cart">Seu carrinho está vazio.</div>`;
    return;
  }

  cartItems.innerHTML = cart.map((item) => `
    <div class="cart-item">
      <div class="cart-item-icon">${item.icon}</div>
      <div>
        <h4>${item.name}</h4>
        <p>${formatCurrency(item.price)} x ${item.quantity}</p>
      </div>
      <div class="qty-control">
        <button onclick="decreaseQuantity(${item.id})">-</button>
        <strong>${item.quantity}</strong>
        <button onclick="increaseQuantity(${item.id})">+</button>
      </div>
    </div>
  `).join("");
}

function openCartDrawer() {
  cartDrawer.classList.add("open");
  overlay.classList.add("show");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCartDrawer() {
  cartDrawer.classList.remove("open");
  overlay.classList.remove("show");
  cartDrawer.setAttribute("aria-hidden", "true");
}

function checkout() {
  if (!cart.length) {
    alert("Adicione pelo menos um item ao carrinho.");
    return;
  }

  const customerName = document.getElementById("customerName").value.trim();
  const customerPhone = document.getElementById("customerPhone").value.trim();
  const deliveryType = document.getElementById("deliveryType").value;
  const customerAddress = document.getElementById("customerAddress").value.trim();
  const paymentMethod = document.getElementById("paymentMethod").value;
  const orderNotes = document.getElementById("orderNotes").value.trim();

  if (!customerName || !customerPhone) {
    alert("Preencha nome e telefone para finalizar o pedido.");
    return;
  }

  if (deliveryType === "Entrega" && !customerAddress) {
    alert("Informe o endereço para entrega.");
    return;
  }

  const subtotal = getSubtotal();
  const deliveryFee = deliveryType === "Entrega" ? DELIVERY_FEE : 0;
  const total = subtotal + deliveryFee;

  const itemsText = cart.map((item) => {
    return `• ${item.quantity}x ${item.name} - ${formatCurrency(item.price * item.quantity)}`;
  }).join("%0A");

  const message = `Olá! Gostaria de fazer um pedido:%0A%0A${itemsText}%0A%0A` +
    `Subtotal: ${formatCurrency(subtotal)}%0A` +
    `Entrega: ${formatCurrency(deliveryFee)}%0A` +
    `Total: ${formatCurrency(total)}%0A%0A` +
    `Nome: ${customerName}%0A` +
    `Telefone: ${customerPhone}%0A` +
    `Tipo: ${deliveryType}%0A` +
    `Endereço: ${customerAddress || "Retirada no balcão"}%0A` +
    `Pagamento: ${paymentMethod}%0A` +
    `Observações: ${orderNotes || "Nenhuma"}`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
}

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    categoryButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    activeCategory = button.dataset.category;
    renderProducts();
  });
});

searchInput.addEventListener("input", (event) => {
  searchTerm = event.target.value;
  renderProducts();
});

openCart.addEventListener("click", openCartDrawer);
openCartHero.addEventListener("click", openCartDrawer);
floatingCart.addEventListener("click", openCartDrawer);
closeCart.addEventListener("click", closeCartDrawer);
overlay.addEventListener("click", closeCartDrawer);
checkoutBtn.addEventListener("click", checkout);
clearCartBtn.addEventListener("click", () => {
  cart = [];
  saveCart();
  renderCart();
});

document.getElementById("deliveryType").addEventListener("change", renderCart);

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.12 });

reveals.forEach((item) => observer.observe(item));

renderProducts();
renderCart();
