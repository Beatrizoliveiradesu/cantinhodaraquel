/**
 * Cantina da Raquel - Lógica Interativa da Aplicação
 */

const appState = {
  currentCategory: "todos",
  searchQuery: "",
  cart: [],
  deliveryType: "delivery",
  paymentMethod: "pix",
  customer: {
    name: "",
    phone: "",
    address: { street: "", number: "", neighborhood: "", complement: "" },
    changeFor: "",
    notes: ""
  },
  modalItem: null
};

function formatCurrency(val) {
  return val.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

document.addEventListener("DOMContentLoaded", () => {
  initStorage();
  checkStoreStatus();
  renderStoreInfo();
  renderCategories();
  renderMenuItems();
  renderReviews();
  renderFaqs();
  updateCartUI();
  setupEventListeners();
  setInterval(checkStoreStatus, 60000);
});

function initStorage() {
  try {
    const savedCustomer = localStorage.getItem("cantina_raquel_customer");
    if (savedCustomer) {
      const parsed = JSON.parse(savedCustomer);
      appState.customer.name = parsed.name || "";
      appState.customer.phone = parsed.phone || "";
      appState.customer.address = parsed.address || appState.customer.address;
    }
    const savedCart = localStorage.getItem("cantina_raquel_cart");
    if (savedCart) {
      appState.cart = JSON.parse(savedCart) || [];
    }
  } catch (e) {}
}

function saveState() {
  try {
    localStorage.setItem("cantina_raquel_cart", JSON.stringify(appState.cart));
    localStorage.setItem("cantina_raquel_customer", JSON.stringify({
      name: appState.customer.name,
      phone: appState.customer.phone,
      address: appState.customer.address
    }));
  } catch (e) {}
}

function checkStoreStatus() {
  const now = new Date();
  const day = now.getDay();
  const currentTime = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  
  const todaySchedules = CANTINA_CONFIG.schedule[day] || [];
  let isOpen = false;
  let nextScheduleText = "";

  for (const interval of todaySchedules) {
    if (currentTime >= interval.start && currentTime <= interval.end) {
      isOpen = true;
      nextScheduleText = `Fecha às ${interval.end}`;
      break;
    }
  }

  const badgeEl = document.getElementById("store-status-badge");
  const textEl = document.getElementById("store-status-text");

  if (badgeEl && textEl) {
    if (isOpen) {
      badgeEl.className = "status-indicator open";
      textEl.innerHTML = `<strong>Aberto agora!</strong> • ${nextScheduleText}`;
    } else {
      badgeEl.className = "status-indicator closed";
      textEl.innerHTML = `<strong>Fora do horário comercial</strong> • Aceitando pedidos agendados`;
    }
  }
}

function renderStoreInfo() {
  document.querySelectorAll(".dyn-store-name").forEach(el => el.textContent = CANTINA_CONFIG.name);
  document.querySelectorAll(".dyn-store-slogan").forEach(el => el.textContent = CANTINA_CONFIG.slogan);
  
  const bannerEl = document.getElementById("top-announcement-banner");
  if (bannerEl && CANTINA_CONFIG.bannerAnnouncement) {
    bannerEl.innerHTML = CANTINA_CONFIG.bannerAnnouncement;
  }

  const instaLink = document.getElementById("link-instagram");
  if (instaLink) {
    instaLink.href = CANTINA_CONFIG.instagramUrl;
    instaLink.textContent = `@${CANTINA_CONFIG.instagramHandle}`;
  }

  const instaPill = document.getElementById("hero-instagram-pill");
  if (instaPill) instaPill.href = CANTINA_CONFIG.instagramUrl;

  const phoneLink = document.getElementById("link-whatsapp-header");
  if (phoneLink) {
    phoneLink.href = `https://wa.me/${CANTINA_CONFIG.whatsapp}`;
    phoneLink.textContent = CANTINA_CONFIG.whatsappFormatted;
  }

  const floatWa = document.getElementById("floating-whatsapp-btn");
  if (floatWa) {
    floatWa.href = `https://wa.me/${CANTINA_CONFIG.whatsapp}?text=${encodeURIComponent("Olá, Cantina da Raquel! Gostaria de ver o cardápio do dia.")}`;
  }
}

function renderCategories() {
  const container = document.getElementById("categories-container");
  if (!container) return;

  container.innerHTML = MENU_CATEGORIES.map(cat => `
    <button class="cat-pill ${cat.id === appState.currentCategory ? 'active' : ''}" data-cat="${cat.id}">
      <span class="cat-icon">${cat.icon}</span>
      <span class="cat-label">${cat.name}</span>
    </button>
  `).join("");

  container.querySelectorAll(".cat-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      appState.currentCategory = btn.dataset.cat;
      renderCategories();
      renderMenuItems();
    });
  });
}

function renderMenuItems() {
  const grid = document.getElementById("menu-items-grid");
  if (!grid) return;

  let items = MENU_ITEMS;

  if (appState.currentCategory !== "todos") {
    items = items.filter(i => i.category === appState.currentCategory);
  }

  if (appState.searchQuery.trim() !== "") {
    const q = appState.searchQuery.toLowerCase().trim();
    items = items.filter(i => 
      i.name.toLowerCase().includes(q) || 
      i.description.toLowerCase().includes(q)
    );
  }

  if (items.length === 0) {
    grid.innerHTML = `
      <div class="empty-menu-state">
        <div class="empty-icon">🍲</div>
        <h3>Nenhum prato encontrado</h3>
        <p>Tente buscar por outro termo ou escolha outra categoria acima.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = items.map(item => {
    const hasCustomization = (item.sizes && item.sizes.length > 0) || (item.options && item.options.length > 0);
    const badgeHtml = item.badge ? `<span class="dish-badge">${item.badge}</span>` : "";

    return `
      <div class="dish-card" data-id="${item.id}">
        <div class="dish-card-image-wrap">
          <img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.src='assets/images/dish-featured.png'">
          ${badgeHtml}
        </div>
        <div class="dish-card-body">
          <h3 class="dish-title">${item.name}</h3>
          <p class="dish-desc">${item.description}</p>
          <div class="dish-card-footer">
            <div class="dish-price-wrap">
              <span class="dish-price-label">A partir de</span>
              <span class="dish-price">${formatCurrency(item.price)}</span>
            </div>
            <button class="btn btn-primary btn-add-dish" data-id="${item.id}">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>
              <span>${hasCustomization ? "Escolher" : "Adicionar"}</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  grid.querySelectorAll(".btn-add-dish").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = btn.dataset.id;
      const item = MENU_ITEMS.find(x => x.id === id);
      if (!item) return;

      const hasCustomization = (item.sizes && item.sizes.length > 0) || (item.options && item.options.length > 0);
      if (hasCustomization) {
        openItemModal(item);
      } else {
        addToCart({
          id: item.id,
          name: item.name,
          basePrice: item.price,
          unitPrice: item.price,
          quantity: 1,
          selectedSize: null,
          selectedOptions: [],
          notes: "",
          image: item.image
        });
        showToast(`✔ <strong>${item.name}</strong> adicionado à sacola!`);
      }
    });
  });

  grid.querySelectorAll(".dish-card").forEach(card => {
    card.addEventListener("click", () => {
      const id = card.dataset.id;
      const item = MENU_ITEMS.find(x => x.id === id);
      if (item) openItemModal(item);
    });
  });
}

function openItemModal(item) {
  appState.modalItem = item;
  const modal = document.getElementById("dish-modal");
  const content = document.getElementById("dish-modal-content");
  if (!modal || !content) return;

  let selectedSizeIndex = 0;
  let selectedOptions = [];

  function calculateModalPrice() {
    let total = item.price;
    if (item.sizes && item.sizes[selectedSizeIndex]) {
      total += item.sizes[selectedSizeIndex].priceAdd;
    }
    return total;
  }

  function renderModalInner() {
    const sizesHtml = item.sizes && item.sizes.length > 0 ? `
      <div class="modal-section">
        <label class="modal-section-title">Escolha o Tamanho / Porção:</label>
        <div class="options-radio-group">
          ${item.sizes.map((s, idx) => `
            <label class="option-pill ${idx === selectedSizeIndex ? 'checked' : ''}">
              <input type="radio" name="modal-size" value="${idx}" ${idx === selectedSizeIndex ? 'checked' : ''}>
              <div class="option-pill-info">
                <span class="option-name">${s.name}</span>
                ${s.priceAdd > 0 ? `<span class="option-extra">+${formatCurrency(s.priceAdd)}</span>` : '<span class="option-extra">Sem acréscimo</span>'}
              </div>
            </label>
          `).join("")}
        </div>
      </div>
    ` : "";

    const optionsHtml = item.options && item.options.length > 0 ? `
      <div class="modal-section">
        <label class="modal-section-title">Preferências & Adicionais:</label>
        <div class="options-checkbox-group">
          ${item.options.map(opt => `
            <label class="option-checkbox ${selectedOptions.includes(opt) ? 'checked' : ''}">
              <input type="checkbox" value="${opt}" ${selectedOptions.includes(opt) ? 'checked' : ''}>
              <span>${opt}</span>
            </label>
          `).join("")}
        </div>
      </div>
    ` : "";

    content.innerHTML = `
      <div class="modal-header-image">
        <img src="${item.image}" alt="${item.name}" onerror="this.src='assets/images/dish-featured.png'">
        <button class="modal-close-btn" id="modal-close-btn">&times;</button>
      </div>
      <div class="modal-scroll-body">
        <div class="modal-item-info">
          ${item.badge ? `<span class="dish-badge">${item.badge}</span>` : ""}
          <h2 class="modal-item-title">${item.name}</h2>
          <p class="modal-item-desc">${item.description}</p>
        </div>
        ${sizesHtml}
        ${optionsHtml}
        <div class="modal-section">
          <label class="modal-section-title" for="modal-notes-input">Alguma observação especial?</label>
          <input type="text" id="modal-notes-input" class="form-control" placeholder="Ex: sem cebola, feijão separado..." maxlength="120">
        </div>
      </div>
      <div class="modal-footer-bar">
        <div class="quantity-picker">
          <button class="qty-btn" id="modal-qty-minus">-</button>
          <span class="qty-value" id="modal-qty-val">1</span>
          <button class="qty-btn" id="modal-qty-plus">+</button>
        </div>
        <button class="btn btn-primary btn-modal-confirm" id="btn-modal-add-to-cart">
          <span>Adicionar</span>
          <span id="modal-total-display">${formatCurrency(calculateModalPrice())}</span>
        </button>
      </div>
    `;

    document.getElementById("modal-close-btn").addEventListener("click", closeItemModal);

    content.querySelectorAll("input[name='modal-size']").forEach(radio => {
      radio.addEventListener("change", (e) => {
        selectedSizeIndex = parseInt(e.target.value);
        document.getElementById("modal-total-display").textContent = formatCurrency(calculateModalPrice() * parseInt(document.getElementById("modal-qty-val").textContent));
        content.querySelectorAll(".option-pill").forEach((p, i) => {
          p.classList.toggle("checked", i === selectedSizeIndex);
        });
      });
    });

    content.querySelectorAll(".options-checkbox-group input[type='checkbox']").forEach(cb => {
      cb.addEventListener("change", (e) => {
        const val = e.target.value;
        if (e.target.checked) {
          if (!selectedOptions.includes(val)) selectedOptions.push(val);
        } else {
          selectedOptions = selectedOptions.filter(o => o !== val);
        }
        cb.closest(".option-checkbox").classList.toggle("checked", e.target.checked);
      });
    });

    let currentQty = 1;
    const qtyValEl = document.getElementById("modal-qty-val");
    const totalDisplayEl = document.getElementById("modal-total-display");

    document.getElementById("modal-qty-plus").addEventListener("click", () => {
      currentQty++;
      qtyValEl.textContent = currentQty;
      totalDisplayEl.textContent = formatCurrency(calculateModalPrice() * currentQty);
    });

    document.getElementById("modal-qty-minus").addEventListener("click", () => {
      if (currentQty > 1) {
        currentQty--;
        qtyValEl.textContent = currentQty;
        totalDisplayEl.textContent = formatCurrency(calculateModalPrice() * currentQty);
      }
    });

    document.getElementById("btn-modal-add-to-cart").addEventListener("click", () => {
      const selectedSize = (item.sizes && item.sizes[selectedSizeIndex]) ? item.sizes[selectedSizeIndex].name : null;
      const unitPrice = calculateModalPrice();
      const notes = document.getElementById("modal-notes-input").value.trim();

      addToCart({
        id: item.id,
        name: item.name,
        basePrice: item.price,
        unitPrice: unitPrice,
        quantity: currentQty,
        selectedSize: selectedSize,
        selectedOptions: [...selectedOptions],
        notes: notes,
        image: item.image
      });

      closeItemModal();
      showToast(`✔ <strong>${currentQty}x ${item.name}</strong> adicionado à sacola!`);
    });
  }

  renderModalInner();
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeItemModal() {
  const modal = document.getElementById("dish-modal");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
    appState.modalItem = null;
  }
}

function addToCart(cartItem) {
  const existingIndex = appState.cart.findIndex(i => 
    i.id === cartItem.id &&
    i.selectedSize === cartItem.selectedSize &&
    JSON.stringify(i.selectedOptions) === JSON.stringify(cartItem.selectedOptions) &&
    i.notes === cartItem.notes
  );

  if (existingIndex > -1) {
    appState.cart[existingIndex].quantity += cartItem.quantity;
  } else {
    appState.cart.push(cartItem);
  }

  saveState();
  updateCartUI();
}

function updateCartQuantity(index, delta) {
  if (!appState.cart[index]) return;
  appState.cart[index].quantity += delta;
  if (appState.cart[index].quantity <= 0) {
    appState.cart.splice(index, 1);
  }
  saveState();
  updateCartUI();
}

function removeCartItem(index) {
  appState.cart.splice(index, 1);
  saveState();
  updateCartUI();
}

function updateCartUI() {
  const totalItems = appState.cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = appState.cart.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);

  document.querySelectorAll(".cart-count-badge").forEach(el => {
    el.textContent = totalItems;
    el.style.display = totalItems > 0 ? "inline-flex" : "none";
  });

  const cartHeaderTotal = document.getElementById("cart-header-total");
  if (cartHeaderTotal) {
    cartHeaderTotal.textContent = totalItems > 0 ? formatCurrency(subtotal) : "Sacola";
  }

  const mobileBar = document.getElementById("mobile-bottom-cart-bar");
  if (mobileBar) {
    if (totalItems > 0) {
      mobileBar.classList.add("visible");
      document.getElementById("mobile-bar-qty").textContent = `${totalItems} ${totalItems === 1 ? 'item' : 'itens'}`;
      document.getElementById("mobile-bar-total").textContent = formatCurrency(subtotal);
    } else {
      mobileBar.classList.remove("visible");
    }
  }

  renderCartDrawer(subtotal);
}

function renderCartDrawer(subtotal) {
  const container = document.getElementById("cart-items-container");
  const summaryContainer = document.getElementById("cart-summary-section");
  const checkoutBtn = document.getElementById("btn-submit-order-whatsapp");
  if (!container) return;

  if (appState.cart.length === 0) {
    container.innerHTML = `
      <div class="empty-cart-state">
        <div class="empty-cart-icon">🛒</div>
        <h4>Sua sacola está vazia</h4>
        <p>Que tal escolher uma comida caseira quentinha da Raquel?</p>
      </div>
    `;
    if (summaryContainer) summaryContainer.style.display = "none";
    if (checkoutBtn) checkoutBtn.disabled = true;
    return;
  }

  if (summaryContainer) summaryContainer.style.display = "block";
  if (checkoutBtn) checkoutBtn.disabled = false;

  container.innerHTML = appState.cart.map((item, idx) => {
    const details = [];
    if (item.selectedSize) details.push(`Tam: ${item.selectedSize}`);
    if (item.selectedOptions && item.selectedOptions.length > 0) {
      details.push(item.selectedOptions.join(", "));
    }
    if (item.notes) details.push(`Obs: "${item.notes}"`);

    const detailsText = details.length > 0 ? `<div class="cart-item-details">${details.join(" • ")}</div>` : "";

    return `
      <div class="cart-item-card">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img" onerror="this.src='assets/images/dish-featured.png'">
        <div class="cart-item-info">
          <div class="cart-item-header">
            <h4 class="cart-item-name">${item.name}</h4>
            <button class="cart-item-remove-btn" data-index="${idx}" title="Remover item">&times;</button>
          </div>
          ${detailsText}
          <div class="cart-item-footer">
            <span class="cart-item-price">${formatCurrency(item.unitPrice * item.quantity)}</span>
            <div class="cart-qty-ctrl">
              <button class="btn-qty-mini" data-action="minus" data-index="${idx}">-</button>
              <span class="qty-num">${item.quantity}</span>
              <button class="btn-qty-mini" data-action="plus" data-index="${idx}">+</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");

  container.querySelectorAll(".btn-qty-mini").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.index);
      const delta = btn.dataset.action === "plus" ? 1 : -1;
      updateCartQuantity(idx, delta);
    });
  });

  container.querySelectorAll(".cart-item-remove-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.index);
      removeCartItem(idx);
    });
  });

  let deliveryFee = 0;
  if (appState.deliveryType === "delivery") {
    if (CANTINA_CONFIG.freeDeliveryThreshold > 0 && subtotal >= CANTINA_CONFIG.freeDeliveryThreshold) {
      deliveryFee = 0;
    } else {
      deliveryFee = CANTINA_CONFIG.deliveryFee;
    }
  }

  let pixDiscount = 0;
  if (appState.paymentMethod === "pix" && CANTINA_CONFIG.pixDiscountPercent > 0) {
    pixDiscount = (subtotal * CANTINA_CONFIG.pixDiscountPercent) / 100;
  }

  const finalTotal = Math.max(0, subtotal - pixDiscount + deliveryFee);

  document.getElementById("summary-subtotal").textContent = formatCurrency(subtotal);
  
  const deliveryVal = document.getElementById("summary-delivery");
  if (deliveryVal) {
    if (appState.deliveryType === "retirada") {
      deliveryVal.innerHTML = `<span class="badge-free">Retirada Grátis</span>`;
    } else if (deliveryFee === 0) {
      deliveryVal.innerHTML = `<span class="badge-free">🎉 FRETE GRÁTIS</span>`;
    } else {
      deliveryVal.textContent = formatCurrency(deliveryFee);
    }
  }

  const discountRow = document.getElementById("summary-discount-row");
  const discountVal = document.getElementById("summary-discount");
  if (discountRow && discountVal) {
    if (pixDiscount > 0) {
      discountRow.style.display = "flex";
      discountVal.textContent = `-${formatCurrency(pixDiscount)} (${CANTINA_CONFIG.pixDiscountPercent}%)`;
    } else {
      discountRow.style.display = "none";
    }
  }

  document.getElementById("summary-total").textContent = formatCurrency(finalTotal);

  const freeShippingBar = document.getElementById("free-shipping-progress");
  if (freeShippingBar && CANTINA_CONFIG.freeDeliveryThreshold > 0) {
    if (subtotal >= CANTINA_CONFIG.freeDeliveryThreshold) {
      freeShippingBar.innerHTML = `<span class="free-ship-tag success">🎉 Parabéns! Você ganhou Frete Grátis!</span>`;
    } else {
      const remaining = CANTINA_CONFIG.freeDeliveryThreshold - subtotal;
      freeShippingBar.innerHTML = `<span class="free-ship-tag">Faltam apenas <strong>${formatCurrency(remaining)}</strong> para Entrega Grátis!</span>`;
    }
  }
}

function toggleCartDrawer(open) {
  const drawer = document.getElementById("cart-drawer");
  const backdrop = document.getElementById("cart-backdrop");
  if (!drawer || !backdrop) return;

  if (open) {
    drawer.classList.add("open");
    backdrop.classList.add("active");
    document.body.style.overflow = "hidden";
  } else {
    drawer.classList.remove("open");
    backdrop.classList.remove("active");
    document.body.style.overflow = "";
  }
}

function setupEventListeners() {
  document.getElementById("btn-open-cart-header")?.addEventListener("click", () => toggleCartDrawer(true));
  document.getElementById("btn-mobile-open-cart")?.addEventListener("click", () => toggleCartDrawer(true));
  document.getElementById("btn-close-cart-drawer")?.addEventListener("click", () => toggleCartDrawer(false));
  document.getElementById("cart-backdrop")?.addEventListener("click", () => toggleCartDrawer(false));

  document.getElementById("dish-modal")?.addEventListener("click", (e) => {
    if (e.target.id === "dish-modal") closeItemModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeItemModal();
      toggleCartDrawer(false);
    }
  });

  const searchInput = document.getElementById("menu-search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      appState.searchQuery = e.target.value;
      renderMenuItems();
    });
  }

  document.querySelectorAll("input[name='delivery-type']").forEach(radio => {
    radio.addEventListener("change", (e) => {
      appState.deliveryType = e.target.value;
      const addrFields = document.getElementById("delivery-address-fields");
      if (addrFields) {
        addrFields.style.display = appState.deliveryType === "delivery" ? "block" : "none";
      }
      updateCartUI();
    });
  });

  const paymentSelect = document.getElementById("checkout-payment-method");
  if (paymentSelect) {
    paymentSelect.addEventListener("change", (e) => {
      appState.paymentMethod = e.target.value;
      const changeWrap = document.getElementById("checkout-change-field");
      if (changeWrap) {
        changeWrap.style.display = appState.paymentMethod === "dinheiro" ? "block" : "none";
      }
      updateCartUI();
    });
  }

  const nameInput = document.getElementById("cust-name");
  const phoneInput = document.getElementById("cust-phone");
  const streetInput = document.getElementById("cust-street");
  const numberInput = document.getElementById("cust-number");
  const neighInput = document.getElementById("cust-neighborhood");
  const compInput = document.getElementById("cust-complement");

  if (nameInput) nameInput.value = appState.customer.name;
  if (phoneInput) phoneInput.value = appState.customer.phone;
  if (streetInput) streetInput.value = appState.customer.address.street;
  if (numberInput) numberInput.value = appState.customer.address.number;
  if (neighInput) neighInput.value = appState.customer.address.neighborhood;
  if (compInput) compInput.value = appState.customer.address.complement;

  document.getElementById("btn-submit-order-whatsapp")?.addEventListener("click", handleOrderSubmit);
}

function handleOrderSubmit() {
  if (appState.cart.length === 0) {
    alert("Sua sacola está vazia!");
    return;
  }

  const name = document.getElementById("cust-name")?.value.trim() || "";
  const phone = document.getElementById("cust-phone")?.value.trim() || "";
  const notes = document.getElementById("cust-notes")?.value.trim() || "";

  if (!name) {
    alert("Por favor, digite seu nome.");
    document.getElementById("cust-name")?.focus();
    return;
  }

  let addressText = "";
  if (appState.deliveryType === "delivery") {
    const street = document.getElementById("cust-street")?.value.trim() || "";
    const number = document.getElementById("cust-number")?.value.trim() || "";
    const neigh = document.getElementById("cust-neighborhood")?.value.trim() || "";
    const comp = document.getElementById("cust-complement")?.value.trim() || "";

    if (!street || !number || !neigh) {
      alert("Por favor, preencha o endereço completo para entrega.");
      document.getElementById("cust-street")?.focus();
      return;
    }

    addressText = `${street}, nº ${number} - ${neigh}${comp ? ` (${comp})` : ""}`;
    appState.customer.address = { street, number, neighborhood: neigh, complement: comp };
  } else {
    addressText = "Retirada no Balcão da Cantina";
  }

  appState.customer.name = name;
  appState.customer.phone = phone;
  saveState();

  const subtotal = appState.cart.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
  let deliveryFee = 0;
  if (appState.deliveryType === "delivery") {
    if (CANTINA_CONFIG.freeDeliveryThreshold > 0 && subtotal >= CANTINA_CONFIG.freeDeliveryThreshold) {
      deliveryFee = 0;
    } else {
      deliveryFee = CANTINA_CONFIG.deliveryFee;
    }
  }

  let pixDiscount = 0;
  if (appState.paymentMethod === "pix" && CANTINA_CONFIG.pixDiscountPercent > 0) {
    pixDiscount = (subtotal * CANTINA_CONFIG.pixDiscountPercent) / 100;
  }
  const finalTotal = Math.max(0, subtotal - pixDiscount + deliveryFee);

  let paymentText = "";
  if (appState.paymentMethod === "pix") {
    paymentText = `Pix (Chave: ${CANTINA_CONFIG.pixKey}) com 5% OFF`;
  } else if (appState.paymentMethod === "cartao_credito") {
    paymentText = "Cartão de Crédito";
  } else if (appState.paymentMethod === "cartao_debito") {
    paymentText = "Cartão de Débito";
  } else if (appState.paymentMethod === "vr") {
    paymentText = "Vale Refeição / Alimentação";
  } else if (appState.paymentMethod === "dinheiro") {
    const change = document.getElementById("cust-change")?.value.trim();
    paymentText = change ? `Dinheiro (Troco para R$ ${change})` : "Dinheiro (sem troco)";
  }

  let msg = `Olá, *Cantina da Raquel*! Gostaria de fazer o seguinte pedido feito pelo site:\n\n`;
  msg += `📋 *ITENS DO PEDIDO:*\n`;

  appState.cart.forEach(item => {
    msg += `• *${item.quantity}x* ${item.name} (${formatCurrency(item.unitPrice * item.quantity)})\n`;
    if (item.selectedSize) msg += `  ▫ Tamanho: ${item.selectedSize}\n`;
    if (item.selectedOptions && item.selectedOptions.length > 0) msg += `  ▫ Adicionais: ${item.selectedOptions.join(", ")}\n`;
    if (item.notes) msg += `  ▫ Obs: _${item.notes}_\n`;
  });

  msg += `\n💰 *RESUMO DE VALORES:*\n`;
  msg += `▫ Subtotal: ${formatCurrency(subtotal)}\n`;
  if (pixDiscount > 0) msg += `▫ Desconto Pix (5%): -${formatCurrency(pixDiscount)}\n`;
  if (appState.deliveryType === "delivery") msg += `▫ Taxa de Entrega: ${deliveryFee === 0 ? 'GRÁTIS' : formatCurrency(deliveryFee)}\n`;
  msg += `*👉 TOTAL A PAGAR: ${formatCurrency(finalTotal)}*\n\n`;

  msg += `📦 *DADOS DA ENTREGA:*\n`;
  msg += `▫ *Tipo:* ${appState.deliveryType === "delivery" ? "🛵 Delivery (Entrega)" : "🏬 Retirada no Local"}\n`;
  msg += `▫ *Cliente:* ${name}${phone ? ` (${phone})` : ""}\n`;
  msg += `▫ *Endereço:* ${addressText}\n`;
  msg += `▫ *Forma de Pagamento:* ${paymentText}\n`;

  if (notes) msg += `\n📝 *Observações Gerais:* ${notes}\n`;

  const waUrl = `https://wa.me/${CANTINA_CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
  window.open(waUrl, "_blank");
  showToast("🎉 Redirecionando para o WhatsApp da Cantina...", 5000);
}

function renderReviews() {
  const container = document.getElementById("reviews-grid");
  if (!container) return;

  container.innerHTML = REVIEWS.map(r => `
    <div class="review-card">
      <div class="review-header">
        <img src="${r.avatar}" alt="${r.author}" class="review-avatar">
        <div>
          <h4 class="review-author">${r.author}</h4>
          <span class="review-role">${r.role} • ${r.date}</span>
        </div>
      </div>
      <div class="review-stars">${"★".repeat(r.rating)}</div>
      <p class="review-text">"${r.text}"</p>
    </div>
  `).join("");
}

function renderFaqs() {
  const container = document.getElementById("faq-accordion");
  if (!container) return;

  container.innerHTML = FAQS.map((faq, idx) => `
    <div class="faq-item">
      <button class="faq-question" data-idx="${idx}">
        <span>${faq.question}</span>
        <svg class="faq-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
      </button>
      <div class="faq-answer">
        <p>${faq.answer}</p>
      </div>
    </div>
  `).join("");

  container.querySelectorAll(".faq-question").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const wasOpen = item.classList.contains("open");
      container.querySelectorAll(".faq-item").forEach(i => i.classList.remove("open"));
      if (!wasOpen) item.classList.add("open");
    });
  });
}

function showToast(htmlMessage, duration = 3000) {
  let toast = document.getElementById("global-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "global-toast";
    toast.className = "toast-banner";
    document.body.appendChild(toast);
  }
  toast.innerHTML = htmlMessage;
  toast.classList.add("show");

  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => {
    toast.classList.remove("show");
  }, duration);
}
