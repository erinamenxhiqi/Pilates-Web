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


// ===== 3. Day tabs =====
let tabs = document.getElementsByClassName("day-tab");
let panels = document.getElementsByClassName("day-panel");

// Show the classes of one day
function showDay(day) {
  for (let i = 0; i < tabs.length; i++) {
    if (tabs[i].getAttribute("data-day") === day) {
      tabs[i].classList.add("active");
    } else {
      tabs[i].classList.remove("active");
    }
  }

  for (let i = 0; i < panels.length; i++) {
    if (panels[i].getAttribute("data-day") === day) {
      panels[i].classList.add("active");
    } else {
      panels[i].classList.remove("active");
    }
  }
}

// When a tab is clicked, show that day
for (let i = 0; i < tabs.length; i++) {
  tabs[i].onclick = function () {
    showDay(tabs[i].getAttribute("data-day"));
  };
}

// When the page opens, show today's classes
let days = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
let today = days[new Date().getDay()];

for (let i = 0; i < tabs.length; i++) {
  if (tabs[i].getAttribute("data-day") === today) {
    tabs[i].classList.add("today");
  }
}

showDay(today);


// ===== 4. Year in the footer =====
let year = document.getElementById("year");
if (year) {
  year.innerHTML = new Date().getFullYear();
}
