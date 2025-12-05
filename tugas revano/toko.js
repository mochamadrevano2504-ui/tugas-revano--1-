// Shopping cart data
let cart = [];

// Initialize the shop page
document.addEventListener("DOMContentLoaded", function () {
  const yearElement = document.getElementById("year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  initializeShop();
  initializeFilters();
  initializeCartButtons();
});

// Initialize shop functionality
function initializeShop() {
  // Load cart from localStorage
  const savedCart = localStorage.getItem("petaniCart");
  if (savedCart) {
    cart = JSON.parse(savedCart);
    updateCartDisplay();
  }
}

// Initialize filter buttons
function initializeFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      // Remove active class from all buttons
      filterBtns.forEach((b) => b.classList.remove("active"));

      // Add active class to clicked button
      this.classList.add("active");

      // Show/hide product categories
      const category = this.getAttribute("data-category");
      filterProductsByCategory(category);
    });
  });
}

// Filter products by category
function filterProductsByCategory(category) {
  const categories = document.querySelectorAll(".product-category");

  categories.forEach((cat) => {
    if (category === "semua") {
      cat.style.display = "block";
    } else {
      const catId = cat.getAttribute("id");
      if (catId === `category-${category}`) {
        cat.style.display = "block";
        cat.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        cat.style.display = "none";
      }
    }
  });
}

// Initialize cart buttons
function initializeCartButtons() {
  const cartButtons = document.querySelectorAll(".btn-cart");

  cartButtons.forEach((btn, index) => {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      addToCart(index);
    });
  });

  // View cart button
  const viewCartBtn = document.getElementById("viewCartBtn");
  if (viewCartBtn) {
    viewCartBtn.addEventListener("click", function () {
      displayCartSummary();
    });
  }
}

// Add item to cart
function addToCart(productIndex) {
  const productCard = document.querySelectorAll(".product-card")[productIndex];
  const productName = productCard.querySelector("h3").textContent;
  const productPrice = productCard.querySelector(".price").textContent;

  // Extract price number from string (e.g., "Rp 55.000/kg" -> 55000)
  const priceMatch = productPrice.match(/\d+/g);
  const priceNumber = priceMatch ? parseInt(priceMatch.join("")) * 1000 : 0;

  // Check if item already in cart
  const existingItem = cart.find((item) => item.name === productName);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      name: productName,
      price: priceNumber,
      quantity: 1,
    });
  }

  saveCart();
  updateCartDisplay();
  showCartNotification();
}

// Save cart to localStorage
function saveCart() {
  localStorage.setItem("petaniCart", JSON.stringify(cart));
}

// Update cart display
function updateCartDisplay() {
  const cartCount = document.getElementById("cartCount");
  const cartTotal = document.getElementById("cartTotal");
  const navCartCount = document.getElementById("navCartCount");

  let totalItems = 0;
  let totalPrice = 0;

  cart.forEach((item) => {
    totalItems += item.quantity;
    totalPrice += item.price * item.quantity;
  });

  if (cartCount) {
    cartCount.textContent = totalItems;
  }

  // Update navigation badge if present
  if (navCartCount) {
    navCartCount.textContent = totalItems;
    if (totalItems > 0) {
      navCartCount.style.display = "inline-block";
    } else {
      navCartCount.style.display = "none";
    }
  }

  if (cartTotal) {
    cartTotal.textContent = formatCurrency(totalPrice);
  }
}

// Format currency to Indonesian Rupiah
function formatCurrency(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(amount);
}

// Show cart notification
function showCartNotification() {
  // Create notification element
  const notification = document.createElement("div");
  notification.className = "cart-notification";
  notification.textContent = "✓ Produk ditambahkan ke keranjang";
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: #2e7d32;
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 8px;
    font-weight: 600;
    z-index: 1000;
    animation: slideIn 0.3s ease-out;
  `;

  document.body.appendChild(notification);

  // Remove after 2 seconds
  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease-out";
    setTimeout(() => notification.remove(), 300);
  }, 2000);
}

// Display cart summary
function displayCartSummary() {
  if (cart.length === 0) {
    alert(
      "Keranjang Anda kosong. Tambahkan produk untuk melanjutkan pembelian."
    );
    return;
  }

  let cartContent = "📦 RINGKASAN KERANJANG ANDA\n\n";
  let totalPrice = 0;

  cart.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    cartContent += `${index + 1}. ${item.name}\n`;
    cartContent += `   ${item.quantity}x @ ${formatCurrency(
      item.price
    )} = ${formatCurrency(itemTotal)}\n\n`;
    totalPrice += itemTotal;
  });

  cartContent += `\n━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
  cartContent += `TOTAL: ${formatCurrency(totalPrice)}\n`;
  cartContent += `━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
  cartContent += `✓ Hubungi WhatsApp untuk melakukan pemesanan\n`;
  cartContent += `✓ Kami siap membantu Anda!`;

  alert(cartContent);
}

// Search functionality
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

if (searchInput && searchBtn) {
  searchBtn.addEventListener("click", performSearch);

  searchInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      performSearch();
    }
  });
}

function performSearch() {
  const searchTerm = searchInput.value.toLowerCase().trim();

  if (!searchTerm) {
    alert("Masukkan kata kunci pencarian");
    return;
  }

  const productCards = document.querySelectorAll(".product-card");
  let foundCount = 0;

  productCards.forEach((card) => {
    const productName = card.querySelector("h3").textContent.toLowerCase();
    const productDesc = card
      .querySelector(".product-desc")
      .textContent.toLowerCase();

    if (productName.includes(searchTerm) || productDesc.includes(searchTerm)) {
      card.style.display = "block";
      foundCount++;
    } else {
      card.style.display = "none";
    }
  });

  if (foundCount === 0) {
    alert(
      `Tidak ada produk yang cocok untuk "${searchTerm}". Coba kata kunci lain.`
    );
  } else {
    alert(`Ditemukan ${foundCount} produk`);
  }
}

// Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Add CSS animation for notifications
const style = document.createElement("style");
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);
