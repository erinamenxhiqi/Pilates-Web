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

  // Name: at least 2 letters
  if (name.value.trim().length < 2) {
    showError(name, "Please enter your name.");
    isValid = false;
  } else {
    clearError(name);
  }

  // Email: must have @ and a dot after it
  let emailText = email.value.trim();
  if (emailText.indexOf("@") < 1 || emailText.lastIndexOf(".") < emailText.indexOf("@") + 2) {
    showError(email, "Please enter a valid email address.");
    isValid = false;
  } else {
    clearError(email);
  }

  // Phone: optional, but if filled in it must be at least 6 characters
  if (phone.value.trim() !== "" && phone.value.trim().length < 6) {
    showError(phone, "Please enter a valid phone number.");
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
