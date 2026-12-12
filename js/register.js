let menuToggle = document.getElementById("menuToggle");
let navLinks = document.getElementById("navLinks");
 
menuToggle.onclick = function () {
 menuToggle.classList.toggle("open");
 navLinks.classList.toggle("open");
};
 
 

let header = document.getElementById("header");
 
window.onscroll = function () {
 if (window.scrollY > 10) {
 header.classList.add("scrolled");
 } else {
 header.classList.remove("scrolled");
 }
};
 
 

let toggleButtons = document.getElementsByClassName("toggle-password");
 
for (let i = 0; i < toggleButtons.length; i++) {
 toggleButtons[i].onclick = function () {
 // data-target says which input this button belongs to
 let input = document.getElementById(toggleButtons[i].getAttribute("data-target"));
 
 if (input.type === "password") {
 input.type = "text";
 toggleButtons[i].innerHTML = "Hide";
 toggleButtons[i].setAttribute("aria-label", "Hide password");
 } else {
 input.type = "password";
 toggleButtons[i].innerHTML = "Show";
 toggleButtons[i].setAttribute("aria-label", "Show password");
 }
 };
}
 
 
let namePattern = /^[A-Za-zÀ-ž\s'-]{2,}$/;
 
// Email: text @ text . at least 2 letters
let emailPattern = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
 
// Password rules, one regex for each rule
let minLength = /^.{8,}$/; // 8 or more characters
let hasCapital = /[A-Z]/; // at least one capital letter
let hasNumber = /[0-9]/; // at least one number
 
 

function showError(element, message) {
 let field = element.closest(".field");
 field.classList.add("invalid");
 field.querySelector(".error").innerHTML = message;
}
 
function clearError(element) {
 let field = element.closest(".field");
 field.classList.remove("invalid");
 field.querySelector(".error").innerHTML = "";
}
 

let registerForm = document.getElementById("registerForm");
let registerSuccess = document.getElementById("registerSuccess");
 
registerForm.onsubmit = function (event) {
 event.preventDefault(); 
 
 let fullName = document.getElementById("fullName");
 let email = document.getElementById("regEmail");
 let password = document.getElementById("regPassword");
 let confirmPassword = document.getElementById("confirmPassword");
 let level = document.getElementById("level");
 let terms = document.getElementById("terms");
 let radios = document.getElementsByName("classChoice");
 
 let isValid = true;
 
 // Name
 if (!namePattern.test(fullName.value.trim())) {
 showError(fullName, "Please enter your name using letters only.");
 isValid = false;
 } else {
 clearError(fullName);
 }
 
 // Email
 if (!emailPattern.test(email.value.trim())) {
 showError(email, "Please enter a valid email address.");
 isValid = false;
 } else {
 clearError(email);
 }
 
 // Password: check each rule and say which one is missing
 if (!minLength.test(password.value)) {
 showError(password, "Password must be at least 8 characters.");
 isValid = false;
 } else if (!hasCapital.test(password.value)) {
 showError(password, "Add at least one capital letter.");
 isValid = false;
 } else if (!hasNumber.test(password.value)) {
 showError(password, "Add at least one number.");
 isValid = false;
 } else {
 clearError(password);
 }
 
 // Confirm password: must be the same as the password
 if (confirmPassword.value === "" || confirmPassword.value !== password.value) {
 showError(confirmPassword, "The passwords do not match.");
 isValid = false;
 } else {
 clearError(confirmPassword);
 }
 
 // Level (select)
 if (level.value === "") {
 showError(level, "Please choose your level.");
 isValid = false;
 } else {
 clearError(level);
 }
 
 // Class (radio): check if one of them is selected
 let chosenClass = "";
 for (let i = 0; i < radios.length; i++) {
 if (radios[i].checked) {
 chosenClass = radios[i].value;
 }
 }
 
 if (chosenClass === "") {
 showError(radios[0], "Please choose a class.");
 isValid = false;
 } else {
 clearError(radios[0]);
 }
 
 // Terms (checkbox) must be ticked
 if (!terms.checked) {
 showError(terms, "You need to agree to the terms.");
 isValid = false;
 } else {
 clearError(terms);
 }
 
 // Everything OK: show a welcome message
 if (isValid) {
 let firstName = fullName.value.trim().split(" ")[0];
 registerSuccess.innerHTML = "Welcome to Cloud 9, " + firstName + "! Your account has been created.";
 registerSuccess.hidden = false;
 registerForm.reset();
 }
};
 
 
// ===== 7. Year in the footer =====
let year = document.getElementById("year");
if (year) {
 year.innerHTML = new Date().getFullYear();
}