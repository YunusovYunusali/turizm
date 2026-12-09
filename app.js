const nav = document.querySelector(".nav");
const logo = nav?.querySelector(".logo");

if (logo) {
  const clock = document.createElement("span");
  clock.className = "nav-datetime";
  clock.setAttribute("aria-label", "Vaqt");
  nav.insertBefore(clock, logo);

  const formatter = new Intl.DateTimeFormat("uz-UZ", {
    timeZone: "Asia/Tashkent",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });

  function updateClock() {
    clock.textContent = formatter.format(new Date());
  }

  updateClock();
  setInterval(updateClock, 1000);
}

const socialToggle = document.querySelector(".social-menu-toggle");
const socialMenu = document.querySelector(".social-dropdown");
const socialClose = document.querySelector(".social-close");

if (socialToggle && socialMenu) {
  function openMenu() {
    socialMenu.hidden = false;
    socialToggle.setAttribute("aria-expanded", "true");
  }

  function closeMenu() {
    socialMenu.hidden = true;
    socialToggle.setAttribute("aria-expanded", "false");
  }

  socialToggle.addEventListener("click", function () {
    if (socialMenu.hidden) {
      openMenu();
    } else {
      closeMenu();
    }
  });
  socialClose?.addEventListener("click", closeMenu);

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMenu();
  });
}

const addHotelButton = document.querySelector("#addHotelButton");
const hotelDialog = document.querySelector("#hotelDialog");
const hotelForm = document.querySelector("#hotelForm");
const hotelCardRow = document.querySelector(".hotel-card-row");

if (addHotelButton && hotelDialog && hotelForm && hotelCardRow) {
  const closeHotelDialogButton = document.querySelector("#closeHotelDialog");
  const cancelHotelDialogButton = document.querySelector("#cancelHotelDialog");
  const storageKey = "turizm-added-hotels";
  const staticStorageKey = "turizm-featured-hotel";
  const staticDeletedKey = "turizm-featured-hotel-deleted";
  const defaultImage = "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=85";
  let editMode = null;

  function createActionButtons(hotel, index, column) {
    const actions = document.createElement("div");
    actions.className = "hotel-card-actions";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "btn hotel-edit-btn";
    editButton.textContent = "Tahrirlash";
    editButton.addEventListener("click", function () {
      openHotelDialog(hotel, "dynamic", index, column);
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "btn hotel-delete-btn";
    deleteButton.textContent = "O'chirish";
    deleteButton.addEventListener("click", function () {
      if (!window.confirm("Bu mehmonxonani o'chirishni xohlaysizmi?")) return;
      const hotels = getSavedHotels();
      hotels.splice(index, 1);
      localStorage.setItem(storageKey, JSON.stringify(hotels));
      renderDynamicHotels();
    });

    actions.append(editButton, deleteButton);
    return actions;
  }

  function openHotelDialog(hotel, mode, index, column) {
    editMode = hotel ? { mode: mode, index: index, column: column } : null;
    const title = document.querySelector("#hotelDialogTitle");
    const submitButton = hotelForm.querySelector("[type='submit']");
    title.textContent = hotel ? "Mehmonxonani tahrirlash" : "Yangi mehmonxonani qo'shish";
    submitButton.textContent = hotel ? "O'zgarishni saqlash" : "Kartani qo'shish";

    hotelForm.elements.name.value = hotel?.name || "";
    hotelForm.elements.description.value = hotel?.description || "";
    hotelForm.elements.features.value = hotel?.features?.join("\n") || "";
    hotelForm.elements.price.value = hotel?.price || "";
    hotelForm.elements.image.value = hotel?.image || "";

    if (typeof hotelDialog.showModal === "function") {
      hotelDialog.showModal();
    } else {
      hotelDialog.setAttribute("open", "");
    }
  }

  function closeHotelDialog() {
    if (typeof hotelDialog.close === "function") {
      hotelDialog.close();
    } else {
      hotelDialog.removeAttribute("open");
    }
  }

  function createHotelCard(hotel, index) {
    const column = document.createElement("div");
    column.className = "col-md-6 col-lg-3";
    column.classList.add("dynamic-hotel-card");

    const card = document.createElement("div");
    card.className = "card hotel-card h-100";

    const image = document.createElement("img");
    image.className = "card-img-top";
    image.src = hotel.image || defaultImage;
    image.alt = hotel.name;

    const body = document.createElement("div");
    body.className = "card-body d-flex flex-column";

    const title = document.createElement("h3");
    title.className = "card-title h5";
    title.textContent = hotel.name;

    const description = document.createElement("p");
    description.className = "card-text";
    description.textContent = hotel.description;

    body.append(title, description);

    if (hotel.features.length) {
      const featureList = document.createElement("ul");
      featureList.className = "small mb-3";
      hotel.features.forEach(function (feature) {
        const item = document.createElement("li");
        item.textContent = feature;
        featureList.append(item);
      });
      body.append(featureList);
    }

    const price = document.createElement("p");
    price.className = "hotel-price mb-3";
    price.textContent = hotel.price;

    const bookingLink = document.createElement("a");
    bookingLink.className = "btn mt-auto align-self-start";
    bookingLink.href = "contact.html";
    bookingLink.textContent = "Bron bo'yicha yozish";

    body.append(price, bookingLink);
    body.append(createActionButtons(hotel, index, column));
    card.append(image, body);
    column.append(card);
    hotelCardRow.append(column);
    return column;
  }

  function getSavedHotels() {
    try {
      const hotels = JSON.parse(localStorage.getItem(storageKey) || "[]");
      return Array.isArray(hotels) ? hotels : [];
    } catch (error) {
      return [];
    }

    function renderDynamicHotels() {
      document.querySelectorAll(".dynamic-hotel-card").forEach(function (column) {
        column.remove();
      });
      getSavedHotels().forEach(function (hotel, index) {
        createHotelCard(hotel, index);
      });
    }
  }

  getSavedHotels().forEach(function (hotel, index) {
    createHotelCard(hotel, index);
  });

  const featuredCard = document.querySelector("#featuredHotelCard");

  function getStaticHotel() {
    try {
      return JSON.parse(localStorage.getItem(staticStorageKey)) || {
        name: "Asia Fergana Hotel",
        description: "Farg'ona markazida qulay xonalar, restoran va aeroportga yaqin joylashuv.",
        features: [],
        price: "Boshlang'ich narx: 450 000 so'mdan",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=85",
      };
    } catch (error) {
      return null;
    }
  }

  if (featuredCard) {
    const staticHotel = getStaticHotel();
    if (localStorage.getItem(staticDeletedKey) === "true") {
      featuredCard.remove();
    } else if (staticHotel) {
      featuredCard.querySelector("img").src = staticHotel.image || defaultImage;
      featuredCard.querySelector("img").alt = staticHotel.name;
      featuredCard.querySelector(".card-title").textContent = staticHotel.name;
      featuredCard.querySelector(".card-text").textContent = staticHotel.description;
      featuredCard.querySelector(".hotel-price").textContent = staticHotel.price;

      const editStaticButton = featuredCard.querySelector("[data-edit-static]");
      const deleteStaticButton = featuredCard.querySelector("[data-delete-static]");

      editStaticButton?.addEventListener("click", function () {
        openHotelDialog(getStaticHotel(), "static", null, featuredCard);
      });
      deleteStaticButton?.addEventListener("click", function () {
        if (!window.confirm("Bu mehmonxonani o'chirishni xohlaysizmi?")) return;
        localStorage.setItem(staticDeletedKey, "true");
        featuredCard.remove();
      });
    }
  }

  document.querySelectorAll(".static-hotel-card").forEach(function (card) {
    const hotelId = card.dataset.staticHotelId;
    const storageKey = "turizm-featured-hotel-" + hotelId;
    const deletedKey = "turizm-featured-hotel-" + hotelId + "-deleted";
    let hotel;

    try {
      hotel = JSON.parse(localStorage.getItem(storageKey)) || {
        name: card.querySelector(".card-title").textContent,
        description: card.querySelector(".card-text").textContent,
        features: [],
        price: card.querySelector(".hotel-price").textContent,
        image: card.querySelector("img").src,
      };
    } catch (error) {
      hotel = null;
    }

    if (localStorage.getItem(deletedKey) === "true") {
      card.remove();
      return;
    }

    if (hotel) {
      card.querySelector("img").src = hotel.image || card.querySelector("img").src;
      card.querySelector("img").alt = hotel.name;
      card.querySelector(".card-title").textContent = hotel.name;
      card.querySelector(".card-text").textContent = hotel.description;
      card.querySelector(".hotel-price").textContent = hotel.price;
    }

    card.querySelector("[data-edit-static]")?.addEventListener("click", function () {
      openHotelDialog(hotel, "static", null, card);
    });
    card.querySelector("[data-delete-static]")?.addEventListener("click", function () {
      if (!window.confirm("Bu mehmonxonani o'chirishni xohlaysizmi?")) return;
      localStorage.setItem(deletedKey, "true");
      card.remove();
    });
  });

  addHotelButton.addEventListener("click", function () {
    openHotelDialog(null);
  });
  closeHotelDialogButton?.addEventListener("click", closeHotelDialog);
  cancelHotelDialogButton?.addEventListener("click", closeHotelDialog);

  hotelDialog.addEventListener("click", function (event) {
    if (event.target === hotelDialog) closeHotelDialog();
  });

  hotelForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const formData = new FormData(hotelForm);
    const hotel = {
      name: formData.get("name").trim(),
      description: formData.get("description").trim(),
      features: formData.get("features").split("\n").map(function (feature) {
        return feature.trim();
      }).filter(Boolean),
      price: formData.get("price").trim(),
      image: formData.get("image").trim(),
    };

    if (editMode?.mode === "dynamic") {
      const savedHotels = getSavedHotels();
      savedHotels[editMode.index] = hotel;
      localStorage.setItem(storageKey, JSON.stringify(savedHotels));
      renderDynamicHotels();
    } else if (editMode?.mode === "static") {
      const card = editMode.column;
      if (card === featuredCard) {
        localStorage.setItem(staticStorageKey, JSON.stringify(hotel));
        localStorage.removeItem(staticDeletedKey);
      } else if (card.classList.contains("static-hotel-card")) {
        const hotelId = card.dataset.staticHotelId;
        localStorage.setItem("turizm-featured-hotel-" + hotelId, JSON.stringify(hotel));
        localStorage.removeItem("turizm-featured-hotel-" + hotelId + "-deleted");
      }
      card.querySelector("img").src = hotel.image || defaultImage;
      card.querySelector("img").alt = hotel.name;
      card.querySelector(".card-title").textContent = hotel.name;
      card.querySelector(".card-text").textContent = hotel.description;
      card.querySelector(".hotel-price").textContent = hotel.price;
    } else {
      createHotelCard(hotel, getSavedHotels().length);
      const savedHotels = getSavedHotels();
      savedHotels.push(hotel);
      localStorage.setItem(storageKey, JSON.stringify(savedHotels));
    }

    hotelForm.reset();
    editMode = null;
    closeHotelDialog();
  });
}
