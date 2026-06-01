const body = document.body;
const themeToggle = document.getElementById("theme-toggle");
const themeToggleText = document.querySelector(".theme-toggle-text");
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("primary-navigation");
const navLinks = document.querySelectorAll(".nav-links a, .nav-cta");
const filterButtons = document.querySelectorAll(".filter-button");
const menuCards = document.querySelectorAll(".menu-card");
const backToTopButton = document.getElementById("back-to-top");
const reservationForm = document.getElementById("reservation-form");
const formSuccess = document.getElementById("form-success");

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

if (reservationForm) {
  const fullNameInput = document.getElementById("full-name");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const guestsInput = document.getElementById("guests");
  const reservationDateInput = document.getElementById("reservation-date");
  const messageInput = document.getElementById("message");

  const today = new Date();
  const todayValue = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("-");
  reservationDateInput.setAttribute("min", todayValue);

  const fields = [
    {
      input: fullNameInput,
      validate: (value) => value.trim().length >= 2,
      message: "Please enter your full name."
    },
    {
      input: emailInput,
      validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()),
      message: "Please enter a valid email address."
    },
    {
      input: phoneInput,
      validate: (value) => value.trim() === "" || /^\+?[\d\s()-]{7,18}$/.test(value.trim()),
      message: "Please enter a valid phone number."
    },
    {
      input: guestsInput,
      validate: (value) => {
        const guests = Number(value);
        return Number.isInteger(guests) && guests >= 1 && guests <= 12;
      },
      message: "Please enter 1 to 12 guests."
    },
    {
      input: reservationDateInput,
      validate: (value) => value !== "" && value >= todayValue,
      message: "Please choose today or a future date."
    },
    {
      input: messageInput,
      validate: (value) => value.trim().length >= 10,
      message: "Please enter a message with at least 10 characters."
    }
  ];

  const setFieldError = (field, message) => {
    const fieldWrapper = field.input.closest(".form-field");
    const errorMessage = document.getElementById(`${field.input.id}-error`);

    fieldWrapper.classList.add("is-invalid");
    field.input.setAttribute("aria-invalid", "true");
    errorMessage.textContent = message;
  };

  const clearFieldError = (field) => {
    const fieldWrapper = field.input.closest(".form-field");
    const errorMessage = document.getElementById(`${field.input.id}-error`);

    fieldWrapper.classList.remove("is-invalid");
    field.input.removeAttribute("aria-invalid");
    errorMessage.textContent = "";
  };

  const validateField = (field) => {
    const isValid = field.validate(field.input.value);

    if (isValid) {
      clearFieldError(field);
    } else {
      setFieldError(field, field.message);
    }

    return isValid;
  };

  fields.forEach((field) => {
    field.input.addEventListener("input", () => {
      if (formSuccess.textContent) {
        formSuccess.textContent = "";
      }

      validateField(field);
    });

    field.input.addEventListener("change", () => {
      validateField(field);
    });
  });

  reservationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    formSuccess.textContent = "";

    const invalidFields = fields.filter((field) => !validateField(field));

    if (invalidFields.length > 0) {
      invalidFields[0].input.focus();
      return;
    }

    formSuccess.textContent = "Thank you! Your reservation request has been received.";
    reservationForm.reset();
    fields.forEach(clearFieldError);
  });
}
