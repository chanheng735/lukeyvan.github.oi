
let products = JSON.parse(localStorage.getItem("products")) || [
  {
    id: 1,
    name: "iPhone 15 Pro",
    price: 650,
    image: "https://images.unsplash.com/photo-1696446701796-da61225697cc?w=600",
    category: "Electronics",
    description: "Good condition smartphone"
  },
  {
    id: 2,
    name: "Modern Fashion",
    price: 25,
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600",
    category: "Fashion",
    description: "Beautiful modern clothing"
  },
  {
    id: 3,
    name: "Modern Chair",
    price: 85,
    image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=600",
    category: "Home",
    description: "Comfortable home furniture"
  }
];

let selectedCategory = "All";

function saveProducts() {
  localStorage.setItem("products", JSON.stringify(products));
}

function renderProducts() {
  const list = document.getElementById("productList");
  const search = document.getElementById("search").value.toLowerCase();

  list.innerHTML = "";

  const filtered = products.filter(p => {
    const matchesSearch =
      p.name.toLowerCase().includes(search) ||
      p.description.toLowerCase().includes(search);

    const matchesCategory =
      selectedCategory === "All" ||
      p.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  if (filtered.length === 0) {
    list.innerHTML = "<p>No products found.</p>";
    return;
  }

  filtered.forEach(p => {
    list.innerHTML += `
      <div class="product-card">
        <img src="${escapeHTML(p.image)}"
             alt="${escapeHTML(p.name)}"
             onerror="this.src='https://placehold.co/600x400?text=Product'">
        <div class="product-info">
          <p>${escapeHTML(p.category)}</p>
          <h3>${escapeHTML(p.name)}</h3>
          <div class="price">$${Number(p.price).toFixed(2)}</div>
          <p>${escapeHTML(p.description)}</p>
          <button class="contact-btn"
            onclick="contactSeller('${encodeURIComponent(p.name)}')">
            Contact Seller
          </button>
        </div>
      </div>
    `;
  });
}

function filterCategory(category) {
  selectedCategory = category;
  renderProducts();
}

function toggleAdmin() {
  const panel = document.getElementById("adminPanel");
  panel.classList.toggle("hidden");

  if (!panel.classList.contains("hidden")) {
    panel.scrollIntoView({ behavior: "smooth" });
    renderAdmin();
  }
}

document.getElementById("productForm").addEventListener("submit", e => {
  e.preventDefault();

  const product = {
    id: Date.now(),
    name: document.getElementById("pName").value.trim(),
    price: Number(document.getElementById("pPrice").value),
    image: document.getElementById("pImage").value.trim(),
    category: document.getElementById("pCategory").value,
    description: document.getElementById("pDescription").value.trim()
  };

  if (!product.name || product.price <= 0 || !product.image) {
    alert("Please enter valid product information.");
    return;
  }

  products.unshift(product);
  saveProducts();
  renderProducts();
  renderAdmin();

  e.target.reset();
  alert("Product added successfully!");
});

function renderAdmin() {
  const area = document.getElementById("adminProducts");

  area.innerHTML = products.map(p => `
    <div class="admin-item">
      <span>${escapeHTML(p.name)} - $${Number(p.price).toFixed(2)}</span>
      <button class="delete-btn"
        onclick="deleteProduct(${p.id})">Delete</button>
    </div>
  `).join("");
}

function deleteProduct(id) {
  if (!confirm("Delete this product?")) return;

  products = products.filter(p => p.id !== id);
  saveProducts();
  renderProducts();
  renderAdmin();
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function contactSeller(product) {
  const name = decodeURIComponent(product);
  alert("Contact the seller about: " + name +
    "\nSeller messaging will be connected in the full version.");
}

function login(provider) {
  alert(provider +
    " login needs OAuth application credentials and server configuration.");
}

// Language switching
const translations = {
  en: {
    title: "Buy and Sell Everything",
    desc: "Cambodia's online marketplace. Find everything you need.",
    shop: "Explore Products",
    products: "Latest Products"
  },
  km: {
    title: "ទិញ និងលក់គ្រប់មុខទំនិញ",
    desc: "ទីផ្សារអនឡាញនៅកម្ពុជា។ ស្វែងរកអ្វីៗដែលអ្នកត្រូវការ។",
    shop: "ស្វែងរកផលិតផល",
    products: "ផលិតផលថ្មីៗ"
  }
};

function changeLanguage() {
  const lang = document.getElementById("language").value;
  const t = translations[lang];

  document.getElementById("heroTitle").textContent = t.title;
  document.getElementById("heroDesc").textContent = t.desc;
  document.getElementById("shopBtn").textContent = t.shop;
  document.getElementById("productTitle").textContent = t.products;
}

renderProducts();
