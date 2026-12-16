document.addEventListener("DOMContentLoaded", () => {
  const logoImg = document.getElementById("brandLogo");
  const modalLogoImg = document.getElementById("modalLogoImg");
  const logoTrigger = document.getElementById("logoTrigger");
  const logoModal = document.getElementById("logoModal");
  const closeLogoModal = document.getElementById("closeLogoModal");

  const homeDropdown = document.getElementById("homeDropdown");
  const homeDropdownBtn = document.getElementById("homeDropdownBtn");
  const dirToggleBtn = document.getElementById("dirToggleBtn");
  const dirIconLtr = document.getElementById("dirIconLtr");
  const dirIconRtl = document.getElementById("dirIconRtl");
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const themeIconSun = document.getElementById("themeIconSun");
  const themeIconMoon = document.getElementById("themeIconMoon");

  const cartToggleBtn = document.getElementById("cartToggleBtn");
  const cartDropdown = document.getElementById("cartDropdown");
  const cartCount = document.getElementById("cartCount");
  const cartItemsLabel = document.getElementById("cartItemsLabel");
  const cartItemsList = document.getElementById("cartItemsList");
  const cartDeliveryStatus = document.getElementById("cartDeliveryStatus");
  const referFriendCheckbox = document.getElementById("referFriendCheckbox");
  const cartTotalLabel = document.getElementById("cartTotalLabel");

  const mobileToggleBtn = document.getElementById("mobileToggleBtn");
  const gcNav = document.getElementById("gcNav");
  const heroQuickOrderBtn = document.getElementById("heroQuickOrderBtn");
  const heroShowcaseStage = document.getElementById("heroShowcaseStage");
  const sec2Toast = document.getElementById("gcSec2Toast");

  const formatINR = (amount) => `\u20B9${Math.round(Number(amount) || 0).toLocaleString("en-IN")}`;

  const makeFallbackSvg = (label = "Golden Crust") => {
    const safe = String(label).replace(/[<>&"]/g, "").slice(0, 28) || "Golden Crust";
    return `data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22640%22%20height%3D%22420%22%20viewBox%3D%220%200%20640%20420%22%3E%3Crect%20width%3D%22640%22%20height%3D%22420%22%20fill%3D%22%23261208%22%2F%3E%3Ccircle%20cx%3D%22320%22%20cy%3D%22185%22%20r%3D%2272%22%20fill%3D%22%23c98218%22%20fill-opacity%3D%220.22%22%20stroke%3D%22%23e6a93b%22%20stroke-width%3D%223%22%2F%3E%3Ctext%20x%3D%22320%22%20y%3D%22193%22%20fill%3D%22%23ffe094%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2224%22%20text-anchor%3D%22middle%22%3EGC%3C%2Ftext%3E%3Ctext%20x%3D%22320%22%20y%3D%22295%22%20fill%3D%22%23fff8eb%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2222%22%20text-anchor%3D%22middle%22%3E${encodeURIComponent(safe)}%3C%2Ftext%3E%3C%2Fsvg%3E`;
  };

  const attachImageFallbacks = () => {
    document.querySelectorAll("img").forEach((img) => {
      if (img.dataset.fallbackBound) return;
      img.dataset.fallbackBound = "true";
      img.addEventListener("error", () => {
        if (img.dataset.fallbackApplied) return;
        img.dataset.fallbackApplied = "true";
        img.src = makeFallbackSvg(img.alt || "Artisan Bake");
      });
    });
  };
  attachImageFallbacks();

  let toastTimer;
  const showToast = (msg) => {
    if (!sec2Toast) return;
    sec2Toast.textContent = msg;
    sec2Toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => sec2Toast.classList.remove("show"), 2600);
  };

  if (logoTrigger && logoModal) {
    const openModal = () => {
      if (modalLogoImg && logoImg) modalLogoImg.src = logoImg.currentSrc || logoImg.src;
      logoModal.classList.add("open");
      logoModal.setAttribute("aria-hidden", "false");
    };
    const closeModal = () => {
      logoModal.classList.remove("open");
      logoModal.setAttribute("aria-hidden", "true");
    };
    logoTrigger.addEventListener("click", openModal);
    if (closeLogoModal) closeLogoModal.addEventListener("click", closeModal);
    logoModal.addEventListener("click", (e) => {
      if (e.target === logoModal) closeModal();
    });
  }

  // Persist Theme & Reading Direction across all HTML pages
  const applySavedPrefs = () => {
    const savedTheme = localStorage.getItem("gcTheme") || "light";
    const savedDir = localStorage.getItem("gcDir") || "ltr";
    document.documentElement.setAttribute("data-theme", savedTheme);
    document.documentElement.setAttribute("dir", savedDir);
    if (themeToggleBtn) themeToggleBtn.dataset.themeVal = savedTheme;
    if (themeIconSun) themeIconSun.style.display = savedTheme === "light" ? "block" : "none";
    if (themeIconMoon) themeIconMoon.style.display = savedTheme === "dark" ? "block" : "none";
    if (dirToggleBtn) dirToggleBtn.dataset.dir = savedDir;
    if (dirIconLtr) dirIconLtr.style.display = savedDir === "ltr" ? "block" : "none";
    if (dirIconRtl) dirIconRtl.style.display = savedDir === "rtl" ? "block" : "none";
  };
  applySavedPrefs();

  if (themeToggleBtn) {
    const toggleTheme = () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      const nextTheme = current === "light" ? "dark" : "light";
      localStorage.setItem("gcTheme", nextTheme);
      applySavedPrefs();
    };
    themeToggleBtn.addEventListener("click", toggleTheme);
    themeToggleBtn.addEventListener("dblclick", (e) => { e.preventDefault(); toggleTheme(); });
  }

  if (dirToggleBtn) {
    const toggleReadingDir = () => {
      const currentDir = document.documentElement.getAttribute("dir") || "ltr";
      const nextDir = currentDir === "ltr" ? "rtl" : "ltr";
      localStorage.setItem("gcDir", nextDir);
      applySavedPrefs();
    };
    dirToggleBtn.addEventListener("click", toggleReadingDir);
    dirToggleBtn.addEventListener("dblclick", (e) => { e.preventDefault(); toggleReadingDir(); });
  }

  if (homeDropdownBtn && homeDropdown) {
    let closeDropTimer;
    homeDropdownBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const isOpen = homeDropdown.classList.toggle("open");
      homeDropdownBtn.setAttribute("aria-expanded", String(isOpen));
    });
    homeDropdown.addEventListener("mouseenter", () => {
      clearTimeout(closeDropTimer);
      homeDropdown.classList.add("open");
      homeDropdownBtn.setAttribute("aria-expanded", "true");
    });
    homeDropdown.addEventListener("mouseleave", () => {
      closeDropTimer = setTimeout(() => {
        homeDropdown.classList.remove("open");
        homeDropdownBtn.setAttribute("aria-expanded", "false");
      }, 320);
    });
  }

  if (cartToggleBtn && cartDropdown) {
    cartToggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = cartDropdown.classList.toggle("open");
      cartToggleBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  if (mobileToggleBtn && gcNav) {
    mobileToggleBtn.addEventListener("click", () => {
      const isOpen = gcNav.classList.toggle("open");
      mobileToggleBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  document.addEventListener("click", (e) => {
    if (homeDropdown && !homeDropdown.contains(e.target)) {
      homeDropdown.classList.remove("open");
      if (homeDropdownBtn) homeDropdownBtn.setAttribute("aria-expanded", "false");
    }
    if (cartDropdown && !cartDropdown.contains(e.target) && e.target !== cartToggleBtn && !cartToggleBtn?.contains(e.target)) {
      cartDropdown.classList.remove("open");
    }
  });

  // Persistent Shopping Basket across pages with Remove option
  const defaultBasket = [
    { name: "Belgian Black Forest Gateau", price: 850 },
    { name: "Cultured Butter Croissant", price: 160 }
  ];
  let basketItems = defaultBasket;
  try {
    const saved = JSON.parse(localStorage.getItem("gcBasket") || "null");
    if (Array.isArray(saved)) basketItems = saved;
  } catch {
    basketItems = defaultBasket;
  }

  const saveBasket = () => {
    try {
      localStorage.setItem("gcBasket", JSON.stringify(basketItems));
    } catch {}
  };

  const updateCartUI = () => {
    if (cartCount) cartCount.textContent = String(basketItems.length);
    if (cartItemsLabel) cartItemsLabel.textContent = `${basketItems.length} Item${basketItems.length === 1 ? "" : "s"}`;
    if (cartItemsList) {
      if (basketItems.length === 0) {
        cartItemsList.innerHTML = `<li class="gc-cart-empty">Your basket is empty. Add fresh bakes!</li>`;
      } else {
        cartItemsList.innerHTML = basketItems
          .map(
            (it, idx) =>
              `<li>
                <span>${it.name}</span>
                <span class="gc-cart-item-right">
                  <span>${formatINR(it.price)}</span>
                  <button type="button" class="gc-cart-remove-btn" data-remove-idx="${idx}" title="Remove item" aria-label="Remove ${it.name}">&times;</button>
                </span>
              </li>`
          )
          .join("");
      }
    }
    const subtotal = basketItems.reduce((sum, it) => sum + it.price, 0);
    const referDiscount = referFriendCheckbox && referFriendCheckbox.checked ? subtotal * 0.25 : 0;
    const total = Math.max(0, subtotal - referDiscount);
    if (cartTotalLabel) {
      cartTotalLabel.textContent = referDiscount > 0 ? `${formatINR(total)} (25% OFF)` : formatINR(total);
    }
    if (cartDeliveryStatus) {
      if (basketItems.length >= 3) {
        cartDeliveryStatus.innerHTML = `<strong>FREE Delivery Unlocked!</strong> (3+ Items in Basket)`;
      } else {
        const rem = 3 - basketItems.length;
        cartDeliveryStatus.innerHTML = `Add ${rem} more item${rem === 1 ? "" : "s"} for <strong>FREE Delivery</strong> (Any 3 Items!)`;
      }
    }
  };

  const addToBasket = (name, price) => {
    basketItems.push({ name, price: Number(price) || 0 });
    saveBasket();
    updateCartUI();
    const freeNote = basketItems.length >= 3 ? " • FREE Delivery Unlocked!" : "";
    showToast(`Added "${name}" to basket${freeNote}`);
  };

  if (cartItemsList) {
    cartItemsList.addEventListener("click", (e) => {
      const removeBtn = e.target.closest(".gc-cart-remove-btn");
      if (!removeBtn) return;
      e.stopPropagation();
      const idx = Number(removeBtn.dataset.removeIdx);
      if (!Number.isNaN(idx) && idx >= 0 && idx < basketItems.length) {
        const [removed] = basketItems.splice(idx, 1);
        saveBasket();
        updateCartUI();
        showToast(`Removed "${removed.name}" from basket`);
      }
    });
  }

  if (referFriendCheckbox) referFriendCheckbox.addEventListener("change", updateCartUI);

  document.body.addEventListener("click", (e) => {
    const addBtn = e.target.closest(".gc-add-cart-btn");
    if (addBtn) {
      e.stopPropagation();
      addToBasket(addBtn.dataset.item || "Signature Pastry", parseFloat(addBtn.dataset.price || "250"));
    }
  });

  if (heroQuickOrderBtn) {
    heroQuickOrderBtn.addEventListener("click", () => addToBasket("Belgian Black Forest Gateau", 850));
  }

  updateCartUI();

  /* =========================================================
     INTERACTIVE ORDER NOW MODAL LOGIC
     ========================================================= */
  const orderNowBtn = document.getElementById("orderNowBtn");
  const orderModal = document.getElementById("gcOrderModal");
  const closeOrderModalBtn = document.getElementById("closeOrderModal");
  const orderItemSelect = document.getElementById("orderItemSelect");
  const orderPackSelect = document.getElementById("orderPackSelect");
  const orderDietSelect = document.getElementById("orderDietSelect");
  const orderNoteInput = document.getElementById("orderNoteInput");
  const orderSummaryText = document.getElementById("orderSummaryText");
  const orderComputedPrice = document.getElementById("orderComputedPrice");
  const orderAddToBasketBtn = document.getElementById("orderAddToBasketBtn");
  const gcQuickOrderForm = document.getElementById("gcQuickOrderForm");
  const gcOrderConfirmMsg = document.getElementById("gcOrderConfirmMsg");

  if (orderNowBtn) {
    orderNowBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (orderModal) {
        orderModal.classList.add("open");
        orderModal.setAttribute("aria-hidden", "false");
      }
    });
  }

  const refreshOrderCalc = () => {
    if (!orderItemSelect || !orderPackSelect) return { name: "Belgian Black Forest Gateau", total: 850 };
    const base = Number(orderItemSelect.selectedOptions[0]?.dataset.base || 850);
    const mult = Number(orderPackSelect.selectedOptions[0]?.dataset.mult || 1);
    const total = base * mult;
    const diet = orderDietSelect?.value || "100% Pure Eggless";
    if (orderSummaryText) {
      orderSummaryText.textContent = `${orderItemSelect.value} (${mult}x • ${diet})`;
    }
    if (orderComputedPrice) {
      orderComputedPrice.textContent = formatINR(total);
    }
    document.querySelectorAll(".gc-order-pick-card").forEach((card) => {
      card.classList.toggle("active", card.dataset.pickVal === orderItemSelect.value);
    });
    return { name: `${orderItemSelect.value} (${mult}x, ${diet})`, total };
  };

  document.querySelectorAll(".gc-order-pick-card").forEach((card) => {
    card.addEventListener("click", () => {
      if (orderItemSelect && card.dataset.pickVal) {
        orderItemSelect.value = card.dataset.pickVal;
        refreshOrderCalc();
      }
    });
  });

  if (orderItemSelect) orderItemSelect.addEventListener("change", refreshOrderCalc);
  if (orderPackSelect) orderPackSelect.addEventListener("change", refreshOrderCalc);
  if (orderDietSelect) orderDietSelect.addEventListener("change", refreshOrderCalc);
  refreshOrderCalc();

  if (closeOrderModalBtn && orderModal) {
    closeOrderModalBtn.addEventListener("click", () => {
      orderModal.classList.remove("open");
      orderModal.setAttribute("aria-hidden", "true");
      if (gcOrderConfirmMsg) gcOrderConfirmMsg.textContent = "";
    });
    orderModal.addEventListener("click", (e) => {
      if (e.target === orderModal) {
        orderModal.classList.remove("open");
        orderModal.setAttribute("aria-hidden", "true");
        if (gcOrderConfirmMsg) gcOrderConfirmMsg.textContent = "";
      }
    });
  }

  if (orderAddToBasketBtn) {
    orderAddToBasketBtn.addEventListener("click", () => {
      const { name, total } = refreshOrderCalc();
      addToBasket(name, total);
      if (gcOrderConfirmMsg) gcOrderConfirmMsg.textContent = `Added "${name}" to your basket!`;
    });
  }

  if (gcQuickOrderForm) {
    gcQuickOrderForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const { name, total } = refreshOrderCalc();
      const note = orderNoteInput?.value?.trim();
      addToBasket(name, total);
      if (gcOrderConfirmMsg) {
        gcOrderConfirmMsg.textContent = `Order placed for ${name} (${formatINR(total)})${note ? ` • Note: "${note}"` : ""}. Fresh bake queued!`;
      }
      if (orderNoteInput) orderNoteInput.value = "";
    });
  }

  /* =========================================================
     HOME 2 BRIGHT PATISSERIE GALLERY SWITCHER
     ========================================================= */
  document.querySelectorAll(".gc-h2-tasting-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".gc-h2-tasting-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      const bgEl = document.getElementById("h2HeroBackdrop");
      const titleEl = document.getElementById("h2HeroHeading");
      const subEl = document.getElementById("h2HeroSubcopy");
      const capTitleEl = document.getElementById("h2FrameTitle");
      const capMetaEl = document.getElementById("h2FrameMeta");
      const capBtnEl = document.getElementById("h2FrameAddBtn");
      if (bgEl && pill.dataset.h2Bg) {
        delete bgEl.dataset.fallbackApplied;
        bgEl.src = pill.dataset.h2Bg;
      }
      if (titleEl && pill.dataset.h2Title) titleEl.innerHTML = pill.dataset.h2Title;
      if (subEl && pill.dataset.h2Sub) subEl.textContent = pill.dataset.h2Sub;
      if (capTitleEl && pill.dataset.h2CapTitle) capTitleEl.textContent = pill.dataset.h2CapTitle;
      if (capMetaEl && pill.dataset.h2CapMeta) capMetaEl.textContent = pill.dataset.h2CapMeta;
      if (capBtnEl && pill.dataset.h2Item && pill.dataset.h2Price) {
        capBtnEl.dataset.item = pill.dataset.h2Item;
        capBtnEl.dataset.price = pill.dataset.h2Price;
        capBtnEl.innerHTML = `<span>+ Add (${formatINR(pill.dataset.h2Price)})</span>`;
      }
    });
  });

  const filterBtns = document.querySelectorAll(".gc-filter-btn");
  const productCards = document.querySelectorAll("#gcMenuGrid .gc-product-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      productCards.forEach((card) => {
        card.classList.toggle("is-hidden", filter !== "all" && card.dataset.category !== filter);
      });
    });
  });

  const contactForm = document.getElementById("gcContactForm");
  const formStatus = document.getElementById("gcFormStatus");
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const type = document.getElementById("gcType")?.value || "Feedback";
      const name = document.getElementById("gcName")?.value || "Guest";
      formStatus.textContent = `Dhanyavaad, ${name}! Your ${type} has been sent to our Hyderabad bakery manager.`;
      showToast(`${type} submitted successfully!`);
      contactForm.reset();
    });
  }

  /* =========================================================
     FULL 20-ITEM INDIAN & ARTISAN BAKERY CATALOG (REAL PHOTOS + INR ₹)
     ========================================================= */
  const bakeryCatalog = [
    { name: "Belgian Black Forest Gateau", category: "Signature Cake", shapeType: "cake", tag: "Hero Flagship", price: 850, prepTime: "45 Mins Bake + 3 Hrs Chilled Ganache Set", weight: "1.0 Kg • 8–10 Slices", diet: "Contains Dairy & Gluten • 100% Eggless Available", pairing: "Chikmagalur Filter Coffee", img: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=800&q=80", desc: "Gold metallic cake board supporting a ribbed white whipped cream exterior, glossy dark chocolate ganache drip, 8 piped cream rosettes, dark chocolate curls, and glossy red cherries.", layers: "3 dark cocoa sponge layers, 2 whipped cream & cherry filling layers, ribbed white cream exterior, 72% dark chocolate ganache drip.", flavors: "72% dark couverture chocolate, orchard cherries, Madagascar vanilla whipped cream.", history: "Our founding 1998 Hyderabad flagship cake, loved across family birthdays and milestone dinners.", boardTone: "gold", exteriorCream: "#f7f3eb", exteriorShade: "#cfc6b8", dripColor: "#2b1109", dripHighlight: "#592817", rosetteColor: "#fbf8f3", rosetteShade: "#d4c9ba", shavingTone: "dark-choco", cherryColor: "#e30b24", cherryDark: "#7a0210", interiorSponge: "#2e150e", interiorCream: "#faf6ef", interiorFilling: "#b5071b" },
    { name: "Blush Raspberry Rose Cake", category: "Signature Cake", shapeType: "cake", tag: "Rose Edition", price: 950, prepTime: "50 Mins Bake + 2.5 Hrs Chilled Buttercream", weight: "1.0 Kg • 8–10 Slices", diet: "Contains Almond, Dairy & Gluten • Eggless Option", pairing: "Kashmiri Kahwa or Rose Oolong Tea", img: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80", desc: "Delicate vanilla-almond sponge enveloped in ribbed blush-pink buttercream, ruby berry glaze drip, piped rose rosettes, berry crumbs, and fresh raspberries.", layers: "3 almond-vanilla sponge tiers, tart berry reduction core, ribbed blush cream, ruby glaze drip.", flavors: "Kannauj rosewater, roasted California almond, orchard raspberry, vanilla bean.", history: "Created for our bridal showcase, blending aromatic Indian rosewater with delicate French sponge craft.", boardTone: "pearl", exteriorCream: "#fae3e8", exteriorShade: "#d9b0ba", dripColor: "#a81c36", dripHighlight: "#db4460", rosetteColor: "#f5ccd5", rosetteShade: "#c78f9c", shavingTone: "berry-crumb", cherryColor: "#c91f37", cherryDark: "#690817", interiorSponge: "#f0d3c2", interiorCream: "#fcebef", interiorFilling: "#b81d38" },
    { name: "Cultured Butter Croissant", category: "Flaky Viennoiserie", shapeType: "croissant", tag: "Baked 6 AM", price: 160, prepTime: "72 Hrs Cold Lamination + 18 Mins Bake", weight: "95 g • Single Pastry", diet: "Contains Dairy & Wheat Gluten", pairing: "South Indian Filter Kaapi", img: "https://images.unsplash.com/photo-1623334044303-241021148842?auto=format&fit=crop&w=800&q=80", desc: "72-hour cold-fermented pastry laminated with pure cultured butter for 27 crisp, honeycombed golden layers.", layers: "27 alternating dough and cultured butter folds, wild levain preferment, golden caramelized crust.", flavors: "Cultured sweet cream butter, heritage wheat, subtle wildflower honey.", history: "Baked fresh at 6:00 AM daily in our Jubilee Hills lamination kitchen.", boardTone: "gold", exteriorCream: "#e8b366", exteriorShade: "#b87928", dripColor: "#9c5919", dripHighlight: "#cf8336", rosetteColor: "#fae5c3", rosetteShade: "#d4b381", shavingTone: "caramel-flake", cherryColor: "#b85d14", cherryDark: "#663006", interiorSponge: "#e3b674", interiorCream: "#fff3de", interiorFilling: "#b5691d" },
    { name: "Mahabaleshwar Strawberry Tart", category: "Orchard Tart", shapeType: "tart", tag: "Chef's Pick", price: 240, prepTime: "35 Mins Sablé Bake + 2 Hrs Custard Chill", weight: "180 g • Individual Tartlet", diet: "Contains Almond, Dairy & Gluten • Eggless Available", pairing: "Darjeeling First Flush Tea", img: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=800&q=80", desc: "Crisp vanilla sablé pastry shell filled with silky bourbon vanilla bean custard and glazed Mahabaleshwar strawberries.", layers: "Crisp butter shortcrust shell, dark chocolate moisture barrier, vanilla custard, glazed strawberries.", flavors: "Bourbon vanilla bean, sweet Mahabaleshwar strawberry, toasted almond crust.", history: "Crafted each morning using fresh hillside strawberries steeped in light berry glaze.", boardTone: "gold", exteriorCream: "#fff4e0", exteriorShade: "#d9c29c", dripColor: "#c42336", dripHighlight: "#ed5366", rosetteColor: "#fff9ed", rosetteShade: "#dfd0b4", shavingTone: "berry-crumb", cherryColor: "#d91e36", cherryDark: "#780817", interiorSponge: "#dfb07a", interiorCream: "#fff8eb", interiorFilling: "#cf253a" },
    { name: "Khapli Wheat Sourdough Boule", category: "Hearth Bread", shapeType: "bread", tag: "36-Hr Ferment", price: 220, prepTime: "36 Hrs Wild Levain Ferment + 42 Mins Stone Bake", weight: "750 g • Whole Artisan Loaf", diet: "100% Vegan • Dairy-Free & Egg-Free", pairing: "Homemade White Butter or Olive Oil", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80", desc: "Naturally leavened 36-hour sourdough milled from ancient Indian Khapli emmer wheat with a blistered mahogany crust.", layers: "1998 wild levain starter, stone-milled Khapli wheat, sea salt, steam-baked stone crust.", flavors: "Nutty ancient Khapli wheat, gentle lactic tang, caramelized hearth crust.", history: "Baked using our 1998 wild starter culture and nutrient-rich Indian Khapli grain.", boardTone: "gold", exteriorCream: "#c98b49", exteriorShade: "#8f5922", dripColor: "#7c471b", dripHighlight: "#a86731", rosetteColor: "#f5e4c8", rosetteShade: "#cbb189", shavingTone: "caramel-flake", cherryColor: "#8f4e19", cherryDark: "#4d2708", interiorSponge: "#b8844c", interiorCream: "#f2dec0", interiorFilling: "#7a461c" },
    { name: "Filter Kaapi Chocolate Cupcakes", category: "Gourmet Cupcake", shapeType: "cupcake", tag: "Popular", price: 190, prepTime: "24 Mins Bake + 1 Hr Fudge Piping", weight: "240 g • Box of 2 Cupcakes", diet: "Contains Dairy & Gluten • Eggless Option", pairing: "Hot Filter Coffee or Masala Chai", img: "https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?auto=format&fit=crop&w=800&q=80", desc: "Rich Dutch-cocoa sponge infused with Chikmagalur roasted filter coffee and silky dark chocolate fudge swirl.", layers: "Tender cocoa-coffee crumb, molten ganache center, whipped filter-kaapi fudge frosting.", flavors: "Chikmagalur estate coffee, Dutch cocoa, organic brown sugar.", history: "Created for Hyderabad coffee lovers who enjoy bold roasted filter coffee notes in dessert.", boardTone: "gold", exteriorCream: "#ead5c5", exteriorShade: "#bfa28e", dripColor: "#331710", dripHighlight: "#663326", rosetteColor: "#4a241b", rosetteShade: "#26100b", shavingTone: "dark-choco", cherryColor: "#d99b26", cherryDark: "#7d5308", interiorSponge: "#3b1912", interiorCream: "#f2e1d5", interiorFilling: "#5c291d" },
    { name: "Jaggery Cinnamon Brioche Roll", category: "Sweet Brioche", shapeType: "croissant", tag: "Warm & Glazed", price: 180, prepTime: "14 Hrs Brioche Proof + 22 Mins Bake", weight: "165 g • Large Spiral Roll", diet: "Contains Nuts, Dairy & Gluten", pairing: "Adrak Masala Chai", img: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=800&q=80", desc: "Pillowy brioche spiral rolled with organic palm jaggery caramel, fragrant Malabar cinnamon, and roasted nuts.", layers: "Enriched brioche dough, palm jaggery cinnamon ribbon, roasted nut praline glaze.", flavors: "Malabar cinnamon, organic palm jaggery, browned butter, toasted nuts.", history: "Our 6:00 AM breakfast bestseller, glazed warm straight out of the oven.", boardTone: "gold", exteriorCream: "#e6b475", exteriorShade: "#b37c3b", dripColor: "#8f4a14", dripHighlight: "#c4712d", rosetteColor: "#faf0e1", rosetteShade: "#d4bfa2", shavingTone: "caramel-flake", cherryColor: "#9c4d14", cherryDark: "#542606", interiorSponge: "#c98542", interiorCream: "#faeedc", interiorFilling: "#854211" },
    { name: "Salted Caramel Praline Gateau", category: "Signature Cake", shapeType: "cake", tag: "Caramel Atelier", price: 920, prepTime: "45 Mins Bake + 3 Hrs Praline Crunch Set", weight: "1.0 Kg • 8–10 Slices", diet: "Contains Hazelnuts, Dairy & Gluten • Eggless Option", pairing: "Assam Orthodox Tea", img: "https://images.unsplash.com/photo-1542826438-bd32f43d626f?auto=format&fit=crop&w=800&q=80", desc: "Golden brown-butter sponge layered with sea-salt caramel, crisp hazelnut praline crunch, and silky caramel cream.", layers: "3 brown-butter sponge layers, crunchy hazelnut praline disk, sea-salt caramel drip, cream rosettes.", flavors: "Amber caramel, sea salt flakes, roasted hazelnut.", history: "Crafted to balance velvety caramel cream with crisp caramelized nut shards.", boardTone: "gold", exteriorCream: "#f5e3c8", exteriorShade: "#cfb48e", dripColor: "#8f4912", dripHighlight: "#c9742c", rosetteColor: "#fbf0de", rosetteShade: "#d4be9c", shavingTone: "caramel-flake", cherryColor: "#b85a14", cherryDark: "#632c05", interiorSponge: "#b87435", interiorCream: "#faeedc", interiorFilling: "#8c4611" },
    { name: "Pistachio Rosewater Cream Cake", category: "Signature Cake", shapeType: "cake", tag: "Festive Favorite", price: 980, prepTime: "50 Mins Bake + 3 Hrs Mascarpone Chill", weight: "1.0 Kg • 8–10 Slices", diet: "Contains Pistachio, Dairy & Gluten", pairing: "Cardamom Chai or Kahwa", img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80", desc: "Roasted green pistachio sponge layered with delicate Kannauj rosewater mascarpone cream, pistachio glaze drip, and crushed nuts.", layers: "3 roasted pistachio sponge layers, rosewater mascarpone cream, pistachio glaze drip, crushed pistachio border.", flavors: "Roasted green pistachio, Kannauj rosewater, sweet mascarpone.", history: "A top Diwali and Eid gifting favorite made with pure roasted green pistachios.", boardTone: "gold", exteriorCream: "#e5f0d8", exteriorShade: "#b5c99e", dripColor: "#587d34", dripHighlight: "#82ab59", rosetteColor: "#f2f7ec", rosetteShade: "#c4d4b2", shavingTone: "pistachio-crumb", cherryColor: "#c92a42", cherryDark: "#6e0d1c", interiorSponge: "#7e995c", interiorCream: "#f4f9ee", interiorFilling: "#5b7d36" },
    { name: "Red Velvet Mascarpone Gateau", category: "Signature Cake", shapeType: "cake", tag: "Velvet Crumb", price: 890, prepTime: "42 Mins Bake + 2.5 Hrs Cream Set", weight: "1.0 Kg • 8–10 Slices", diet: "Contains Dairy & Gluten • Eggless Option", pairing: "Iced Americano or Hibiscus Tea", img: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=800&q=80", desc: "Crimson cocoa-kissed velvet sponge paired with tang-balanced cream cheese mascarpone frosting and ruby velvet crumbs.", layers: "3 crimson cocoa buttermilk layers, whipped mascarpone frosting, ruby velvet crumb border, cream rosettes.", flavors: "Dutch cocoa, fresh buttermilk, vanilla bean mascarpone.", history: "A perennial anniversary request baked with natural beetroot-cocoa richness.", boardTone: "pearl", exteriorCream: "#fbf5ef", exteriorShade: "#d9cfc5", dripColor: "#8f1d26", dripHighlight: "#c43540", rosetteColor: "#fffaf5", rosetteShade: "#dcd2c8", shavingTone: "berry-crumb", cherryColor: "#b81422", cherryDark: "#5e050d", interiorSponge: "#8f242c", interiorCream: "#fbf4ee", interiorFilling: "#a61c28" },
    { name: "Ratnagiri Alphonso Mango Gateau", category: "Signature Cake", shapeType: "cake", tag: "Indian Orchard Special", price: 920, prepTime: "45 Mins Bake + 3 Hrs Mango Mousse Set", weight: "1.0 Kg • 8–10 Slices", diet: "Contains Dairy & Gluten • 100% Eggless Available", pairing: "Jasmine Green Tea or Cold Coffee", img: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=800&q=80", desc: "Saffron-kissed vanilla sponge layered with golden Ratnagiri Alphonso mango compote, mango glaze drip, and airy vanilla cream.", layers: "3 golden saffron-honey sponge tiers, Alphonso mango pulp compote, mango glaze drip, Chantilly cream rosettes.", flavors: "Ratnagiri Alphonso mango, Kashmiri saffron, sweet cream.", history: "Our signature Indian summer tribute pairing Alphonso mango pulp with French Chantilly cream.", boardTone: "gold", exteriorCream: "#fff3d6", exteriorShade: "#dec99b", dripColor: "#d97b0f", dripHighlight: "#f7a436", rosetteColor: "#fff9eb", rosetteShade: "#e3d3b1", shavingTone: "caramel-flake", cherryColor: "#e35d10", cherryDark: "#822f03", interiorSponge: "#e8b44c", interiorCream: "#fff7e3", interiorFilling: "#d9770b" },
    { name: "Rasmalai Saffron Tres Leches Cake", category: "Indian Fusion Gateau", shapeType: "cake", tag: "Hyderabad Bestseller", price: 990, prepTime: "45 Mins Bake + 4 Hrs Saffron Milk Soak", weight: "1.0 Kg • 8–10 Slices", diet: "100% Pure Eggless • Contains Dairy, Pistachio & Almond", pairing: "Masala Chai or Rose Milk", img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80", desc: "Ultra-soft cardamom sponge soaked in Kashmiri saffron three-milk reduction, topped with whipped rabri cream, pistachios, and rose petals.", layers: "3 cardamom milk-soaked sponge tiers, saffron rabri cream, crushed pistachio & almond border.", flavors: "Kashmiri kesar, green elaichi, roasted pistachio, rose petals.", history: "Our most-ordered fusion celebration cake in Hyderabad, uniting Bengali rasmalai with classic gateau layers.", boardTone: "gold", exteriorCream: "#fff2cc", exteriorShade: "#dec88c", dripColor: "#d48817", dripHighlight: "#f5b342", rosetteColor: "#fff9e6", rosetteShade: "#e3d2a6", shavingTone: "pistachio-crumb", cherryColor: "#c92a42", cherryDark: "#6e0d1c", interiorSponge: "#e6b85c", interiorCream: "#fff8e1", interiorFilling: "#d48817" },
    { name: "Festive Almond Macaron Box", category: "Artisan Patisserie", shapeType: "cupcake", tag: "Box of 6", price: 420, prepTime: "2 Hrs Shell Rest + 15 Mins Bake", weight: "150 g • 6 Pieces", diet: "Contains Almond & Dairy • Naturally Gluten-Free", pairing: "Nilgiri White Tea", img: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=800&q=80", desc: "Crisp-shelled almond meringue macarons filled with rose-raspberry ganache, roasted pistachio praline, and salted caramel.", layers: "Fine blanched almond meringue shells with smooth chocolate and fruit ganache centers.", flavors: "Kannauj rose, Iranian pistachio, salted caramel, dark chocolate.", history: "Piped by hand each morning for festive gifting hampers.", boardTone: "pearl", exteriorCream: "#f7d4dc", exteriorShade: "#cf9fa9", dripColor: "#b82542", dripHighlight: "#e34f6c", rosetteColor: "#fff5f7", rosetteShade: "#dec3c9", shavingTone: "berry-crumb", cherryColor: "#c91f37", cherryDark: "#690817", interiorSponge: "#f5c6d0", interiorCream: "#fff7f9", interiorFilling: "#b82542" },
    { name: "Nimbu Meringue Sablé Tart", category: "Orchard Tart", shapeType: "tart", tag: "Zesty Citrus", price: 220, prepTime: "30 Mins Bake + 2 Hrs Curd Set", weight: "175 g • Individual Tart", diet: "Contains Dairy & Gluten", pairing: "Mint Green Tea", img: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=800&q=80", desc: "Buttery shortcrust tartlet filled with tangy Gondhoraj lime and lemon curd, crowned with toasted meringue peaks.", layers: "Crisp vanilla sablé crust, bright citrus curd, torch-caramelized meringue.", flavors: "Aromatic Indian lime zest, sweet cream butter, toasted meringue.", history: "Balanced between bright citrus zing and cloud-soft caramelized meringue.", boardTone: "gold", exteriorCream: "#fff3c4", exteriorShade: "#decb8c", dripColor: "#e3b219", dripHighlight: "#ffda59", rosetteColor: "#ffffff", rosetteShade: "#e3dcd0", shavingTone: "caramel-flake", cherryColor: "#d99b16", cherryDark: "#7d5504", interiorSponge: "#dfb07a", interiorCream: "#fffdf7", interiorFilling: "#e8b923" },
    { name: "Dark Chocolate Pain au Chocolat", category: "Flaky Viennoiserie", shapeType: "croissant", tag: "Morning Favorite", price: 185, prepTime: "72 Hrs Lamination + 18 Mins Bake", weight: "105 g • Single Pastry", diet: "Contains Dairy & Wheat Gluten", pairing: "Hot Filter Coffee or Mocha", img: "https://images.unsplash.com/photo-1530610476181-d83430b64dcd?auto=format&fit=crop&w=800&q=80", desc: "Flaky laminated croissant dough wrapped around two batons of 70% dark couverture chocolate.", layers: "27 butter-laminated pastry sheets enclosing twin dark chocolate batons.", flavors: "Cultured butter, 70% dark chocolate, toasted golden pastry.", history: "Baked in two morning waves at 6:00 AM and 8:30 AM so the chocolate centers remain warm.", boardTone: "gold", exteriorCream: "#d99b4e", exteriorShade: "#9e6622", dripColor: "#2b1109", dripHighlight: "#592817", rosetteColor: "#f5dec0", rosetteShade: "#cbb08c", shavingTone: "dark-choco", cherryColor: "#8f4e19", cherryDark: "#4d2708", interiorSponge: "#e3b674", interiorCream: "#fff3de", interiorFilling: "#2b1109" },
    { name: "Rosemary Sea-Salt Focaccia", category: "Hearth Bread", shapeType: "bread", tag: "Olive Oil Hearth", price: 210, prepTime: "24 Hrs Cold Proof + 25 Mins High-Heat Bake", weight: "500 g • Artisan Slab", diet: "100% Vegan • Dairy-Free & Egg-Free", pairing: "Roasted Tomato Soup", img: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=800&q=80", desc: "High-hydration olive oil bread dimpled by hand and finished with fresh garden rosemary and flaky sea salt.", layers: "Extra-virgin olive oil dough, airy open crumb, crisp golden crust.", flavors: "Cold-pressed olive oil, garden rosemary, sea salt flakes.", history: "Baked directly on oiled hearth pans for a crisp bottom crust and pillowy interior.", boardTone: "gold", exteriorCream: "#d9a45b", exteriorShade: "#9c6b28", dripColor: "#637d36", dripHighlight: "#8ba856", rosetteColor: "#f5e6cc", rosetteShade: "#cbb896", shavingTone: "pistachio-crumb", cherryColor: "#637d36", cherryDark: "#384a19", interiorSponge: "#c99653", interiorCream: "#f7ead4", interiorFilling: "#59732e" },
    { name: "Chikmagalur Mocha Éclair", category: "Artisan Patisserie", shapeType: "cupcake", tag: "Choux Craft", price: 210, prepTime: "30 Mins Choux Bake + 1 Hr Glaze", weight: "130 g • Single Éclair", diet: "Contains Dairy & Gluten", pairing: "Espresso or Cortado", img: "https://images.unsplash.com/photo-1559620192-032c4bc4674e?auto=format&fit=crop&w=800&q=80", desc: "Crisp choux pastry piped full of roasted Chikmagalur espresso cream and dipped in glossy dark chocolate glaze.", layers: "Hollow crisp choux shell, roasted coffee diplomat cream, dark chocolate glaze.", flavors: "Chikmagalur Arabica coffee, dark cocoa, vanilla choux.", history: "Filled fresh before counter service so the choux shell stays crisp.", boardTone: "gold", exteriorCream: "#d6a16b", exteriorShade: "#9c6936", dripColor: "#240f08", dripHighlight: "#522516", rosetteColor: "#f2dec4", rosetteShade: "#c7af91", shavingTone: "dark-choco", cherryColor: "#c98218", cherryDark: "#6e4204", interiorSponge: "#c9935b", interiorCream: "#e8cbb0", interiorFilling: "#240f08" },
    { name: "Blueberry Malai Tea Loaf", category: "Hearth Bread", shapeType: "bread", tag: "Chai Time Slice", price: 280, prepTime: "48 Mins Bake + Lemon Glaze", weight: "550 g • Whole Tea Cake", diet: "100% Pure Eggless • Contains Dairy & Gluten", pairing: "Assam Chai or Chamomile Tea", img: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=800&q=80", desc: "Tender fresh-malai pound loaf studded with wild blueberries and brushed with a bright citrus sugar glaze.", layers: "Whipped malai crumb, burst blueberries, translucent lemon-vanilla glaze.", flavors: "Fresh dairy malai, wild blueberry, sweet lime.", history: "A comforting eggless tea cake designed to slice cleanly for evening chai.", boardTone: "pearl", exteriorCream: "#e3b878", exteriorShade: "#ad8142", dripColor: "#4a356e", dripHighlight: "#765ba3", rosetteColor: "#faf4eb", rosetteShade: "#d6cdc0", shavingTone: "berry-crumb", cherryColor: "#4a356e", cherryDark: "#271840", interiorSponge: "#edd29f", interiorCream: "#faf4eb", interiorFilling: "#4a356e" },
    { name: "Hazelnut Gianduja Mille-Feuille", category: "Artisan Patisserie", shapeType: "croissant", tag: "1,000 Layers", price: 260, prepTime: "40 Mins Puff Bake + 2 Hrs Assembly", weight: "190 g • Individual Slice", diet: "Contains Hazelnuts, Dairy & Gluten", pairing: "Double Espresso", img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80", desc: "Three caramelized puff pastry sheets layered with roasted hazelnut praline mousseline cream.", layers: "Caramelized puff pastry tiers, whipped hazelnut gianduja cream, powdered sugar finish.", flavors: "Roasted hazelnut, milk & dark chocolate gianduja, caramelized puff.", history: "Assembled in small batches every two hours to preserve the crisp shatter of caramelized puff pastry.", boardTone: "gold", exteriorCream: "#e3ae68", exteriorShade: "#a8732f", dripColor: "#5c3018", dripHighlight: "#8c4d2b", rosetteColor: "#f7e6ce", rosetteShade: "#ccb697", shavingTone: "caramel-flake", cherryColor: "#8f4e19", cherryDark: "#4d2708", interiorSponge: "#e3b674", interiorCream: "#d9b38c", interiorFilling: "#5c3018" },
    { name: "Dark Chocolate Espresso Torte", category: "Signature Cake", shapeType: "cake", tag: "72% Cocoa", price: 890, prepTime: "45 Mins Bake + 3 Hrs Ganache Chill", weight: "1.0 Kg • 8–10 Slices", diet: "Contains Dairy & Gluten • 100% Eggless Available", pairing: "Single-Origin Pour-Over", img: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=800&q=80", desc: "Deep Dutch-cocoa espresso sponge layered with whipped mocha ganache, dark chocolate drip, and gold-dusted cocoa curls.", layers: "3 espresso-soaked cocoa tiers, whipped dark chocolate ganache, glossy cocoa glaze drip.", flavors: "72% dark chocolate, freshly pulled espresso, vanilla bean.", history: "Created for pure chocolate devotees seeking intense roasted cocoa notes without excess sweetness.", boardTone: "gold", exteriorCream: "#472218", exteriorShade: "#26100a", dripColor: "#1c0a05", dripHighlight: "#4a2113", rosetteColor: "#6e3829", rosetteShade: "#3b1b12", shavingTone: "dark-choco", cherryColor: "#d99b26", cherryDark: "#7d5308", interiorSponge: "#2e150e", interiorCream: "#5e3023", interiorFilling: "#1c0a05" }
  ];

  let activeItemIdx = 0;
  let slotAnimStart = performance.now();
  let currentSpread = 0;

  const setTxt = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  const setImg = (id, src, alt) => {
    const el = document.getElementById(id);
    if (!el) return;
    delete el.dataset.fallbackApplied;
    el.alt = alt;
    el.src = src;
  };

  const syncActiveItemUI = (idx) => {
    activeItemIdx = (idx + bakeryCatalog.length) % bakeryCatalog.length;
    slotAnimStart = performance.now();

    const prevIdx = (activeItemIdx - 1 + bakeryCatalog.length) % bakeryCatalog.length;
    const nextIdx = (activeItemIdx + 1) % bakeryCatalog.length;

    const curr = bakeryCatalog[activeItemIdx];
    const prev = bakeryCatalog[prevIdx];
    const next = bakeryCatalog[nextIdx];

    setTxt("home1StudioIndex", `Item ${activeItemIdx + 1} of ${bakeryCatalog.length}`);
    setTxt("home1StudioTag", curr.tag);
    setTxt("home1StudioName", curr.name);
    setTxt("home1StudioDesc", curr.desc);
    setTxt("home1StudioLayers", curr.layers);
    setTxt("home1StudioFlavors", curr.flavors);
    setTxt("home1StudioPrep", `${curr.prepTime} • ${curr.weight}`);
    setTxt("home1StudioPrice", formatINR(curr.price));
    const h1Btn = document.getElementById("home1StudioAddBtn");
    if (h1Btn) { h1Btn.dataset.item = curr.name; h1Btn.dataset.price = String(curr.price); }

    setImg("slotPrevImg", prev.img, prev.name);
    setTxt("slotPrevName", prev.name);
    setTxt("slotPrevCat", prev.category);
    setTxt("slotPrevPrice", formatINR(prev.price));

    setTxt("slotMidTag", curr.tag);
    setTxt("slotMidCounter", `Active Spotlight • ${String(activeItemIdx + 1).padStart(2, "0")} / ${String(bakeryCatalog.length).padStart(2, "0")}`);
    setImg("slotMidImg", curr.img, curr.name);
    setTxt("slotMidName", curr.name);
    setTxt("slotMidDesc", curr.desc);
    setTxt("slotMidLayers", curr.layers);
    setTxt("slotMidFlavors", curr.flavors);
    setTxt("slotMidPrep", `${curr.prepTime} • ${curr.weight}`);
    setTxt("slotMidDiet", `${curr.diet} • Best with ${curr.pairing}`);
    setTxt("slotMidPrice", formatINR(curr.price));
    const midBtn = document.getElementById("slotMidAddBtn");
    if (midBtn) { midBtn.dataset.item = curr.name; midBtn.dataset.price = String(curr.price); }

    setImg("slotNextImg", next.img, next.name);
    setTxt("slotNextName", next.name);
    setTxt("slotNextCat", next.category);
    setTxt("slotNextPrice", formatINR(next.price));

    document.querySelectorAll("#menuLinewiseStrip .gc-strip-item").forEach((el, i) => {
      el.classList.toggle("active", i === activeItemIdx);
    });
  };

  const linewiseStrip = document.getElementById("menuLinewiseStrip");
  if (linewiseStrip) {
    linewiseStrip.innerHTML = bakeryCatalog
      .map((it, i) => `<div class="gc-strip-item ${i === 0 ? "active" : ""}" data-strip-idx="${i}">
          <img src="${it.img}" alt="${it.name}" loading="lazy" />
          <span>${String(i + 1).padStart(2, "0")}. ${it.name}</span>
          <small>${formatINR(it.price)}</small>
        </div>`).join("");
    attachImageFallbacks();
    linewiseStrip.addEventListener("click", (e) => {
      const card = e.target.closest(".gc-strip-item");
      if (card) syncActiveItemUI(Number(card.dataset.stripIdx || 0));
    });
  }

  document.getElementById("slotPrevCard")?.addEventListener("click", () => syncActiveItemUI(activeItemIdx - 1));
  document.getElementById("slotNextCard")?.addEventListener("click", () => syncActiveItemUI(activeItemIdx + 1));
  document.querySelectorAll("[data-shift-item]").forEach((btn) => {
    btn.addEventListener("click", () => syncActiveItemUI(activeItemIdx + Number(btn.dataset.shiftItem || 1)));
  });
  document.querySelectorAll("[data-select-cake]").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest(".gc-add-cart-btn")) return;
      syncActiveItemUI(Number(card.dataset.selectCake || 0));
      document.getElementById("menu-3slot-section")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  const bookSpreadPills = document.getElementById("bookSpreadPills");
  const renderBookSpread = (spreadIdx) => {
    const totalSpreads = Math.ceil(bakeryCatalog.length / 2);
    currentSpread = (spreadIdx + totalSpreads) % totalSpreads;
    const leftIdx = currentSpread * 2;
    const rightIdx = (leftIdx + 1) % bakeryCatalog.length;
    const left = bakeryCatalog[leftIdx];
    const right = bakeryCatalog[rightIdx];

    setTxt("bookLeftPageNum", `Page ${String(leftIdx + 1).padStart(2, "0")} of ${bakeryCatalog.length}`);
    setTxt("bookLeftCat", left.category);
    setImg("bookLeftImg", left.img, left.name);
    setTxt("bookLeftTitle", left.name);
    setTxt("bookLeftLayers", left.layers);
    setTxt("bookLeftFlavors", left.flavors);
    setTxt("bookLeftHistory", left.history);
    setTxt("bookLeftPrice", formatINR(left.price));
    const lBtn = document.getElementById("bookLeftAddBtn");
    if (lBtn) { lBtn.dataset.item = left.name; lBtn.dataset.price = String(left.price); }

    setTxt("bookRightPageNum", `Page ${String(rightIdx + 1).padStart(2, "0")} of ${bakeryCatalog.length}`);
    setTxt("bookRightCat", right.category);
    setImg("bookRightImg", right.img, right.name);
    setTxt("bookRightTitle", right.name);
    setTxt("bookRightLayers", right.layers);
    setTxt("bookRightFlavors", right.flavors);
    setTxt("bookRightHistory", right.history);
    setTxt("bookRightPrice", formatINR(right.price));
    const rBtn = document.getElementById("bookRightAddBtn");
    if (rBtn) { rBtn.dataset.item = right.name; rBtn.dataset.price = String(right.price); }

    if (bookSpreadPills) {
      bookSpreadPills.querySelectorAll(".gc-book-pill").forEach((pill, idx) => {
        pill.classList.toggle("active", idx === currentSpread);
      });
    }
  };

  if (bookSpreadPills) {
    const totalSpreads = Math.ceil(bakeryCatalog.length / 2);
    bookSpreadPills.innerHTML = Array.from({ length: totalSpreads }, (_, s) =>
      `<button type="button" class="gc-book-pill ${s === 0 ? "active" : ""}" data-spread="${s}">${s * 2 + 1}-${s * 2 + 2}</button>`
    ).join("");
    bookSpreadPills.addEventListener("click", (e) => {
      const pill = e.target.closest(".gc-book-pill");
      if (pill) renderBookSpread(Number(pill.dataset.spread || 0));
    });
  }

  document.getElementById("prevBookSpreadBtn")?.addEventListener("click", () => renderBookSpread(currentSpread - 1));
  document.getElementById("nextBookSpreadBtn")?.addEventListener("click", () => renderBookSpread(currentSpread + 1));

  syncActiveItemUI(0);
  renderBookSpread(0);

  /* =========================================================
     DETAILED MULTI-LAYER & MULTI-SHAPE 2D BAKERY ANIMATOR
     ========================================================= */
  const rand = (seed) => {
    const x = Math.sin(seed * 78.233 + 13.71) * 43758.5453;
    return x - Math.floor(x);
  };
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const smoothStep = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const easeOutCubic = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
  const easeOutBack = (x) => {
    const t = clamp(x, 0, 1);
    const c1 = 1.65;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  };

  const centerCurls = Array.from({ length: 85 }, (_, i) => {
    const angle = rand(i + 101) * Math.PI * 2;
    const radiusNorm = Math.pow(rand(i + 203), 0.62) * 0.64;
    const heapLift = (1 - radiusNorm / 0.66) * 26;
    return {
      nx: Math.cos(angle) * radiusNorm,
      ny: Math.sin(angle) * radiusNorm - heapLift * 0.025,
      lift: heapLift,
      len: 8 + rand(i + 307) * 13,
      wid: 3.2 + rand(i + 409) * 3.8,
      rot: rand(i + 503) * Math.PI * 2,
      curlArc: 0.4 + rand(i + 607) * 0.8,
      tone: rand(i + 709),
      delay: rand(i + 811) * 0.52
    };
  }).sort((a, b) => a.ny - b.ny);

  const baseShavings = Array.from({ length: 115 }, (_, i) => {
    const angle = (i / 115) * Math.PI + (rand(i + 911) - 0.5) * 0.08;
    const spread = 0.99 + rand(i + 1013) * 0.13;
    return {
      angle,
      spread,
      len: 5.5 + rand(i + 1117) * 8,
      wid: 2.2 + rand(i + 1219) * 2.5,
      rot: rand(i + 1321) * Math.PI * 2,
      tone: rand(i + 1423),
      delay: rand(i + 1525) * 0.65
    };
  });

  const ganacheDrips = [
    { ang: 0.12, len: 52, w: 11 },
    { ang: 0.36, len: 82, w: 13.5 },
    { ang: 0.60, len: 44, w: 10.5 },
    { ang: 0.86, len: 94, w: 14.5 },
    { ang: 1.14, len: 58, w: 12 },
    { ang: 1.40, len: 102, w: 15 },
    { ang: 1.68, len: 68, w: 13 },
    { ang: 1.96, len: 90, w: 14.5 },
    { ang: 2.24, len: 48, w: 11 },
    { ang: 2.50, len: 78, w: 13.5 },
    { ang: 2.76, len: 54, w: 11.5 },
    { ang: 3.00, len: 40, w: 10 }
  ];

  const rosetteAngles = [
    -Math.PI * 0.78,
    -Math.PI * 0.50,
    -Math.PI * 0.22,
     Math.PI * 0.04,
     Math.PI * 0.28,
     Math.PI * 0.50,
     Math.PI * 0.72,
     Math.PI * 0.96
  ];

  function drawPipedRosette(ctx, x, y, radius, scale, mainCol, shadeCol) {
    if (!ctx || typeof ctx.save !== "function" || radius <= 0.5 || scale <= 0.01) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    ctx.beginPath();
    ctx.ellipse(0, radius * 0.48, radius * 1.06, radius * 0.52, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(18, 7, 4, 0.36)";
    ctx.fill();

    const ridges = 12;
    for (let i = 0; i < ridges; i++) {
      const a = (i / ridges) * Math.PI * 2;
      const nextA = ((i + 1) / ridges) * Math.PI * 2;
      const midA = (a + nextA) * 0.5;

      const p1x = Math.cos(a) * radius * 0.96;
      const p1y = Math.sin(a) * radius * 0.68;
      const p2x = Math.cos(nextA) * radius * 0.96;
      const p2y = Math.sin(nextA) * radius * 0.68;
      const tipX = Math.cos(midA) * radius * 0.14;
      const tipY = -radius * 0.58 + Math.sin(midA) * radius * 0.08;

      const lightFactor = 0.5 + 0.5 * Math.cos(midA + 0.7);
      const ridgeGrad = ctx.createLinearGradient(p1x, p1y, tipX, tipY);
      ridgeGrad.addColorStop(0, shadeCol);
      ridgeGrad.addColorStop(lightFactor > 0.52 ? 0.55 : 0.7, mainCol);
      ridgeGrad.addColorStop(1, "#ffffff");

      ctx.beginPath();
      ctx.moveTo(p1x, p1y);
      ctx.quadraticCurveTo(Math.cos(midA) * radius * 1.04, Math.sin(midA) * radius * 0.72 - radius * 0.16, tipX, tipY);
      ctx.lineTo(p2x, p2y);
      ctx.closePath();
      ctx.fillStyle = ridgeGrad;
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(p1x * 0.94, p1y * 0.94);
      ctx.quadraticCurveTo(Math.cos(a) * radius * 0.65, Math.sin(a) * radius * 0.45 - radius * 0.25, tipX, tipY);
      ctx.strokeStyle = "rgba(110, 90, 75, 0.26)";
      ctx.lineWidth = Math.max(0.8, radius * 0.045);
      ctx.stroke();
    }

    const peakGrad = ctx.createRadialGradient(-radius * 0.12, -radius * 0.48, 1, 0, -radius * 0.36, radius * 0.55);
    peakGrad.addColorStop(0, "#ffffff");
    peakGrad.addColorStop(0.7, mainCol);
    peakGrad.addColorStop(1, "rgba(255,255,255,0)");
    ctx.beginPath();
    ctx.arc(0, -radius * 0.36, radius * 0.52, 0, Math.PI * 2);
    ctx.fillStyle = peakGrad;
    ctx.fill();

    ctx.restore();
  }

  function drawChocolateCurl(ctx, x, y, len, wid, rot, curlArc, tone, shavingTone) {
    if (!ctx || typeof ctx.save !== "function") return;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);

    let baseCol = "#472215";
    let hiCol = "#78422d";
    if (shavingTone === "berry-crumb") {
      baseCol = tone > 0.5 ? "#b51936" : "#800b21";
      hiCol = "#eb4664";
    } else if (shavingTone === "caramel-flake") {
      baseCol = tone > 0.5 ? "#c97a2b" : "#965314";
      hiCol = "#f2aa5c";
    } else if (shavingTone === "pistachio-crumb") {
      baseCol = tone > 0.5 ? "#7da349" : "#567829";
      hiCol = "#a8cf72";
    } else {
      baseCol = tone > 0.62 ? "#613322" : (tone > 0.28 ? "#472215" : "#2e140b");
      hiCol = tone > 0.5 ? "#824933" : "#5c3020";
    }

    ctx.beginPath();
    ctx.moveTo(-len * 0.5, -wid * 0.3);
    ctx.quadraticCurveTo(0, -wid * (0.6 + curlArc * 0.5), len * 0.5, -wid * 0.2);
    ctx.lineTo(len * 0.42, wid * 0.45);
    ctx.quadraticCurveTo(0, wid * (0.2 - curlArc * 0.3), -len * 0.42, wid * 0.4);
    ctx.closePath();

    ctx.fillStyle = baseCol;
    ctx.fill();
    ctx.strokeStyle = hiCol;
    ctx.lineWidth = 0.85;
    ctx.stroke();

    ctx.restore();
  }

  function drawGlossyCherry(ctx, x, y, r, stemDir, cherryMain, cherryDark) {
    if (!ctx || typeof ctx.save !== "function" || r <= 1) return;
    ctx.save();
    ctx.translate(x, y);

    ctx.beginPath();
    ctx.ellipse(0, r * 0.78, r * 0.88, r * 0.36, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(90, 12, 20, 0.32)";
    ctx.fill();

    const sx0 = r * 0.05 * stemDir;
    const sy0 = -r * 0.72;
    const sx1 = r * 0.35 * stemDir;
    const sy1 = -r * 1.95;
    const sx2 = r * 1.35 * stemDir;
    const sy2 = -r * 2.55;

    ctx.beginPath();
    ctx.moveTo(sx0, sy0);
    ctx.bezierCurveTo(sx1, sy1, sx2 * 0.85, sy2, sx2, sy2 + r * 0.18);
    ctx.strokeStyle = "#5c3416";
    ctx.lineWidth = Math.max(1.8, r * 0.13);
    ctx.lineCap = "round";
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(sx2, sy2 + r * 0.18, r * 0.11, 0, Math.PI * 2);
    ctx.fillStyle = "#7a4922";
    ctx.fill();

    const bodyGrad = ctx.createRadialGradient(-r * 0.32, -r * 0.34, r * 0.08, 0, 0, r * 1.05);
    bodyGrad.addColorStop(0, "#ff7582");
    bodyGrad.addColorStop(0.28, cherryMain);
    bodyGrad.addColorStop(0.8, cherryDark);
    bodyGrad.addColorStop(1, "#2b0206");

    ctx.beginPath();
    ctx.ellipse(0, 0, r * 1.02, r * 0.94, 0, 0, Math.PI * 2);
    ctx.fillStyle = bodyGrad;
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(0, -r * 0.66, r * 0.28, r * 0.11, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(40, 2, 8, 0.45)";
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(-r * 0.34, -r * 0.30, r * 0.30, r * 0.14, -0.58, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
    ctx.fill();

    ctx.restore();
  }

  function drawExtractedSlice(ctx, wx, wy, wedgeW, wedgeH, pullRatio, item) {
    if (!ctx || typeof ctx.save !== "function" || pullRatio <= 0.005) return;
    ctx.save();

    ctx.beginPath();
    ctx.ellipse(wx + wedgeW * 0.48, wy + wedgeH + 10, wedgeW * 0.62, 14, 0.16, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(0, 0, 0, 0.42)";
    ctx.fill();

    const backX = wx + wedgeW;
    const backY = wy + 18;
    const layers = [
      { h: 0.24, col: item.interiorSponge },
      { h: 0.12, col: item.interiorCream },
      { h: 0.24, col: item.interiorSponge },
      { h: 0.12, col: item.interiorCream },
      { h: 0.24, col: item.interiorSponge },
      { h: 0.04, col: item.dripColor }
    ];

    let curRatio = 0;
    layers.forEach((lay, idx) => {
      const y0Front = wy + curRatio * wedgeH;
      const y1Front = wy + (curRatio + lay.h) * wedgeH;
      const y0Back = backY + curRatio * wedgeH;
      const y1Back = backY + (curRatio + lay.h) * wedgeH;

      ctx.beginPath();
      ctx.moveTo(wx, y0Front);
      ctx.lineTo(backX, y0Back);
      ctx.lineTo(backX, y1Back);
      ctx.lineTo(wx, y1Front);
      ctx.closePath();
      ctx.fillStyle = lay.col;
      ctx.fill();

      if (idx === 1 || idx === 3) {
        [0.28, 0.56, 0.80].forEach((pos) => {
          const cx = wx + (backX - wx) * pos;
          const cy = (y0Front + y1Front) * 0.5 + (y0Back - y0Front) * pos;
          ctx.beginPath();
          ctx.ellipse(cx, cy, 7.2, 4.0, 0.15, 0, Math.PI * 2);
          ctx.fillStyle = item.interiorFilling;
          ctx.fill();
        });
      }
      curRatio += lay.h;
    });

    const outerTipX = wx + wedgeW * 0.72;
    const outerTipY = wy - 16;

    ctx.beginPath();
    ctx.moveTo(backX, backY);
    ctx.lineTo(outerTipX, outerTipY);
    ctx.lineTo(outerTipX, outerTipY + wedgeH);
    ctx.lineTo(backX, backY + wedgeH);
    ctx.closePath();
    ctx.fillStyle = item.exteriorCream;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(wx, wy);
    ctx.lineTo(backX, backY);
    ctx.lineTo(outerTipX, outerTipY);
    ctx.closePath();
    ctx.fillStyle = item.dripColor;
    ctx.fill();

    const sliceRosX = wx + wedgeW * 0.58;
    const sliceRosY = wy + 1;
    drawPipedRosette(ctx, sliceRosX, sliceRosY, 16, 1, item.rosetteColor, item.rosetteShade);
    drawGlossyCherry(ctx, sliceRosX, sliceRosY - 11, 10, 1, item.cherryColor, item.cherryDark);

    ctx.restore();
  }

  const renderFiveStepCakeMotion = (canvas, item, animEpoch, now, stepBadgeEl) => {
    if (!canvas || !item) return;
    const ctx = canvas.getContext("2d");
    const elapsed = ((now - animEpoch) / 1000) % 14.5;
    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);

    const cycleAlpha = smoothStep(0.0, 0.45, elapsed) * (1 - smoothStep(13.85, 14.5, elapsed));
    ctx.save();
    ctx.globalAlpha = cycleAlpha;

    const scale = Math.min(w / 520, h / 500);
    const cx = w * 0.5;
    const boardY = h * 0.71;

    const cakeRx = 148 * scale;
    const cakeRy = 42 * scale;
    const cakeH = 114 * scale;
    const boardRx = cakeRx * 1.24;
    const boardRy = cakeRy * 1.24;
    const boardH = 9 * scale;

    const floorShadow = ctx.createRadialGradient(cx, boardY + boardH + 8 * scale, 18 * scale, cx, boardY + boardH + 8 * scale, boardRx * 1.18);
    floorShadow.addColorStop(0, "rgba(0, 0, 0, 0.48)");
    floorShadow.addColorStop(0.65, "rgba(0, 0, 0, 0.2)");
    floorShadow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = floorShadow;
    ctx.beginPath();
    ctx.ellipse(cx, boardY + boardH + 8 * scale, boardRx * 1.18, boardRy * 0.68, 0, 0, Math.PI * 2);
    ctx.fill();

    const isPearl = item.boardTone === "pearl";
    const rimGrad = ctx.createLinearGradient(cx - boardRx, 0, cx + boardRx, 0);
    if (isPearl) {
      rimGrad.addColorStop(0, "#b8b0a8");
      rimGrad.addColorStop(0.3, "#ffffff");
      rimGrad.addColorStop(0.7, "#e6dfd8");
      rimGrad.addColorStop(1, "#a69e96");
    } else {
      rimGrad.addColorStop(0, "#785014");
      rimGrad.addColorStop(0.24, "#e6b85c");
      rimGrad.addColorStop(0.5, "#fff0b8");
      rimGrad.addColorStop(0.78, "#c9902c");
      rimGrad.addColorStop(1, "#66410d");
    }

    ctx.beginPath();
    ctx.moveTo(cx - boardRx, boardY);
    ctx.lineTo(cx - boardRx, boardY + boardH);
    ctx.ellipse(cx, boardY + boardH, boardRx, boardRy, 0, Math.PI, 0, true);
    ctx.lineTo(cx + boardRx, boardY);
    ctx.ellipse(cx, boardY, boardRx, boardRy, 0, 0, Math.PI, false);
    ctx.closePath();
    ctx.fillStyle = rimGrad;
    ctx.fill();

    const topBoardGrad = ctx.createRadialGradient(cx - boardRx * 0.25, boardY - boardRy * 0.25, 10 * scale, cx, boardY, boardRx);
    if (isPearl) {
      topBoardGrad.addColorStop(0, "#ffffff");
      topBoardGrad.addColorStop(0.65, "#f5f1ec");
      topBoardGrad.addColorStop(1, "#ded7cf");
    } else {
      topBoardGrad.addColorStop(0, "#fae09e");
      topBoardGrad.addColorStop(0.58, "#d49d3b");
      topBoardGrad.addColorStop(0.92, "#b37a1e");
      topBoardGrad.addColorStop(1, "#ffe8ad");
    }

    ctx.beginPath();
    ctx.ellipse(cx, boardY, boardRx, boardRy, 0, 0, Math.PI * 2);
    ctx.fillStyle = topBoardGrad;
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(cx, boardY, boardRx * 0.992, boardRy * 0.992, 0, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255, 250, 230, 0.72)";
    ctx.lineWidth = 1.4 * scale;
    ctx.stroke();

    const shape = item.shapeType || "cake";
    if (shape !== "cake") {
      const pBase = easeOutBack(smoothStep(0.3, 2.2, elapsed));
      const pGlaze = easeOutCubic(smoothStep(2.5, 5.5, elapsed));
      const pGarnish = easeOutBack(smoothStep(6.0, 9.5, elapsed));
      const dropY = (1 - pBase) * -110 * scale;

      if (shape === "croissant") {
        const segs = [{ ox: -92, w: 46, h: 42 }, { ox: -48, w: 58, h: 58 }, { ox: 0, w: 68, h: 72 }, { ox: 48, w: 58, h: 58 }, { ox: 92, w: 46, h: 42 }];
        segs.forEach((s, idx) => {
          const xPos = cx + s.ox * scale;
          const yPos = boardY - 24 * scale - Math.abs(2 - idx) * -6 * scale + dropY;
          const cGrad = ctx.createRadialGradient(xPos - 10 * scale, yPos - 14 * scale, 4, xPos, yPos, s.w * scale);
          cGrad.addColorStop(0, "#fae0b0");
          cGrad.addColorStop(0.55, item.exteriorCream);
          cGrad.addColorStop(1, item.exteriorShade);
          ctx.beginPath();
          ctx.ellipse(xPos, yPos, s.w * scale * 0.56, s.h * scale * 0.44, (idx - 2) * 0.14, 0, Math.PI * 2);
          ctx.fillStyle = cGrad;
          ctx.fill();
          ctx.strokeStyle = "rgba(110, 62, 16, 0.35)";
          ctx.lineWidth = 1.4 * scale;
          ctx.stroke();
        });
        if (pGlaze > 0.01) {
          ctx.beginPath();
          ctx.ellipse(cx, boardY - 34 * scale, 96 * scale * pGlaze, 24 * scale * pGlaze, 0, 0, Math.PI * 2);
          ctx.fillStyle = item.dripHighlight;
          ctx.globalAlpha = cycleAlpha * 0.48 * pGlaze;
          ctx.fill();
          ctx.globalAlpha = cycleAlpha;
        }
      } else if (shape === "tart") {
        const tRx = 128 * scale * pBase;
        const tRy = 38 * scale * pBase;
        const tH = 44 * scale * pBase;
        const topY = boardY - tH + dropY;
        ctx.beginPath();
        ctx.moveTo(cx - tRx, topY);
        ctx.lineTo(cx - tRx * 0.9, topY + tH);
        ctx.ellipse(cx, topY + tH, tRx * 0.9, tRy * 0.9, 0, Math.PI, 0, true);
        ctx.lineTo(cx + tRx, topY);
        ctx.ellipse(cx, topY, tRx, tRy, 0, 0, Math.PI, false);
        ctx.closePath();
        ctx.fillStyle = item.interiorSponge;
        ctx.fill();

        if (pGlaze > 0.01) {
          ctx.beginPath();
          ctx.ellipse(cx, topY, tRx * 0.92 * pGlaze, tRy * 0.92 * pGlaze, 0, 0, Math.PI * 2);
          ctx.fillStyle = item.exteriorCream;
          ctx.fill();
        }
        if (pGarnish > 0.01) {
          for (let b = 0; b < 7; b++) {
            const ang = (b / 6) * Math.PI;
            const rad = b === 6 ? 0 : 0.56;
            const bx = cx + Math.cos(ang) * tRx * rad;
            const by = topY + Math.sin(ang) * tRy * rad - 8 * scale + (1 - pGarnish) * -70 * scale;
            drawGlossyCherry(ctx, bx, by, 13 * scale, b % 2 === 0 ? 1 : -1, item.cherryColor, item.cherryDark);
          }
        }
      } else if (shape === "bread") {
        const bRx = 136 * scale * pBase;
        const bRy = 76 * scale * pBase;
        const domeY = boardY - 10 * scale + dropY;
        const crustGrad = ctx.createRadialGradient(cx - 25 * scale, domeY - 40 * scale, 10, cx, domeY, bRx);
        crustGrad.addColorStop(0, "#e6b473");
        crustGrad.addColorStop(0.55, item.exteriorCream);
        crustGrad.addColorStop(1, item.exteriorShade);
        ctx.beginPath();
        ctx.ellipse(cx, domeY, bRx, bRy, 0, Math.PI, 0, false);
        ctx.ellipse(cx, domeY, bRx, bRy * 0.34, 0, 0, Math.PI, false);
        ctx.closePath();
        ctx.fillStyle = crustGrad;
        ctx.fill();

        if (pGlaze > 0.01) {
          [-42, 0, 42].forEach((sx) => {
            ctx.beginPath();
            ctx.ellipse(cx + sx * scale, domeY - 36 * scale, 24 * scale * pGlaze, 7 * scale, -0.35, 0, Math.PI * 2);
            ctx.fillStyle = "#f7e3c1";
            ctx.fill();
          });
        }
      } else {
        const baseRx = 104 * scale * pBase;
        const baseH = 74 * scale * pBase;
        const topY = boardY - baseH + dropY;
        ctx.beginPath();
        ctx.moveTo(cx - baseRx, topY);
        ctx.lineTo(cx - baseRx * 0.78, topY + baseH);
        ctx.ellipse(cx, topY + baseH, baseRx * 0.78, 24 * scale, 0, Math.PI, 0, true);
        ctx.lineTo(cx + baseRx, topY);
        ctx.ellipse(cx, topY, baseRx, 30 * scale, 0, 0, Math.PI, false);
        ctx.closePath();
        ctx.fillStyle = item.interiorSponge;
        ctx.fill();

        if (pGlaze > 0.01) drawPipedRosette(ctx, cx, topY - 8 * scale, 56 * scale, pGlaze, item.rosetteColor, item.rosetteShade);
        if (pGarnish > 0.01) drawGlossyCherry(ctx, cx, topY - 44 * scale + (1 - pGarnish) * -80 * scale, 14 * scale, 1, item.cherryColor, item.cherryDark);
      }

      ctx.restore();
      if (stepBadgeEl) stepBadgeEl.textContent = elapsed < 2.5 ? "Step 1: Artisan Base" : elapsed < 6.0 ? "Step 2: Glaze & Cream" : "Step 3: Fresh Garnish";
      return;
    }

    const pCake = smoothStep(0.45, 2.25, elapsed);
    const easeCake = easeOutBack(pCake);
    const cakeTopY = boardY - cakeH;

    if (pCake > 0.005) {
      const dropOffset = (1 - easeCake) * -145 * scale;
      const curTopY = cakeTopY + dropOffset;

      ctx.save();
      ctx.globalAlpha = cycleAlpha * clamp(pCake * 2.4, 0, 1);

      ctx.beginPath();
      ctx.ellipse(cx, boardY + 1 * scale, cakeRx * 1.03, cakeRy * 1.03, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(54, 34, 12, 0.32)";
      ctx.fill();

      const creamSideGrad = ctx.createLinearGradient(cx - cakeRx, 0, cx + cakeRx, 0);
      creamSideGrad.addColorStop(0, item.exteriorShade);
      creamSideGrad.addColorStop(0.28, "#ffffff");
      creamSideGrad.addColorStop(0.62, item.exteriorCream);
      creamSideGrad.addColorStop(0.9, item.exteriorShade);
      creamSideGrad.addColorStop(1, item.exteriorShade);

      ctx.beginPath();
      ctx.moveTo(cx - cakeRx, curTopY);
      ctx.lineTo(cx - cakeRx, curTopY + cakeH);
      ctx.ellipse(cx, curTopY + cakeH, cakeRx, cakeRy, 0, Math.PI, 0, true);
      ctx.lineTo(cx + cakeRx, curTopY);
      ctx.ellipse(cx, curTopY, cakeRx, cakeRy, 0, 0, Math.PI, false);
      ctx.closePath();
      ctx.fillStyle = creamSideGrad;
      ctx.fill();

      ctx.save();
      ctx.clip();
      const ribCount = 14;
      for (let r = 1; r < ribCount; r++) {
        const ryPos = curTopY + (r / ribCount) * cakeH;
        ctx.beginPath();
        ctx.ellipse(cx, ryPos, cakeRx * 1.01, cakeRy * 0.98, 0, 0.03 * Math.PI, 0.97 * Math.PI, false);
        ctx.strokeStyle = "rgba(130, 112, 96, 0.26)";
        ctx.lineWidth = 2.1 * scale;
        ctx.stroke();

        ctx.beginPath();
        ctx.ellipse(cx, ryPos + 1.8 * scale, cakeRx * 1.01, cakeRy * 0.98, 0, 0.03 * Math.PI, 0.97 * Math.PI, false);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.62)";
        ctx.lineWidth = 1.3 * scale;
        ctx.stroke();
      }
      ctx.restore();

      const creamTopGrad = ctx.createRadialGradient(cx - cakeRx * 0.2, curTopY - cakeRy * 0.2, 8 * scale, cx, curTopY, cakeRx);
      creamTopGrad.addColorStop(0, "#ffffff");
      creamTopGrad.addColorStop(0.7, item.exteriorCream);
      creamTopGrad.addColorStop(1, item.exteriorShade);

      ctx.beginPath();
      ctx.ellipse(cx, curTopY, cakeRx, cakeRy, 0, 0, Math.PI * 2);
      ctx.fillStyle = creamTopGrad;
      ctx.fill();
      ctx.restore();
    }

    const pGanache = smoothStep(2.4, 5.1, elapsed);
    if (pGanache > 0.005) {
      const capSpread = easeOutCubic(smoothStep(0.0, 0.55, pGanache));
      const dripGrowth = easeOutCubic(smoothStep(0.32, 1.0, pGanache));
      const gRx = cakeRx * (0.18 + 0.832 * capSpread);
      const gRy = cakeRy * (0.18 + 0.832 * capSpread);
      const gCapH = 7 * scale * capSpread;

      ctx.save();
      ctx.globalAlpha = cycleAlpha * clamp(pGanache * 2.5, 0, 1);

      const chocoRimGrad = ctx.createLinearGradient(cx - gRx, 0, cx + gRx, 0);
      chocoRimGrad.addColorStop(0, item.dripColor);
      chocoRimGrad.addColorStop(0.3, item.dripHighlight);
      chocoRimGrad.addColorStop(0.7, item.dripColor);
      chocoRimGrad.addColorStop(1, item.dripColor);

      ctx.beginPath();
      ctx.moveTo(cx - gRx, cakeTopY);
      ctx.lineTo(cx - gRx, cakeTopY + gCapH);
      ctx.ellipse(cx, cakeTopY + gCapH, gRx, gRy, 0, Math.PI, 0, true);
      ctx.lineTo(cx + gRx, cakeTopY);
      ctx.ellipse(cx, cakeTopY, gRx, gRy, 0, 0, Math.PI, false);
      ctx.closePath();
      ctx.fillStyle = chocoRimGrad;
      ctx.fill();

      const chocoTopGrad = ctx.createRadialGradient(cx - gRx * 0.25, cakeTopY - gRy * 0.2, 6 * scale, cx, cakeTopY, gRx);
      chocoTopGrad.addColorStop(0, item.dripHighlight);
      chocoTopGrad.addColorStop(0.6, item.dripColor);
      chocoTopGrad.addColorStop(1, item.dripColor);

      ctx.beginPath();
      ctx.ellipse(cx, cakeTopY, gRx, gRy, 0, 0, Math.PI * 2);
      ctx.fillStyle = chocoTopGrad;
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(cx - gRx * 0.08, cakeTopY - gRy * 0.06, gRx * 0.84, gRy * 0.80, -0.05, Math.PI * 1.06, Math.PI * 1.84);
      ctx.strokeStyle = "rgba(255, 240, 230, 0.42)";
      ctx.lineWidth = 2.6 * scale;
      ctx.lineCap = "round";
      ctx.stroke();

      if (dripGrowth > 0.005) {
        ganacheDrips.forEach((d) => {
          const dx = cx + Math.cos(d.ang) * (cakeRx * 1.008);
          const startY = cakeTopY + Math.sin(d.ang) * (cakeRy * 0.96) + gCapH * 0.55;
          const curLen = d.len * scale * dripGrowth;
          const dw = d.w * scale;

          const dripGrad = ctx.createLinearGradient(dx - dw * 0.5, 0, dx + dw * 0.5, 0);
          dripGrad.addColorStop(0, item.dripColor);
          dripGrad.addColorStop(0.38, item.dripHighlight);
          dripGrad.addColorStop(0.78, item.dripColor);
          dripGrad.addColorStop(1, item.dripColor);

          ctx.beginPath();
          ctx.moveTo(dx - dw * 0.62, startY - 2 * scale);
          ctx.bezierCurveTo(dx - dw * 0.44, startY + curLen * 0.35, dx - dw * 0.54, startY + curLen * 0.88, dx, startY + curLen);
          ctx.bezierCurveTo(dx + dw * 0.54, startY + curLen * 0.88, dx + dw * 0.44, startY + curLen * 0.35, dx + dw * 0.62, startY - 2 * scale);
          ctx.closePath();
          ctx.fillStyle = dripGrad;
          ctx.fill();

          if (curLen > 8 * scale) {
            ctx.beginPath();
            ctx.moveTo(dx - dw * 0.16, startY + 4 * scale);
            ctx.lineTo(dx - dw * 0.14, startY + curLen * 0.78);
            ctx.strokeStyle = "rgba(255, 238, 224, 0.42)";
            ctx.lineWidth = Math.max(1.1, dw * 0.14);
            ctx.lineCap = "round";
            ctx.stroke();
          }
        });
      }

      if (pGanache < 0.62) {
        const pourAlpha = Math.sin((pGanache / 0.62) * Math.PI);
        const streamTop = 8 * scale;
        const streamBot = cakeTopY + 2 * scale;
        const streamW = (15 - pGanache * 10) * scale;
        ctx.save();
        ctx.globalAlpha = cycleAlpha * pourAlpha * 0.95;
        const streamGrad = ctx.createLinearGradient(cx - streamW, 0, cx + streamW, 0);
        streamGrad.addColorStop(0, item.dripColor);
        streamGrad.addColorStop(0.45, item.dripHighlight);
        streamGrad.addColorStop(1, item.dripColor);
        ctx.beginPath();
        ctx.moveTo(cx - streamW * 0.45, streamTop);
        ctx.quadraticCurveTo(cx + 3 * scale, (streamTop + streamBot) * 0.5, cx - streamW * 1.15, streamBot);
        ctx.lineTo(cx + streamW * 1.15, streamBot);
        ctx.quadraticCurveTo(cx + 3 * scale, (streamTop + streamBot) * 0.5, cx + streamW * 0.45, streamTop);
        ctx.closePath();
        ctx.fillStyle = streamGrad;
        ctx.fill();
        ctx.restore();
      }

      ctx.restore();
    }

    const pRosettes = smoothStep(5.2, 7.0, elapsed);
    const pCurls = smoothStep(5.7, 7.8, elapsed);

    if (pRosettes > 0.005) {
      rosetteAngles.forEach((ang, idx) => {
        if (Math.sin(ang) >= 0) return;
        const localP = smoothStep(idx * 0.07, idx * 0.07 + 0.45, pRosettes);
        if (localP <= 0.005) return;
        const rScale = easeOutBack(localP);
        const rxPos = cx + Math.cos(ang) * (cakeRx * 0.72);
        const ryPos = cakeTopY + Math.sin(ang) * (cakeRy * 0.72) - 4 * scale;
        drawPipedRosette(ctx, rxPos, ryPos, 23 * scale, rScale, item.rosetteColor, item.rosetteShade);
      });
    }

    if (pCurls > 0.005) {
      ctx.save();
      centerCurls.forEach((c) => {
        const itemP = smoothStep(c.delay, c.delay + 0.48, pCurls);
        if (itemP <= 0.005) return;
        const eased = easeOutCubic(itemP);
        const fallY = (1 - eased) * -95 * scale;
        const px = cx + c.nx * cakeRx;
        const py = cakeTopY + c.ny * cakeRy - c.lift * scale + fallY;
        ctx.globalAlpha = cycleAlpha * clamp(itemP * 2.5, 0, 1);
        drawChocolateCurl(ctx, px, py, c.len * scale, c.wid * scale, c.rot, c.curlArc, c.tone, item.shavingTone);
      });
      ctx.restore();
    }

    if (pRosettes > 0.005) {
      rosetteAngles.forEach((ang, idx) => {
        if (Math.sin(ang) < 0) return;
        const localP = smoothStep(idx * 0.07, idx * 0.07 + 0.45, pRosettes);
        if (localP <= 0.005) return;
        const rScale = easeOutBack(localP);
        const rxPos = cx + Math.cos(ang) * (cakeRx * 0.72);
        const ryPos = cakeTopY + Math.sin(ang) * (cakeRy * 0.72) - 4 * scale;
        drawPipedRosette(ctx, rxPos, ryPos, 23 * scale, rScale, item.rosetteColor, item.rosetteShade);
      });
    }

    const pCherries = smoothStep(7.9, 9.8, elapsed);
    const pBaseShave = smoothStep(8.1, 10.4, elapsed);

    if (pBaseShave > 0.005) {
      ctx.save();
      baseShavings.forEach((s) => {
        const sp = smoothStep(s.delay, s.delay + 0.35, pBaseShave);
        if (sp <= 0.005) return;
        const fallY = (1 - easeOutCubic(sp)) * -28 * scale;
        const sx = cx + Math.cos(s.angle) * (cakeRx * s.spread);
        const sy = boardY + Math.sin(s.angle) * (cakeRy * s.spread) + 1 * scale + fallY;
        ctx.globalAlpha = cycleAlpha * clamp(sp * 2.5, 0, 1);
        drawChocolateCurl(ctx, sx, sy, s.len * scale, s.wid * scale, s.rot, 0.5, s.tone, item.shavingTone);
      });
      ctx.restore();
    }

    if (pCherries > 0.005) {
      const cherryIndices = [0, 1, 2, 4, 5, 6];
      cherryIndices.forEach((rIdx, order) => {
        const ang = rosetteAngles[rIdx];
        const cp = smoothStep(order * 0.1, order * 0.1 + 0.45, pCherries);
        if (cp <= 0.005) return;
        const easedC = easeOutBack(cp);
        const dropY = (1 - easedC) * -120 * scale;
        const rxPos = cx + Math.cos(ang) * (cakeRx * 0.72);
        const ryPos = cakeTopY + Math.sin(ang) * (cakeRy * 0.72) - 17 * scale + dropY;
        const stemDir = Math.cos(ang) >= 0 ? 1 : -1;

        ctx.save();
        ctx.globalAlpha = cycleAlpha * clamp(cp * 3, 0, 1);
        drawGlossyCherry(ctx, rxPos, ryPos, 13 * scale, stemDir, item.cherryColor, item.cherryDark);
        ctx.restore();
      });
    }

    const pSlice = smoothStep(10.6, 12.2, elapsed);
    if (pSlice > 0.005) {
      const easeS = easeOutCubic(pSlice);
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx + 8 * scale, cakeTopY + 2 * scale);
      ctx.lineTo(cx + cakeRx * 0.85, cakeTopY + 18 * scale);
      ctx.lineTo(cx + cakeRx * 0.85, cakeTopY + cakeH + 14 * scale);
      ctx.lineTo(cx + 8 * scale, cakeTopY + cakeH - 2 * scale);
      ctx.closePath();
      ctx.fillStyle = item.interiorSponge;
      ctx.fill();

      [0.28, 0.64].forEach((ratio) => {
        ctx.beginPath();
        ctx.moveTo(cx + 8 * scale, cakeTopY + cakeH * ratio);
        ctx.lineTo(cx + cakeRx * 0.85, cakeTopY + cakeH * (ratio + 0.12));
        ctx.lineTo(cx + cakeRx * 0.85, cakeTopY + cakeH * (ratio + 0.22));
        ctx.lineTo(cx + 8 * scale, cakeTopY + cakeH * (ratio + 0.10));
        ctx.closePath();
        ctx.fillStyle = item.interiorCream;
        ctx.fill();
      });
      ctx.restore();

      drawExtractedSlice(ctx, cx + 12 * scale + easeS * 66 * scale, cakeTopY + 4 * scale + easeS * 28 * scale, 104 * scale, cakeH * 0.96, easeS, item);
    }

    ctx.restore();

    if (stepBadgeEl) {
      let label = "Step 1: Board & Ribbed Cream";
      if (elapsed >= 2.4 && elapsed < 5.2) label = "Step 2: Glossy Glaze Drip";
      else if (elapsed >= 5.2 && elapsed < 7.9) label = "Step 3: 8 Rosettes & Curls";
      else if (elapsed >= 7.9 && elapsed < 10.6) label = "Step 4: Cherries & Shavings";
      else if (elapsed >= 10.6) label = "Step 5: 3-Layer Interior Slice";
      if (stepBadgeEl.textContent !== label) stepBadgeEl.textContent = label;
    }
  };

  if (heroShowcaseStage) {
    heroShowcaseStage.addEventListener("mousemove", (e) => {
      const rect = heroShowcaseStage.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      heroShowcaseStage.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });
    heroShowcaseStage.addEventListener("mouseleave", () => {
      heroShowcaseStage.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg)";
    });
  }

  const heroMotionCanvas = document.getElementById("heroMotionCanvas");
  const home1StudioCanvas = document.getElementById("home1StudioCanvas");
  const menuMiddleCanvas = document.getElementById("menuMiddleMotionCanvas");
  const slotMidStepBadge = document.getElementById("slotMidStepBadge");
  const heroStartTime = performance.now();

  const animateAllCanvases = (now) => {
    renderFiveStepCakeMotion(heroMotionCanvas, bakeryCatalog[0], heroStartTime, now, null);
    renderFiveStepCakeMotion(home1StudioCanvas, bakeryCatalog[activeItemIdx], slotAnimStart, now, null);
    renderFiveStepCakeMotion(menuMiddleCanvas, bakeryCatalog[activeItemIdx], slotAnimStart, now, slotMidStepBadge);
    requestAnimationFrame(animateAllCanvases);
  };
  requestAnimationFrame(animateAllCanvases);
});