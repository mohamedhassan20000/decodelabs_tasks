const body = document.body;
const themeToggle = document.getElementById("theme-toggle");
const themeToggleText = document.querySelector(".theme-toggle-text");
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("primary-navigation");
const navLinks = document.querySelectorAll(".nav-links a, .nav-cta");
const filterButtons = document.querySelectorAll(".filter-button");
const menuCards = document.querySelectorAll(".menu-card");
const backToTopButton = document.getElementById("back-to-top");

const savedTheme = localStorage.getItem("brew-haven-theme");

const updateThemeToggle = (isDarkMode) => {
  themeToggleText.textContent = isDarkMode ? "Light" : "Dark";
  themeToggle.setAttribute("aria-label", isDarkMode ? "Switch to light mode" : "Switch to dark mode");
};

if (savedTheme === "dark") {
  body.classList.add("dark-mode");
  updateThemeToggle(true);
} else {
  updateThemeToggle(false);
}

themeToggle.addEventListener("click", () => {
  const isDarkMode = body.classList.toggle("dark-mode");

  localStorage.setItem("brew-haven-theme", isDarkMode ? "dark" : "light");
  updateThemeToggle(isDarkMode);
});

menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("is-open");

  menuToggle.classList.toggle("is-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("is-open");
    menuToggle.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  });
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.filter;

    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });

    menuCards.forEach((card) => {
      const shouldShow = selectedCategory === "all" || card.dataset.category === selectedCategory;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});

window.addEventListener("scroll", () => {
  const shouldShowButton = window.scrollY > 420;
  backToTopButton.classList.toggle("is-visible", shouldShowButton);
});

backToTopButton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
