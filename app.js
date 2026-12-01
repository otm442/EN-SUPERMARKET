let cart = {};
let likedIds = {};
let revealedDescIds = {};
let activeCategory = "All";
let quickFilter = "";
let selectedArea = "";
let isCustomLocation = false;

const DELIVERY_FEE = Number(STORE_CONFIG.deliveryFee || 20);
const WA_PHONE = "233599602669";

function formatMoney(val) {
  return STORE_CONFIG.currency + " " + Number(val).toFixed(2);
}

function initApp() {
  document.title = STORE_CONFIG.storeName;
  document.getElementById("store-name").textContent = STORE_CONFIG.storeName;
  document.getElementById("delivery-badge").textContent = STORE_CONFIG.deliveryBadgeText;
  document.getElementById("bill-delivery").textContent = formatMoney(DELIVERY_FEE);

  try {
    const saved = JSON.parse(localStorage.getItem("en_supermarket_customer") || "{}");
    if (saved.name) document.getElementById("cust-name").value = saved.name;
    if (saved.landmark) document.getElementById("cust-landmark").value = saved.landmark;
    if (saved.isCustom) {
      selectCustomLocation(saved.customArea || "");
    } else if (saved.area) {
      chooseArea(saved.area, false);
    }
  } catch (e) {}

  buildCategoryTabs();
  renderPopularRow();
  renderProductGrid();
  renderLocationList(UCC_LOCATIONS);
  updateCartUI();
  syncWhatsAppLinks();
}

function buildCategoryTabs() {
  const uniqueCats = [...new Set(MENU_ITEMS.map(item => item.category))];
  const tabs = ["All", "🔥 Popular", ...uniqueCats];
  const container = document.getElementById("category-tabs");

  container.innerHTML = tabs.map(cat =>
    '<button type="button" class="cat-tab ' + (cat === activeCategory ? 'active' : '') + '" onclick="selectCategory(\'' + cat + '\')">' + cat + '</button>'
  ).join("");
}

function selectCategory(cat) {
  activeCategory = cat;
  quickFilter = "";
  document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  buildCategoryTabs();
  renderProductGrid();
}

function applyQuickFilter(e, type) {
  quickFilter = (quickFilter === type) ? "" : type;
  activeCategory = "All";
  buildCategoryTabs();
  document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  if (quickFilter && e && e.currentTarget) e.currentTarget.classList.add("active");
  renderProductGrid();
}

function handleSearch() {
  const val = document.getElementById("search-input").value;
  document.getElementById("clear-search-btn").classList.toggle("hidden", !val);
  renderProductGrid();
  updateEmptyWhatsAppLink();
}

function submitSearch(e) {
  if (e) e.preventDefault();
  const input = document.getElementById("search-input");
  input.blur();
  renderProductGrid();
  updateEmptyWhatsAppLink();
  const catalog = document.getElementById("catalog-section");
  if (catalog) {
    catalog.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function clearSearch() {
  document.getElementById("search-input").value = "";
  document.getElementById("clear-search-btn").classList.add("hidden");
  renderProductGrid();
  updateEmptyWhatsAppLink();
}

function updateEmptyWhatsAppLink() {
  const searched = document.getElementById("search-input").value.trim();
  const msg = searched
    ? "Hello E.N. Supermarket! I'm browsing your online store and couldn't find *" + searched + "*. Do you have it in stock?"
    : "Hello E.N. Supermarket! I'm browsing your online store and need an item not listed on the menu.";
  const emptyLink = document.getElementById("empty-wa-link");
  if (emptyLink) {
    emptyLink.href = "https://wa.me/" + WA_PHONE + "?text=" + encodeURIComponent(msg);
  }
}

function createCardHTML(item, isPopularCard) {
  const qty = cart[item.id] || 0;
  const isLiked = !!likedIds[item.id];
  const showDesc = !!revealedDescIds[item.id];

  let actionButton = "";
  if (!item.inStock) {
    actionButton = '<button type="button" class="sold-btn" disabled>Out</button>';
  } else if (qty === 0) {
    actionButton = '<button type="button" class="add-btn" onclick="changeQty(' + item.id + ', 1)">+ Add</button>';
  } else {
    actionButton = '<div class="qty-pill">' +
      '<button type="button" onclick="changeQty(' + item.id + ', -1)">−</button>' +
      '<span>' + qty + '</span>' +
      '<button type="button" onclick="changeQty(' + item.id + ', 1)">+</button>' +
    '</div>';
  }

  return '<div class="product-card ' + (isPopularCard ? 'pop-card' : '') + '">' +
    '<div class="img-box" onclick="toggleDescription(' + item.id + ')">' +
      '<img src="' + item.image + '" alt="' + item.name + '" loading="lazy" />' +
      (item.popular ? '<span class="pop-tag">🔥 Popular</span>' : '') +
      '<button type="button" class="like-btn ' + (isLiked ? 'liked' : '') + '" onclick="event.stopPropagation(); toggleLike(' + item.id + ')">' +
        (isLiked ? '❤️' : '♡') +
      '</button>' +
      '<div class="desc-overlay ' + (showDesc ? 'visible' : '') + '">' +
        '<p>' + item.description + '</p>' +
        '<span class="tap-close">Tap to close</span>' +
      '</div>' +
    '</div>' +
    '<div class="card-info">' +
      '<h3 class="prod-title" onclick="toggleDescription(' + item.id + ')">' + item.name + '</h3>' +
      '<div class="card-bottom">' +
        '<span class="prod-price">' + formatMoney(item.price) + '</span>' +
        actionButton +
      '</div>' +
    '</div>' +
  '</div>';
}

function renderPopularRow() {
  const popularItems = MENU_ITEMS.filter(i => i.popular);
  const row = document.getElementById("popular-row");
  if (popularItems.length === 0) {
    document.getElementById("popular-section").classList.add("hidden");
    return;
  }
  row.innerHTML = popularItems.map(item => createCardHTML(item, true)).join("");
}

function renderProductGrid() {
  const q = document.getElementById("search-input").value.trim().toLowerCase();
  const grid = document.getElementById("product-grid");
  const empty = document.getElementById("empty-state");

  const filtered = MENU_ITEMS.filter(item => {
    const matchesSearch = !q ||
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q);

    let matchesCat = true;
    if (activeCategory === "🔥 Popular") {
      matchesCat = !!item.popular;
    } else if (activeCategory !== "All") {
      matchesCat = item.category === activeCategory;
    }

    let matchesChip = true;
    if (quickFilter === "under15") matchesChip = item.price <= 15;
    if (quickFilter === "indomie") matchesChip = item.name.toLowerCase().includes("indomie") || item.name.toLowerCase().includes("spaghetti");
    if (quickFilter === "milk") matchesChip = item.category === "Dairy & Beverages";
    if (quickFilter === "cartons") matchesChip = item.name.toLowerCase().includes("carton");

    return matchesSearch && matchesCat && matchesChip;
  });

  document.getElementById("catalog-heading").textContent = activeCategory === "All" ? "All Provisions" : activeCategory;
  document.getElementById("item-count-label").textContent = filtered.length + " items";

  if (filtered.length === 0) {
    grid.innerHTML = "";
    empty.classList.remove("hidden");
  } else {
    empty.classList.add("hidden");
    grid.innerHTML = filtered.map(item => createCardHTML(item, false)).join("");
  }
}
function toggleDescription(id) {
  revealedDescIds[id] = !revealedDescIds[id];
  renderPopularRow();
  renderProductGrid();
}

function toggleLike(id) {
  likedIds[id] = !likedIds[id];
  renderPopularRow();
  renderProductGrid();
  if (likedIds[id]) showToast("Liked ❤️");
}

function changeQty(id, delta) {
  const next = (cart[id] || 0) + delta;
  if (next <= 0) {
    delete cart[id];
  } else {
    cart[id] = next;
    if (delta > 0) showToast("Added to basket ✓");
  }
  renderPopularRow();
  renderProductGrid();
  updateCartUI();
  syncWhatsAppLinks();
}

function updateCartUI() {
  const ids = Object.keys(cart).map(Number);
  let count = 0;
  let subtotal = 0;

  const listEl = document.getElementById("cart-items-list");
  if (ids.length === 0) {
    listEl.innerHTML = '<p class="empty-cart-msg">Your basket is empty. Add provisions to begin!</p>';
  } else {
    listEl.innerHTML = ids.map(id => {
      const item = MENU_ITEMS.find(i => i.id === id);
      const qty = cart[id];
      const lineTotal = item.price * qty;
      count += qty;
      subtotal += lineTotal;

      return '<div class="cart-line">' +
        '<div class="cart-line-info">' +
          '<strong>' + item.name + '</strong>' +
          '<span>' + formatMoney(item.price) + ' × ' + qty + ' = <b>' + formatMoney(lineTotal) + '</b></span>' +
        '</div>' +
        '<div class="qty-pill">' +
          '<button type="button" onclick="changeQty(' + id + ', -1)">−</button>' +
          '<span>' + qty + '</span>' +
          '<button type="button" onclick="changeQty(' + id + ', 1)">+</button>' +
        '</div>' +
      '</div>';
    }).join("");
  }

  const grandTotal = count > 0 ? (subtotal + DELIVERY_FEE) : 0;

  document.getElementById("header-cart-count").textContent = count;
  document.getElementById("float-count").textContent = count;
  document.getElementById("float-subtotal").textContent = "Subtotal: " + formatMoney(subtotal) + " (+ GH₵ 20 delivery)";

  document.getElementById("bill-subtotal").textContent = formatMoney(subtotal);
  document.getElementById("bill-delivery").textContent = formatMoney(count > 0 ? DELIVERY_FEE : 0);
  document.getElementById("bill-total").textContent = formatMoney(grandTotal);
  document.getElementById("btn-total").textContent = formatMoney(grandTotal);

  const floatBar = document.getElementById("floating-basket");
  if (count > 0) {
    floatBar.classList.remove("hidden");
    floatBar.classList.remove("bounce");
    void floatBar.offsetWidth;
    floatBar.classList.add("bounce");
  } else {
    floatBar.classList.add("hidden");
  }
}

let toastTimer;
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1600);
}

function renderLocationList(list) {
  const dd = document.getElementById("location-dropdown");
  let html = list.map(loc =>
    '<div class="loc-option" onclick="chooseArea(\'' + loc.replace(/'/g, "\\'") + '\', true)">📍 ' + loc + '</div>'
  ).join("");
  html += '<div class="loc-option custom-opt" onclick="selectCustomLocation(\'\')">✏️ Location not listed? Enter custom location</div>';
  dd.innerHTML = html;
}

function openLocationDropdown() {
  document.getElementById("location-dropdown").classList.remove("hidden");
  filterLocations();
}

function filterLocations() {
  const q = document.getElementById("location-search").value.trim().toLowerCase();
  const matches = UCC_LOCATIONS.filter(loc => loc.toLowerCase().includes(q));
  renderLocationList(matches);
  document.getElementById("location-dropdown").classList.remove("hidden");
}

function chooseArea(area, shouldSave) {
  selectedArea = area;
  isCustomLocation = false;
  document.getElementById("location-search").value = area;
  document.getElementById("location-dropdown").classList.add("hidden");
  document.getElementById("custom-location-wrap").classList.add("hidden");
  if (shouldSave) onCheckoutFormChange();
}

function selectCustomLocation(prefill) {
  isCustomLocation = true;
  selectedArea = "";
  document.getElementById("location-search").value = "Custom Location";
  document.getElementById("location-dropdown").classList.add("hidden");
  document.getElementById("custom-location-wrap").classList.remove("hidden");
  if (prefill) document.getElementById("custom-location-input").value = prefill;
  onCheckoutFormChange();
}

document.addEventListener("click", function(e) {
  if (!e.target.closest(".location-picker")) {
    document.getElementById("location-dropdown").classList.add("hidden");
  }
});

function onCheckoutFormChange() {
  saveCustomerDraft();
  syncWhatsAppLinks();
}

function saveCustomerDraft() {
  try {
    const data = {
      name: document.getElementById("cust-name").value.trim(),
      area: selectedArea,
      isCustom: isCustomLocation,
      customArea: document.getElementById("custom-location-input").value.trim(),
      landmark: document.getElementById("cust-landmark").value.trim()
    };
    localStorage.setItem("en_supermarket_customer", JSON.stringify(data));
  } catch (e) {}
}

function openCheckout() {
  updateCartUI();
  syncWhatsAppLinks();
  document.getElementById("checkout-overlay").classList.remove("hidden");
  document.getElementById("checkout-sheet").classList.remove("hidden");
}

function closeCheckout() {
  document.getElementById("checkout-overlay").classList.add("hidden");
  document.getElementById("checkout-sheet").classList.add("hidden");
}

function generateOrderReceipt() {
  const ids = Object.keys(cart).map(Number);
  const name = document.getElementById("cust-name").value.trim();
  const landmark = document.getElementById("cust-landmark").value.trim();
  const note = document.getElementById("cust-note").value.trim();
  const finalArea = isCustomLocation
    ? document.getElementById("custom-location-input").value.trim()
    : (selectedArea || document.getElementById("location-search").value.trim());

  let subtotal = 0;
  let lines = [
    "*NEW ORDER — " + STORE_CONFIG.storeName + "*",
    "👤 *Name:* " + name,
    "📍 *Area:* " + finalArea,
    "🏠 *Room / Landmark:* " + landmark
  ];
  if (note) lines.push("📝 *Note:* " + note);
  lines.push("\n*ITEMS ORDERED:*");

  ids.forEach(id => {
    const item = MENU_ITEMS.find(i => i.id === id);
    const qty = cart[id];
    const sub = item.price * qty;
    subtotal += sub;
    lines.push("• " + qty + "x " + item.name + " (" + formatMoney(sub) + ")");
  });

  const grandTotal = subtotal + DELIVERY_FEE;
  lines.push("\n🧾 *Items Subtotal:* " + formatMoney(subtotal));
  lines.push("🛵 *Delivery Fee:* " + formatMoney(DELIVERY_FEE));
  lines.push("💰 *GRAND TOTAL: " + formatMoney(grandTotal) + "*");
  lines.push("💳 *Payment:* " + STORE_CONFIG.paymentNotice);

  return lines.join("\n");
}

function syncWhatsAppLinks() {
  const link = document.getElementById("wa-checkout-link");
  if (!link) return;
  const msg = generateOrderReceipt();
  link.href = "https://wa.me/" + WA_PHONE + "?text=" + encodeURIComponent(msg);
}

function validateCheckout() {
  const ids = Object.keys(cart).map(Number);
  if (ids.length === 0) {
    alert("Please add at least one product to your basket first!");
    return false;
  }
  const name = document.getElementById("cust-name").value.trim();
  const landmark = document.getElementById("cust-landmark").value.trim();
  const finalArea = isCustomLocation
    ? document.getElementById("custom-location-input").value.trim()
    : (selectedArea || document.getElementById("location-search").value.trim());

  if (!name || !finalArea || !landmark) {
    alert("Please enter your Name, Delivery Area, and Room No. / Landmark.");
    return false;
  }
  saveCustomerDraft();
  return true;
}

function handleWhatsAppAnchorClick(e) {
  if (!validateCheckout()) {
    e.preventDefault();
    return false;
  }
  syncWhatsAppLinks();
  return true;
}

function copyOrderFallback() {
  if (!validateCheckout()) return;
  navigator.clipboard.writeText(generateOrderReceipt()).then(() => {
    alert("Order copied! Paste it in WhatsApp to 0599602669.");
  });
}

initApp();
