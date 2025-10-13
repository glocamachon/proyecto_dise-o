document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      mainNav.classList.toggle("open");
    });
  }

  const cartBtn = document.getElementById('cartBtn');
  const cartModal = document.getElementById('cartModal');

  if (cartBtn && cartModal) {
    cartBtn.addEventListener('click', () => cartModal.classList.add('open'));
    document.querySelectorAll('[data-close]').forEach(btn => {
      btn.addEventListener('click', () => {
        btn.closest('.modal').classList.remove('open');
      });
    });
  }

  const products = [
    { id: 1, name: 'Jabón de lavanda', price: 4500, image: 'assets/productos/producto-1.jpeg' },
    { id: 2, name: 'Bolsa reciclada', price: 1200, image: 'assets/productos/producto-2.jpeg' },
    { id: 3, name: 'Miel orgánica', price: 3000, image: 'assets/productos/producto-3.jpeg' }
  ];

  const catalogGrid = document.getElementById("catalogGrid");
  if (catalogGrid) {
    function renderCatalog(productsList) {
      catalogGrid.innerHTML = "";

      productsList.forEach((p) => {
        const card = document.createElement("div");
        card.classList.add("card", "product-card");

        card.innerHTML = `
          <img src="${p.image}" alt="${p.name}">
          <div class="product-info">
            <h4>${p.name}</h4>
            <p class="price">₡${p.price.toLocaleString()}</p>
            <div class="product-actions">
              <button class="btn" data-id="${p.id}">Agregar al carrito</button>
            </div>
          </div>
        `;

        catalogGrid.appendChild(card);
      });
    }

    renderCatalog(products);
  }

  let cart = [];
  const cartCount = document.getElementById('cart-count');
  const cartItems = document.getElementById('cartItems2');
  const cartTotal = document.getElementById('cartTotal2');

  document.addEventListener("click", (e) => {
    if (e.target.matches(".btn[data-id]")) {
      const id = parseInt(e.target.dataset.id);
      const product = products.find((p) => p.id === id);
      if (!product) return;

      cart.push(product);
      updateCart();
    }
  });

  function updateCart() {
    if (cartCount) cartCount.textContent = cart.length;
    if (cartItems && cartTotal) {
      cartItems.innerHTML = "";
      let total = 0;

      cart.forEach((item) => {
        const div = document.createElement("div");
        div.classList.add("cart-item");
        div.innerHTML = `
          <p>${item.name} - ₡${item.price.toLocaleString()}</p>
        `;
        cartItems.appendChild(div);
        total += item.price;
      });

      cartTotal.textContent = `₡${total.toLocaleString()}`;
    }
  }

  const reviewsList = document.getElementById("reviewsList");

  if (reviewsList) {
    const reviews = [
      {
        id: 1,
        name: "Laura G.",
        comment: "Los productos ecológicos son de excelente calidad, el jabón huele increíble.",
        rating: 5,
        date: "2025-09-20"
      },
      {
        id: 2,
        name: "Carlos M.",
        comment: "Buena atención y entrega rápida. Me encantó el café orgánico.",
        rating: 4,
        date: "2025-09-22"
      },
      {
        id: 3,
        name: "María P.",
        comment: "Gran iniciativa para apoyar productores locales. ¡Sigan así!",
        rating: 5,
        date: "2025-10-05"
      }
    ];

    function renderReviews() {
      reviewsList.innerHTML = "";
      reviews.forEach(r => {
        const div = document.createElement("div");
        div.classList.add("card");
        div.innerHTML = `
        <div class="review-header">
          <strong>${r.name}</strong>
          <span class="rating">${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</span>
        </div>
        <p>${r.comment}</p>
        <small>${new Date(r.date).toLocaleDateString()}</small>
      `;
        reviewsList.appendChild(div);
      });
    }

    renderReviews();
  }

  const sellerForm = document.getElementById("sellerForm");
  const clearBtn = document.getElementById("clearBtn");
  const editId = document.getElementById("editId");

  const sellerPanel = document.querySelector(".seller-panel");

  if (sellerForm && sellerPanel) {
    let sellerProducts = JSON.parse(localStorage.getItem("sellerProducts")) || [];

    function renderSellerProducts() {
      const oldTable = document.getElementById("sellerTable");
      if (oldTable) oldTable.remove();

      const table = document.createElement("table");
      table.id = "sellerTable";
      table.classList.add("crud-table");
      table.innerHTML = `
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Categoría</th>
            <th>Precio</th>
            <th>Imagen</th>
            <th>Descripción</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          ${sellerProducts
          .map(
            (p) => `
            <tr>
              <td>${p.name}</td>
              <td>${p.category}</td>
              <td>₡${p.price.toLocaleString()}</td>
              <td><img src="${p.image}" alt="${p.name}" width="60"></td>
              <td>${p.desc || ""}</td>
              <td>
                <button class="btn-edit" data-id="${p.id}">✏️</button>
                <button class="btn-delete" data-id="${p.id}">🗑️</button>
              </td>
            </tr>`
          )
          .join("")}
        </tbody>
      `;
      sellerPanel.appendChild(table);
    }

    function saveToStorage() {
      localStorage.setItem("sellerProducts", JSON.stringify(sellerProducts));
    }

    function clearForm() {
      sellerForm.reset();
      editId.value = "";
    }

    sellerForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const product = {
        id: editId.value ? Number(editId.value) : Date.now(),
        name: document.getElementById("prodName").value.trim(),
        category: document.getElementById("prodCategory").value.trim(),
        price: parseFloat(document.getElementById("prodPrice").value),
        image: document.getElementById("prodImage").value.trim() || "assets/default.jpg",
        desc: document.getElementById("prodDesc").value.trim(),
      };

      if (!product.name || !product.category || isNaN(product.price)) {
        alert("Por favor, completa todos los campos requeridos.");
        return;
      }

      if (editId.value) {
        const index = sellerProducts.findIndex((p) => p.id === product.id);
        if (index !== -1) sellerProducts[index] = product;
      } else {
        sellerProducts.push(product);
      }

      saveToStorage();
      renderSellerProducts();
      clearForm();
    });

    clearBtn.addEventListener("click", clearForm);

    sellerPanel.addEventListener("click", (e) => {
      if (e.target.classList.contains("btn-edit")) {
        const id = Number(e.target.dataset.id);
        const product = sellerProducts.find((p) => p.id === id);
        if (!product) return;

        document.getElementById("prodName").value = product.name;
        document.getElementById("prodCategory").value = product.category;
        document.getElementById("prodPrice").value = product.price;
        document.getElementById("prodImage").value = product.image;
        document.getElementById("prodDesc").value = product.desc;
        editId.value = product.id;
      }

      if (e.target.classList.contains("btn-delete")) {
        const id = Number(e.target.dataset.id);
        if (confirm("¿Seguro que deseas eliminar este producto?")) {
          sellerProducts = sellerProducts.filter((p) => p.id !== id);
          saveToStorage();
          renderSellerProducts();
        }
      }
    });

    renderSellerProducts();
  }

});
