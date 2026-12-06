
document.addEventListener("DOMContentLoaded", () => {
  // 1. MOBILE AND DESKTOP NAVIGATION
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-menu a");

  function closeMenu() {
    menuToggle?.classList.remove("active");
    navMenu?.classList.remove("active");

    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Open navigation menu");
  }

  menuToggle?.addEventListener("click", () => {
    const isOpen = !navMenu.classList.contains("active");

    navMenu.classList.toggle("active", isOpen);
    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  });

  // Close menu after selecting a navigation link
  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Close menu when clicking outside it
  document.addEventListener("click", (event) => {
    if (
      !menuToggle?.contains(event.target) &&
      !navMenu?.contains(event.target)
    ) {
      closeMenu();
    }
  });

  // Close menu with Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
      menuToggle?.focus();
    }
  });


  // 2. LIVE LOCAL TIME (NIGERIA)
  const localTime = document.getElementById("local-time");

  function updateClock() {
    if (!localTime) return;

    const now = new Date();

    localTime.textContent = new Intl.DateTimeFormat("en-NG", {
      timeZone: "Africa/Lagos",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    }).format(now);
  }

  updateClock();
  setInterval(updateClock, 1000);


  // 3. AUTOMATIC COPYRIGHT YEAR
  const currentYear = document.getElementById("current-year");

  if (currentYear) {
    currentYear.textContent = new Intl.DateTimeFormat("en", {
      timeZone: "Africa/Lagos",
      year: "numeric"
    }).format(new Date());
  }
});
