const themeBtn = document.querySelector("#theme-btn");
const searchInput = document.querySelector("#search-bar");
const categoryFilter = document.querySelector("#category-filter");
const sortFilter = document.querySelector("#sort-filter");
const clearBtn = document.querySelector("#clear-btn");

const productContainer = document.querySelector(".product-container");
const productDetails = document.querySelector(".product-details");
const productDetailsContent = document.querySelector(
  ".product-details-content"
);
const productCloseBtn = document.querySelector(".product-close-btn");

let products = [];
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

// Fetching Data
const loadProducts = async () => {
  productContainer.innerHTML = "<h2>Loading products...</h2>";
  try {
    const res = await fetch("https://fakestoreapi.com/products");
    products = await res.json();

    displayProducts(products);
    loadCategories();
  } catch (error) {
    productContainer.innerHTML = "<h2>Failed to load products...</h2>";
  }
};

loadProducts();

// Dispalya Products
function displayProducts(res) {
  productContainer.innerHTML = "";

  res.forEach((product) => {
    const div = document.createElement("div");
    div.classList.add("product");

    // Favarite Icon
    const fav = document.createElement("span");
    fav.classList.add("favorite");
    fav.textContent = favorites.includes(product.id) ? "❤️" : "🤍";

    fav.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFav(product.id);
    });

    div.appendChild(fav);

    // Product Image
    const img = document.createElement("img");
    img.src = product.image;
    div.appendChild(img);

    // Title
    const h3 = document.createElement("h3");
    h3.textContent = product.title;
    div.appendChild(h3);

    // Price
    const p = document.createElement("p");
    p.textContent = "$" + product.price;
    div.appendChild(p);

    // View Button
    const btn = document.createElement("button");
    btn.textContent = "View Product";
    div.appendChild(btn);

    btn.addEventListener("click", () => openProductPopup(product));

    productContainer.appendChild(div);
  });
}

// Open View Button Producs Details
function openProductPopup(product) {
  productDetailsContent.innerHTML = `
        <h2 class="productName">${product.title}</h2>

        <img src="${product.image}" 
             style="width: 100%; height: 250px; object-fit: contain; margin-bottom:20px;">

        <div class="info-row">
            <span >Category:</span>
            <span >${product.category}</span>
        </div>

        <div class="info-row">
            <span> Rating:</span>
            <span>⭐ ${product.rating.rate} (${product.rating.count} reviews)</span>
        </div>

        <div class="info-row">
            <span>Price:</span>
            <span>$${product.price}</span>
        </div>

        <h3>Description:</h3>
        <p>${product.description}</p>
    `;

  productDetails.style.display = "block";
}

// Close popup
productCloseBtn.addEventListener("click", () => {
  productDetails.style.display = "none";
});

// Categary Filter
function loadCategories() {
  const categories = [...new Set(products.map((p) => p.category))];

  categories.forEach((cat) => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    categoryFilter.appendChild(option);
  });
}

// Filter Function
function filterProducts() {
  let searchValue = searchInput.value.toLowerCase();
  let category = categoryFilter.value;
  let sort = sortFilter.value;

  let filtered = products.filter(
    (p) =>
      p.title.toLowerCase().includes(searchValue) &&
      (category === "all" || p.category === category)
  );

  if (sort === "low-high") filtered.sort((a, b) => a.price - b.price);
  if (sort === "high-low") filtered.sort((a, b) => b.price - a.price);

  displayProducts(filtered);
}

searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);
sortFilter.addEventListener("change", filterProducts);

// Clear
clearBtn.addEventListener("click", () => {
  searchInput.value = "";
  categoryFilter.value = "all";
  sortFilter.value = "default";

  displayProducts(products);
});

// Theme toggele
document.getElementById("theme-btn").addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const icon = document.querySelector("#theme-btn i");

  if (document.body.classList.contains("dark")) {
    icon.classList.remove("fa-cloud-moon");
    icon.classList.add("fa-sun");
  } else {
    icon.classList.remove("fa-sun");
    icon.classList.add("fa-cloud-moon");
  }
});

// Favorite toggle
function toggleFav(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter((x) => x !== id);
  } else {
    favorites.push(id);
  }
  localStorage.setItem("favorites", JSON.stringify(favorites));
  filterProducts();
}
