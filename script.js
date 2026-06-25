const menuItems = [
  {
    id: "tom-yum-seafood",
    name: "Tom Yum Seafood",
    category: "Seafood",
    price: 180,
    extraPrice: 250,
    allergy: "Contains seafood",
    image: "tom_yum_seafood.png"
  },
  {
    id: "fried-rice-crab",
    name: "Fried Rice with Crab",
    category: "Thai Dishes",
    price: 120,
    extraPrice: 170,
    allergy: "Contains seafood",
    image: "fried_rice_with_crab.png"
  },
  {
    id: "stir-fried-squid-basil",
    name: "Stir-fried Squid with Basil",
    category: "Seafood",
    price: 160,
    extraPrice: 220,
    allergy: "Contains seafood",
    image: "stir_fried_squid_with_basil.png"
  },
  {
    id: "thai-iced-tea",
    name: "Thai Iced Tea",
    category: "Drinks",
    price: 45,
    allergy: "Contains dairy",
    image: "thai_iced_tea.png"
  },
  {
    id: "baked-glass-noodles-tom-yum",
    name: "Baked Glass Noodles with Tom Yum Sauce",
    category: "Seafood",
    price: 220,
    extraPrice: 280,
    allergy: "Contains seafood",
    image: "baked_glass_noodles_tom_yum.png"
  },
  {
    id: "pad-thai-shrimp",
    name: "Pad Thai with Shrimp",
    category: "Thai Dishes",
    price: 99,
    extraPrice: 145,
    allergy: "Contains seafood",
    image: "pad_thai_with_shrimp.png"
  },
  {
    id: "tom-yum-po-taek",
    name: "Tom Yum Po-Taek",
    category: "Seafood",
    price: 250,
    extraPrice: 320,
    allergy: "Contains seafood",
    image: "tom_yum_po_taek.png"
  },
  {
    id: "chrysanthemum-tea",
    name: "Chrysanthemum Tea",
    category: "Drinks",
    price: 30,
    allergy: "No major allergens listed",
    image: "chrysanthemum_tea.png"
  }
];

const categories = ["Seafood", "Thai Dishes", "Drinks", "Promotions"];
const drinkOptions = ["Regular Ice", "Less Ice", "No Ice"];
const sugarOptions = ["Regular", "Less Sugar", "No Sugar"];
const sizeOptions = ["Normal", "Extra"];

const state = {
  currentScreen: "landing",
  selectedCategory: "Seafood",
  activeItemId: null,
  activeChoice: "Medium",
  activeSecondaryChoice: "",
  cart: [],
  table: "Table 3"
};

const screens = document.querySelectorAll(".app-screen");
const categoryTabs = document.getElementById("category-tabs");
const menuGrid = document.getElementById("menu-grid");
const cartStickyBtn = document.getElementById("cart-sticky-btn");
const cartCountText = document.getElementById("cart-count-text");
const cartTotalText = document.getElementById("cart-total-text");
const detailVisual = document.getElementById("detail-visual");
const detailName = document.getElementById("detail-name");
const detailPrice = document.getElementById("detail-price");
const allergyInfo = document.getElementById("allergy-info");
const detailOptionLabel = document.getElementById("detail-option-label");
const detailSecondaryOptionSection = document.getElementById("detail-secondary-option-section");
const detailSecondaryOptionLabel = document.getElementById("detail-secondary-option-label");
const spiceOptions = document.getElementById("spice-options");
const secondaryOptions = document.getElementById("secondary-options");
const specialRequest = document.getElementById("special-request");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const kitchenDineInList = document.getElementById("kitchen-dinein-list");

document.getElementById("start-order-btn").addEventListener("click", () => {
  showScreen("menu");
});

document.getElementById("add-to-cart-btn").addEventListener("click", () => {
  addActiveItemToCart();
  showScreen("menu");
});

document.getElementById("send-order-btn").addEventListener("click", () => {
  showScreen("sent");
});

cartStickyBtn.addEventListener("click", () => {
  showScreen("cart");
});

document.querySelectorAll(".back-btn").forEach((button) => {
  button.addEventListener("click", () => {
    showScreen(button.dataset.back);
  });
});

function showScreen(screenName) {
  state.currentScreen = screenName;
  screens.forEach((screen) => {
    screen.classList.toggle("active", screen.dataset.screen === screenName);
  });

  if (screenName === "menu") {
    renderMenu();
  }

  if (screenName === "detail") {
    renderDetail();
  }

  if (screenName === "cart") {
    renderCart();
  }

  if (screenName === "sent") {
    renderSent();
  }
}

function renderCategoryTabs() {
  categoryTabs.innerHTML = "";

  categories.forEach((category) => {
    const button = document.createElement("button");
    button.className = "category-tab";
    if (category === state.selectedCategory) {
      button.classList.add("active");
    }
    button.textContent = category;
    button.addEventListener("click", () => {
      state.selectedCategory = category;
      renderCategoryTabs();
      renderMenu();
    });
    categoryTabs.appendChild(button);
  });
}

function renderMenu() {
  renderCategoryTabs();
  menuGrid.innerHTML = "";

  const itemsForCategory = getItemsForSelectedCategory();

  itemsForCategory.forEach((item) => {
    const card = document.createElement("article");
    card.className = "menu-card";
    const defaultOption = getDetailConfig(item).defaultValue;
    card.innerHTML = `
      <div class="menu-art">
        ${renderDishImage(item)}
      </div>
      <div class="menu-copy">
        <h3>${item.name}</h3>
        <p>${item.allergy}</p>
        <div class="price-row">
          <span class="price-tag">${formatPrice(getCurrentPrice(item, defaultOption))}</span>
          <button class="add-btn" data-item-id="${item.id}">Add</button>
        </div>
      </div>
    `;
    menuGrid.appendChild(card);
  });

  if (!itemsForCategory.length) {
    const emptyCard = document.createElement("article");
    emptyCard.className = "menu-card";
    emptyCard.innerHTML = `
      <div class="menu-art">
        <div class="photo-cutout promotion-preview">
          <div class="cutout-shadow"></div>
          <div class="cutout-plate"></div>
          <div class="food-piece crab-a" style="left:50%;bottom:48px;width:64px;height:26px;transform:translateX(-50%);background:linear-gradient(180deg,#e78362 0%,#cb5642 100%);"></div>
          <div class="food-leaf leaf-a" style="left:78px;bottom:72px;transform:rotate(-18deg);"></div>
          <div class="food-leaf leaf-b" style="right:78px;bottom:72px;transform:rotate(18deg);"></div>
        </div>
      </div>
      <div class="menu-copy">
        <h3>Promotion preview</h3>
        <p>Buy 4 main dishes and receive 1 loyalty point for your next visit.</p>
      </div>
    `;
    menuGrid.appendChild(emptyCard);
  }

  menuGrid.querySelectorAll(".add-btn").forEach((button) => {
    button.addEventListener("click", () => {
      openDetail(button.dataset.itemId);
    });
  });

  updateCartSummary();
}

function openDetail(itemId) {
  const item = menuItems.find((entry) => entry.id === itemId);
  const detailConfig = getDetailConfig(item);
  state.activeItemId = itemId;
  state.activeChoice = detailConfig.defaultValue;
  state.activeSecondaryChoice = detailConfig.secondaryDefaultValue || "";
  specialRequest.value = "";
  showScreen("detail");
}

function renderDetail() {
  const item = menuItems.find((entry) => entry.id === state.activeItemId) || menuItems[0];
  const detailConfig = getDetailConfig(item);

  detailVisual.innerHTML = renderDishImage(item);
  detailName.textContent = item.name;
  detailPrice.textContent = formatPrice(getCurrentPrice(item, state.activeChoice));
  allergyInfo.textContent = item.allergy;
  detailOptionLabel.textContent = detailConfig.label;

  spiceOptions.innerHTML = "";
  detailConfig.options.forEach((option) => {
    const button = document.createElement("button");
    button.className = "spice-option";
    if (option === state.activeChoice) {
      button.classList.add("active");
    }
    button.textContent = option;
    button.addEventListener("click", () => {
      state.activeChoice = option;
      renderDetail();
    });
    spiceOptions.appendChild(button);
  });

  if (detailConfig.secondaryLabel) {
    detailSecondaryOptionSection.hidden = false;
    detailSecondaryOptionLabel.textContent = detailConfig.secondaryLabel;
    secondaryOptions.innerHTML = "";
    detailConfig.secondaryOptions.forEach((option) => {
      const button = document.createElement("button");
      button.className = "spice-option";
      if (option === state.activeSecondaryChoice) {
        button.classList.add("active");
      }
      button.textContent = option;
      button.addEventListener("click", () => {
        state.activeSecondaryChoice = option;
        renderDetail();
      });
      secondaryOptions.appendChild(button);
    });
  } else {
    detailSecondaryOptionSection.hidden = true;
    secondaryOptions.innerHTML = "";
  }
}

function addActiveItemToCart() {
  const item = menuItems.find((entry) => entry.id === state.activeItemId);
  if (!item) {
    return;
  }

  const requestText = specialRequest.value.trim();
  const detailConfig = getDetailConfig(item);
  const match = state.cart.find((entry) => (
    entry.itemId === item.id &&
    entry.optionValue === state.activeChoice &&
    entry.secondaryOptionValue === state.activeSecondaryChoice &&
    entry.specialRequest === requestText
  ));

  if (match) {
    match.quantity += 1;
  } else {
    state.cart.push({
      itemId: item.id,
      name: item.name,
      category: item.category,
      price: getCurrentPrice(item, state.activeChoice),
      quantity: 1,
      optionLabel: detailConfig.label,
      optionValue: state.activeChoice,
      secondaryOptionLabel: detailConfig.secondaryLabel || "",
      secondaryOptionValue: state.activeSecondaryChoice,
      specialRequest: requestText
    });
  }

  updateCartSummary();
}

function renderCart() {
  cartItemsContainer.innerHTML = "";

  if (!state.cart.length) {
    cartItemsContainer.innerHTML = `
      <div class="empty-state">
        <p>Your cart is empty. Add menu items to continue the dine-in order.</p>
      </div>
    `;
    cartTotal.textContent = formatPrice(0);
    return;
  }

  state.cart.forEach((item) => {
    const row = document.createElement("div");
    row.className = "cart-row";
    const secondaryLine = item.secondaryOptionLabel ? `<p>${item.secondaryOptionLabel}: ${item.secondaryOptionValue}</p>` : "";
    const requestLine = item.specialRequest ? `<p>Request: ${item.specialRequest}</p>` : "";
    row.innerHTML = `
      <div class="cart-item-copy">
        <h3>${item.name}</h3>
        <p>${item.optionLabel}: ${item.optionValue}</p>
        ${secondaryLine}
        ${requestLine}
      </div>
      <div>
        <div class="quantity-badge">x${item.quantity}</div>
        <p class="price-tag">${formatPrice(item.price * item.quantity)}</p>
      </div>
    `;
    cartItemsContainer.appendChild(row);
  });

  cartTotal.textContent = formatPrice(getCartTotal());
}

function renderSent() {
  renderKitchenList();
}

function renderKitchenList() {
  kitchenDineInList.innerHTML = "";

  if (!state.cart.length) {
    kitchenDineInList.innerHTML = "<li>No dine-in items selected yet.</li>";
    return;
  }

  state.cart.forEach((item) => {
    const line = document.createElement("li");
    const secondaryText = item.secondaryOptionValue ? ` | ${item.secondaryOptionValue}` : "";
    const requestText = item.specialRequest ? ` | Request: ${item.specialRequest}` : "";
    line.textContent = `${item.name} x${item.quantity} | ${item.optionValue}${secondaryText}${requestText}`;
    kitchenDineInList.appendChild(line);
  });
}

function updateCartSummary() {
  const itemCount = getCartCount();
  const total = getCartTotal();
  cartCountText.textContent = `${itemCount} item${itemCount === 1 ? "" : "s"}`;
  cartTotalText.textContent = formatPrice(total);
  cartStickyBtn.classList.toggle("is-empty", itemCount === 0);
}

function getCartCount() {
  return state.cart.reduce((sum, item) => sum + item.quantity, 0);
}

function getCartTotal() {
  return state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

function getItemsForSelectedCategory() {
  if (state.selectedCategory === "Promotions") {
    return [];
  }

  return menuItems.filter((item) => item.category === state.selectedCategory);
}

function formatPrice(price) {
  return `${price} THB`;
}

function renderDishImage(item) {
  return `
    <div class="dish-photo-wrap">
      <img class="dish-photo" src="${item.image}" alt="${item.name}">
    </div>
  `;
}

function getDetailConfig(item) {
  if (item && item.category === "Drinks") {
    return {
      label: "Ice level",
      options: drinkOptions,
      defaultValue: "Regular Ice",
      secondaryLabel: "Sugar level",
      secondaryOptions: sugarOptions,
      secondaryDefaultValue: "Regular"
    };
  }

  return {
    label: "Portion",
    options: sizeOptions,
    defaultValue: "Normal",
    secondaryLabel: "",
    secondaryOptions: [],
    secondaryDefaultValue: ""
  };
}

function getCurrentPrice(item, optionValue) {
  if (item.category === "Drinks") {
    return item.price;
  }

  if (optionValue === "Extra" && item.extraPrice) {
    return item.extraPrice;
  }

  return item.price;
}

renderMenu();
showScreen("landing");
