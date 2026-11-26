
// ROYAL 7 WEBSITE JAVASCRIPT

// Replace with your official WhatsApp number.
// Pakistan country code 92, without the + sign.

const WHATSAPP_NUMBER = "923000000000";

// PRODUCT DATABASE

const products = [
  {
    id: 1,
    name: "Royal Navy Wash & Wear",
    category: "wash-wear",
    tag: "BESTSELLER",
    price: 6500,
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85",
    detail: "Deep navy · Premium finish"
  },
  {
    id: 2,
    name: "Midnight Black Signature",
    category: "premium",
    tag: "SIGNATURE",
    price: 7200,
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=85",
    detail: "Classic black · Refined texture"
  },
  {
    id: 3,
    name: "Ivory Cotton Essential",
    category: "cotton",
    tag: "NEW ARRIVAL",
    price: 5900,
    image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=900&q=85",
    detail: "Soft ivory · Everyday comfort"
  },
  {
    id: 4,
    name: "Royal Beige Premium",
    category: "premium",
    tag: "LIMITED",
    price: 7800,
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=900&q=85",
    detail: "Warm beige · Elevated elegance"
  }
];

let cart = [];

const money = value =>
  "PKR " + Number(value).toLocaleString("en-PK");

// DISPLAY PRODUCTS

function renderProducts(list = products) {
  const grid = document.getElementById("productGrid");

  grid.innerHTML = "";

  if (!list.length) {
    grid.innerHTML =
      '<p class="no-results">No products found. Try another search.</p>';
    return;
  }

  list.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
      <div class="product-image-wrap">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="product-tag">${product.tag}</span>
        <button class="add-btn" data-add="${product.id}">Add to bag</button>
      </div>

      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.detail}</p>
        <div class="product-price">${money(product.price)}</div>
      </div>
    `;

    grid.appendChild(card);
  });
}

// DISPLAY CART

function renderCart() {
  const items = document.getElementById("cartItems");

  const count = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = money(total);

  if (!cart.length) {
    items.innerHTML =
      '<p class="empty-cart">Your bag is currently empty.</p>';
    return;
  }

  items.innerHTML = cart.map(item => `
    <div class="cart-row">
      <img src="${item.image}" alt="">
      <div>
        <strong>${item.name}</strong>
        <small>${money(item.price)} × ${item.quantity}</small>
      </div>
      <button class="remove-item" data-remove="${item.id}">Remove</button>
    </div>
  `).join("");
}

// OPEN AND CLOSE CART

function openCart() {
  document.getElementById("cartDrawer").classList.add("open");
  document.getElementById("drawerBackdrop").classList.add("open");
}

function closeCart() {
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("drawerBackdrop").classList.remove("open");
}

// PRODUCT AND FILTER EVENTS

document.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");

  if (addButton) {
    const product = products.find(
      p => p.id === Number(addButton.dataset.add)
    );

    const existing = cart.find(
      item => item.id === product.id
    );

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    renderCart();
    openCart();
  }

  const removeButton = event.target.closest("[data-remove]");

  if (removeButton) {
    cart = cart.filter(
      item => item.id !== Number(removeButton.dataset.remove)
    );

    renderCart();
  }

  const filterButton = event.target.closest("[data-filter]");

  if (filterButton) {
    document.querySelectorAll(".filter-btn").forEach(btn => {
      btn.classList.remove("active");
    });

    filterButton.classList.add("active");

    const category = filterButton.dataset.filter;

    renderProducts(
      category === "all"
        ? products
        : products.filter(p => p.category === category)
    );
  }
});

// CART CONTROLS

document.getElementById("cartToggle")
  .addEventListener("click", openCart);

document.getElementById("cartClose")
  .addEventListener("click", closeCart);

document.getElementById("drawerBackdrop")
  .addEventListener("click", closeCart);

// MOBILE NAVIGATION

document.getElementById("menuToggle")
  .addEventListener("click", () => {
    const nav = document.getElementById("mainNav");
    const open = nav.classList.toggle("open");

    document.getElementById("menuToggle")
      .setAttribute("aria-expanded", String(open));
  });

document.querySelectorAll("#mainNav a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("mainNav").classList.remove("open");

    document.getElementById("menuToggle")
      .setAttribute("aria-expanded", "false");
  });
});

// SEARCH

const searchPanel = document.getElementById("searchPanel");

document.getElementById("searchToggle")
  .addEventListener("click", () => {
    searchPanel.classList.toggle("open");

    if (searchPanel.classList.contains("open")) {
      document.getElementById("searchInput").focus();
    }
  });

document.getElementById("searchClose")
  .addEventListener("click", () => {
    searchPanel.classList.remove("open");
  });

document.getElementById("searchInput")
  .addEventListener("input", event => {
    const query = event.target.value.toLowerCase().trim();

    document.querySelectorAll(".filter-btn").forEach(btn => {
      btn.classList.remove("active");
    });

    document.querySelector('[data-filter="all"]')
      .classList.add("active");

    renderProducts(
      products.filter(product =>
        `${product.name} ${product.detail} ${product.category}`
          .toLowerCase()
          .includes(query)
      )
    );
  });

// WHATSAPP CHECKOUT

document.getElementById("checkoutBtn")
  .addEventListener("click", () => {
    if (!cart.length) {
      alert("Your bag is empty.");
      return;
    }

    const lines = cart.map(item =>
      `${item.name} — ${item.quantity} × ${money(item.price)}`
    );

    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const message = `Assalam-o-Alaikum ROYAL 7!

I would like to place an order:

${lines.join("\n")}

Total: ${money(total)}

Please confirm availability and delivery details.`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener"
    );
  });

// NEWSLETTER DEMO

document.getElementById("newsletterForm")
  .addEventListener("submit", event => {
    event.preventDefault();

    const email = document.getElementById("newsletterEmail").value.trim();

    document.getElementById("newsletterMessage").textContent =
      `Thank you! ${email} has been added to this demo list.`;

    event.target.reset();
  });

// FOOTER WHATSAPP

document.getElementById("whatsappLink")
  .addEventListener("click", event => {
    event.preventDefault();

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}`,
      "_blank",
      "noopener"
    );
  });

// CURRENT YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();

// INITIALIZE

renderProducts();
renderCart();
