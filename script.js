// Feature 1: Dark / Light Mode Toggle
const themeToggle = document.getElementById("theme-toggle");
const rootEl = document.documentElement;

function applyTheme(theme) {
  const isDark = theme === "dark";
  rootEl.setAttribute("data-theme", theme);
  themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
  themeToggle.setAttribute("aria-pressed", String(isDark));
}

const savedTheme = (() => {
  try {
    return localStorage.getItem("portfolio-theme");
  } catch {
    return null;
  }
})();
if (savedTheme === "dark" || savedTheme === "light") {
  applyTheme(savedTheme);
}

themeToggle.addEventListener("click", () => {
  const nextTheme = rootEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  try {
    localStorage.setItem("portfolio-theme", nextTheme);
  } catch {
    // Ignore storage errors on restricted origins
  }
});

// Feature 2: Contact Form Email Validation
const contactForm = document.getElementById("contact-form");
const emailInput = document.getElementById("email");
const formFeedback = document.getElementById("form-feedback");

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const emailValue = emailInput.value.trim();

  if (emailValue === "") {
    emailInput.classList.add("input-error");
    formFeedback.textContent = "Please enter your email address before submitting.";
    formFeedback.className = "form-feedback error";
    emailInput.focus();
    return;
  }

  if (!isValidEmail(emailValue)) {
    emailInput.classList.add("input-error");
    formFeedback.textContent = "Please enter a valid email address (e.g. name@example.com).";
    formFeedback.className = "form-feedback error";
    emailInput.focus();
    return;
  }

  emailInput.classList.remove("input-error");
  formFeedback.textContent = "Thank you! Your message has been validated and is ready to send.";
  formFeedback.className = "form-feedback success";
  contactForm.reset();
});

emailInput.addEventListener("input", () => {
  if (emailInput.classList.contains("input-error") && isValidEmail(emailInput.value)) {
    emailInput.classList.remove("input-error");
    formFeedback.textContent = "";
    formFeedback.className = "form-feedback";
  }
});

// Feature 3: Back-to-Top Button on Scroll
const backToTopBtn = document.getElementById("back-to-top");

function toggleBackToTop() {
  backToTopBtn.classList.toggle("visible", window.scrollY > 250);
}

window.addEventListener("scroll", toggleBackToTop, { passive: true });
toggleBackToTop();

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
