const LS_KEY = "EproductList";
let EproductList = [];
try {
  const raw = localStorage.getItem(LS_KEY);
  EproductList = raw ? JSON.parse(raw) : [];
} catch (e) {
  console.warn("Corrupt EproductList in storage. Resetting.", e);
  EproductList = [];
}

// Seed only if empty
if (!Array.isArray(EproductList) || EproductList.length === 0) {
  EproductList = [
    // laptop
    {
      id: 1,
      name: "Acer Swift 3",
      category: "laptop",
      price: 58990,
      description: "Ryzen 5, 8GB RAM, 512GB SSD",
      stock: 5,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwYfhUjAVLNKaEPZdjsHAUpkDyKIRuFQFnXw&s"
    },
    {
      id: 2,
      name: "HP Pavilion 14",
      category: "laptop",
      price: 65990,
      description: "i5 12th Gen, 16GB RAM",
      stock: 5,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbA3WVFcNqJCr2rkETgXlzYEpugnQfCKRihg&s"
    },
    {
      id: 3,
      name: "ASUS Vivobook 15",
      category: "laptop",
      price: 54990,
      description: "Ryzen 7, 512GB SSD",
      stock: 5,
      image: "https://images.indianexpress.com/2022/11/Asus-Vivobook-15-OLED-review-1.jpg?w=414"
    },

    // mobile
    {
      id: 4,
      name: "Redmi Note 13",
      category: "mobile",
      price: 16999,
      description: "6.67” AMOLED, 8/128GB",
      stock: 5,
      image: "https://via.placeholder.com/640x400?text=Redmi+Note+13"
    },
    {
      id: 5,
      name: "Samsung Galaxy A55",
      category: "mobile",
      price: 37999,
      description: "Super AMOLED, 8/256GB",
      stock: 5,
      image: "https://via.placeholder.com/640x400?text=Galaxy+A55"
    },
    {
      id: 6,
      name: "iPhone 13",
      category: "mobile",
      price: 52999,
      description: "A15 Bionic, 128GB",
      stock: 5,
      image: "https://via.placeholder.com/640x400?text=iPhone+13"
    },

    // tablet
    {
      id: 7,
      name: "Samsung Tab A9",
      category: "tablet",
      price: 18999,
      description: "Helio G99, 8.7” display",
      stock: 5,
      image: "https://via.placeholder.com/640x400?text=Samsung+Tab+A9"
    },
    {
      id: 8,
      name: "Lenovo Tab M10",
      category: "tablet",
      price: 17999,
      description: "10.1” FHD, 4/64GB",
      stock: 5,
      image: "https://via.placeholder.com/640x400?text=Lenovo+Tab+M10"
    },
    {
      id: 9,
      name: "Apple iPad 9th Gen",
      category: "tablet",
      price: 30999,
      description: "10.2” Retina, 64GB",
      stock: 5,
      image: "https://via.placeholder.com/640x400?text=iPad+9th+Gen"
    },

    // television
    {
      id: 10,
      name: "Mi 43\" 4K TV",
      category: "television",
      price: 25999,
      description: "Android TV, Dolby Vision",
      stock: 5,
      image: "https://via.placeholder.com/640x400?text=Mi+43+4K+TV"
    },
    {
      id: 11,
      name: "Samsung Crystal 4K",
      category: "television",
      price: 49999,
      description: "PurColor, HDR",
      stock: 5,
      image: "https://via.placeholder.com/640x400?text=Samsung+Crystal+4K"
    },
    {
      id: 12,
      name: "Sony Bravia 43\"",
      category: "television",
      price: 52999,
      description: "4K HDR, Google TV",
      stock: 5,
      image: "https://via.placeholder.com/640x400?text=Sony+Bravia+43"
    },

    // headphone
    {
      id: 13,
      name: "Boat Rockerz 255",
      category: "headphone",
      price: 999,
      description: "Wireless neckband",
      stock: 5,
      image: "https://via.placeholder.com/640x400?text=Boat+Rockerz+255"
    },
    {
      id: 14,
      name: "Sony WH-CH520",
      category: "headphone",
      price: 4490,
      description: "On-ear Bluetooth",
      stock: 5,
      image: "https://via.placeholder.com/640x400?text=Sony+WH-CH520"
    },
    {
      id: 15,
      name: "Apple AirPods 3",
      category: "headphone",
      price: 17990,
      description: "TWS with Spatial Audio",
      stock: 5,
      image: "https://via.placeholder.com/640x400?text=AirPods+3"
    }
  ];

  localStorage.setItem(LS_KEY, JSON.stringify(EproductList));
  console.log("Seeded EproductList:", EproductList);
} else {
  console.log("EproductList already present:", EproductList);
}

function renderProducts() {
  const products = JSON.parse(localStorage.getItem("EproductList")) || [];

  const categories = ["laptop", "mobile", "tablet", "television", "headphone"];

  categories.forEach(cat => {
    const container = document.getElementById(cat);
    if (container) container.innerHTML = "";
  });

  products.forEach(product => {
    const container = document.getElementById(product.category);
    if (container) {
      container.innerHTML += `
        <div class="col-12 col-sm-6 col-lg-4 col-xxl-3 mb-4">
          <div class="card h-100 bg-primary-subtle text-white border-0 shadow-sm">
            <img src="${product.image}" class="card-img-top p-img" alt="${product.name}">
            <div class="card-body d-flex flex-column">
              <h5 class="card-title">${product.name}</h5>
              <p class="card-text mb-1 small text-secondary">ID: ${product.id}</p>
              <p class="card-text mb-1">₹${product.price.toLocaleString('en-IN')}</p>
              <p class="card-text ${product.stock <= 0 ? 'text-danger' : 'text-success'} mb-2">
                ${product.stock <= 0 ? 'Out of Stock' : 'In stock: ' + product.stock}
              </p>
              <p class="card-text small flex-grow-1">${product.description}</p>
            </div>
          </div>
        </div>
      `;
    }
  });
}

(function () {
  const LS_KEY = "EproductList";
  const $ = (id) => document.getElementById(id);

  // --- Storage helpers ---
  function loadList() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  }
  function saveList(list) {
    localStorage.setItem(LS_KEY, JSON.stringify(list));
  }

  // --- DOM refs (add-item page only) ---
  const form = document.querySelector(".add-form form");
  if (!form) return; // not on add-item page, abort

  const els = {
    name: $("item-name"),
    id: $("item-id"),
    category: $("category"),
    price: $("price"),
    stock: $("stock"),
    description: $("description"),
    image: $("image"),
    tableBody: $("itemTableBody"),
  };

  // Keep track if we are editing an item
  let editingId = null;

  // --- Utilities ---
  function readForm() {
    return {
      id: (els.id.value || "").trim(),
      name: (els.name.value || "").trim(),
      category: (els.category.value || "").trim().toLowerCase(),
      price: Number(els.price.value || 0),
      stock: Number(els.stock.value || 0),
      description: (els.description.value || "").trim(),
      image: (els.image.value || "").trim(),
    };
  }

  function clearForm() {
    editingId = null;
    form.reset();
    // If your select needs a default:
    els.category.value = "laptop";
    form.querySelector('button[type="submit"]').textContent = "Add item";
  }

  function validateProduct(p, { checkDuplicate = true } = {}) {
    const errs = [];
    if (!p.id) errs.push("Item ID is required.");
    if (!p.name) errs.push("Item name is required.");
    if (!["laptop", "mobile", "tablet", "television", "headphone"].includes(p.category)) {
      errs.push("Category must be one of: laptop, mobile, tablet, television, headphone.");
    }
    if (!Number.isFinite(p.price) || p.price < 0) errs.push("Price must be a non-negative number.");
    if (!Number.isInteger(p.stock) || p.stock < 0) errs.push("Stock must be a non-negative integer.");

    const list = loadList();
    if (checkDuplicate && list.some((x) => String(x.id) === String(p.id))) {
      errs.push("This Item ID already exists. Use a unique ID.");
    }
    return errs;
  }

  // --- Table Render ---
  function renderTable(list = loadList()) {
    if (!els.tableBody) return;
    const rows =
      list
        .sort((a, b) => Number(a.id) - Number(b.id))
        .map(
          (p, i) => `
        <tr>
          <td>${i + 1}</td>
          <td>${p.name} <span class="text-secondary">(#${p.id})</span></td>
          <td class="text-capitalize">${p.category}</td>
          <td>₹${Number(p.price).toLocaleString("en-IN")}</td>
          <td>${p.description || ""}</td>
          <td>
            <button class="btn btn-sm btn-outline-warning me-2" data-action="edit" data-id="${p.id}">Edit</button>
            <button class="btn btn-sm btn-outline-danger" data-action="delete" data-id="${p.id}">Delete</button>
          </td>
        </tr>`
        )
        .join("") || `<tr><td colspan="6" class="text-center text-secondary">No items yet.</td></tr>`;
    els.tableBody.innerHTML = rows;
  }

  // --- Add / Update handlers ---
  function addItem(p) {
    const errors = validateProduct(p, { checkDuplicate: true });
    if (errors.length) {
      alert(errors.join("\n"));
      return;
    }
    const list = loadList();
    list.push(p);
    saveList(list);
    renderTable(list);
    alert("Item added successfully!");
    clearForm();
  }

  function updateItem(p) {

    const errors = validateProduct(p, { checkDuplicate: false });
    if (errors.length) {
      alert(errors.join("\n"));
      return;
    }
    const list = loadList();
    const idx = list.findIndex((x) => String(x.id) === String(editingId));
    if (idx === -1) {
      alert("Unable to update: item not found.");
      return;
    }
    list[idx] = p;
    saveList(list);
    renderTable(list);
    alert("Item updated!");
    clearForm();
  }

  // --- Form submit ---
  function onSubmit(e) {
    e.preventDefault();
    const product = readForm();
    if (!editingId) {
      addItem(product);
    } else {
      updateItem(product);
    }
  }
  window.addNewItem = function (e) {
    if (e?.preventDefault) e.preventDefault();
    onSubmit(e || window.event);
    return false;
  };

  form.addEventListener("submit", onSubmit);

  // --- Table actions (Edit/Delete) ---
  els.tableBody?.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const id = btn.getAttribute("data-id");
    const action = btn.getAttribute("data-action");
    const list = loadList();

    if (action === "delete") {
      if (!confirm("Delete this item?")) return;
      const newList = list.filter((x) => String(x.id) !== String(id));
      saveList(newList);
      renderTable(newList);
      if (editingId && String(editingId) === String(id)) clearForm();
      return;
    }

    if (action === "edit") {
      const item = list.find((x) => String(x.id) === String(id));
      if (!item) return;
      els.name.value = item.name;
      els.id.value = item.id;          // keep same ID
      els.category.value = item.category;
      els.price.value = item.price;
      els.stock.value = item.stock;
      els.description.value = item.description || "";
      els.image.value = item.image || "";
      editingId = item.id;
      form.querySelector('button[type="submit"]').textContent = "Update item";
      els.name.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });

  renderTable();
})();

function searchProducts(query) {
  const allProducts = JSON.parse(localStorage.getItem("EproductList")) || [];
  query = query.trim().toLowerCase();

  // Filter products by name or ID
  const filtered = allProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(query) ||
      String(p.id).includes(query)
  );

  // Re-render home page with filtered results
  renderFilteredProducts(filtered);
}

// Reuse the same render logic but with filtered list
function renderFilteredProducts(products) {
  const categories = ["laptop", "mobile", "tablet", "television", "headphone"];
  categories.forEach(cat => {
    const container = document.getElementById(cat);
    if (container) container.innerHTML = "";
  });

  products.forEach(product => {
    const container = document.getElementById(product.category);
    if (container) {
      container.innerHTML += `
        <div class="col-12 col-sm-6 col-lg-4 col-xxl-3 mb-4">
          <div class="card h-100 bg-dark text-white border-0 shadow-sm">
            <img src="${product.image}" class="card-img-top" alt="${product.name}">
            <div class="card-body d-flex flex-column">
              <h5 class="card-title">${product.name}</h5>
              <p class="card-text mb-1 small text-secondary">ID: ${product.id}</p>
              <p class="card-text mb-1">₹${product.price.toLocaleString('en-IN')}</p>
              <p class="card-text ${product.stock <= 0 ? 'text-danger' : 'text-success'} mb-2">
                ${product.stock <= 0 ? 'Out of Stock' : 'In stock: ' + product.stock}
              </p>
              <p class="card-text small flex-grow-1">${product.description}</p>
              <button class="btn btn-primary mt-2" ${product.stock <= 0 ? 'disabled' : ''}>
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      `;
    }
  });

  // If no results found
  if (products.length === 0) {
    categories.forEach(cat => {
      const container = document.getElementById(cat);
      if (container) {
        container.innerHTML = `<div class="text-center text-secondary py-4">No products found</div>`;
      }
    });
  }
}

const searchInput = document.getElementById("searchInput");
const searchForm = document.querySelector('form[role="search"]');

if (searchForm) {
  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const query = searchInput.value;
    searchProducts(query);
  });

  // Optional: live search as user types
  searchInput.addEventListener("input", () => {
    const query = searchInput.value;
    if (query.trim() === "") {
      renderProducts(); // show all if input cleared
    } else {
      searchProducts(query);
    }
  });
}


document.addEventListener("DOMContentLoaded", renderProducts);

