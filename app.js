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
