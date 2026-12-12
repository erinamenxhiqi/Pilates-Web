// ===== 1. Mobile menu =====
let menuToggle = document.getElementById("menuToggle");
let navLinks = document.getElementById("navLinks");

menuToggle.onclick = function () {
  menuToggle.classList.toggle("open");
  navLinks.classList.toggle("open");
};


// ===== 2. Shadow under the menu when scrolling =====
let header = document.getElementById("header");

window.onscroll = function () {
  if (window.scrollY > 10) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
};


// ===== 3. Show / Hide password =====
let passwordInput = document.getElementById("loginPassword");
let toggleButton = document.getElementById("togglePassword");

toggleButton.onclick = function () {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    toggleButton.innerHTML = "Hide";
    toggleButton.setAttribute("aria-label", "Hide password");
  } else {
    passwordInput.type = "password";
    toggleButton.innerHTML = "Show";
    toggleButton.setAttribute("aria-label", "Show password");
  }
};


// ===== Regex patterns used to check the form =====

// Email: some text, then @, then some text, a dot and at least 2 letters
let emailPattern = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

// Password: at least 8 characters, with at least one capital letter and one number
let minLength = /^.{8,}$/;     // 8 or more of any character
let hasCapital = /[A-Z]/;      // at least one letter from A to Z
let hasNumber = /[0-9]/;       // at least one digit


// ===== 4. Check the form =====
let loginForm = document.getElementById("loginForm");
let loginSuccess = document.getElementById("loginSuccess");

function showError(input, message) {
  let field = input.closest(".field");
  field.classList.add("invalid");
  field.querySelector(".error").innerHTML = message;
}

function clearError(input) {
  let field = input.closest(".field");
  field.classList.remove("invalid");
  field.querySelector(".error").innerHTML = "";
}

loginForm.onsubmit = function (event) {
  event.preventDefault(); // stop the page from reloading

  let email = document.getElementById("loginEmail");
  let isValid = true;

  // Email: checked with emailPattern
  if (!emailPattern.test(email.value.trim())) {
    showError(email, "Please enter a valid email address.");
    isValid = false;
  } else {
    clearError(email);
  }

  // Password: checked with the three password patterns
  let password = passwordInput.value;

  if (!minLength.test(password)) {
    showError(passwordInput, "Password must be at least 8 characters.");
    isValid = false;
  } else if (!hasCapital.test(password)) {
    showError(passwordInput, "Password must contain at least one capital letter.");
    isValid = false;
  } else if (!hasNumber.test(password)) {
    showError(passwordInput, "Password must contain at least one number.");
    isValid = false;
  } else {
    clearError(passwordInput);
  }

  // Everything OK: show a welcome message
  if (isValid) {
    loginSuccess.innerHTML = "Welcome back! You are now logged in.";
    loginSuccess.hidden = false;
    loginForm.reset();
    passwordInput.type = "password";
    toggleButton.innerHTML = "Show";
  }
};


// ===== 5. Year in the footer =====
let year = document.getElementById("year");
if (year) {
  year.innerHTML = new Date().getFullYear();
}
