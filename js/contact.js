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


// ===== 3. Year in the footer =====
document.getElementById("year").innerHTML = new Date().getFullYear();


// ===== Regex patterns used to check the form =====

// Name: only letters (also ë, ç and other accents), spaces, - and ', at least 2 characters
let namePattern = /^[A-Za-zÀ-ž\s'-]{2,}$/;

// Email: some text, then @, then some text, a dot and at least 2 letters (like .com or .net)
let emailPattern = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

// Kosovo mobile number: starts with +383 or 0, then 4, then 7 more digits
// Examples that pass: +38344123456, 044123456
let phonePattern = /^(\+383|0)4[0-9]{7}$/;


// ===== 4. Contact form =====
let form = document.getElementById("contactForm");
let successBox = document.getElementById("successBox");

// Show a red error under a field
function showError(input, message) {
  input.parentElement.classList.add("invalid");
  input.parentElement.querySelector(".error").innerHTML = message;
}

// Remove the error from a field
function clearError(input) {
  input.parentElement.classList.remove("invalid");
  input.parentElement.querySelector(".error").innerHTML = "";
}

form.onsubmit = function (event) {
  event.preventDefault(); // stop the page from reloading

  let name = document.getElementById("name");
  let email = document.getElementById("email");
  let phone = document.getElementById("phone");
  let classType = document.getElementById("classType");
  let message = document.getElementById("message");

  let isValid = true;

  // Name: checked with namePattern
  if (!namePattern.test(name.value.trim())) {
    showError(name, "Please enter your name using letters only.");
    isValid = false;
  } else {
    clearError(name);
  }

  // Email: checked with emailPattern
  if (!emailPattern.test(email.value.trim())) {
    showError(email, "Please enter a valid email address.");
    isValid = false;
  } else {
    clearError(email);
  }

  // Phone: optional. First remove all spaces with a regex (/\s/g = every space),
  // then check the number with phonePattern
  let phoneNumber = phone.value.replace(/\s/g, "");

  if (phoneNumber !== "" && !phonePattern.test(phoneNumber)) {
    showError(phone, "Please enter a Kosovo mobile number, e.g. 044 123 456.");
    isValid = false;
  } else {
    clearError(phone);
  }

  // Class: must choose one
  if (classType.value === "") {
    showError(classType, "Please choose an option.");
    isValid = false;
  } else {
    clearError(classType);
  }

  // Message: at least 10 characters
  if (message.value.trim().length < 10) {
    showError(message, "Your message should be at least 10 characters.");
    isValid = false;
  } else {
    clearError(message);
  }

  // If everything is correct, show the thank-you box
  if (isValid) {
    let firstName = name.value.trim().split(" ")[0];
    document.getElementById("successName").innerHTML = firstName;

    form.hidden = true;
    successBox.hidden = false;
    form.reset();
  }
};

// "Send another message" button
document.getElementById("sendAnother").onclick = function () {
  successBox.hidden = true;
  form.hidden = false;
};
