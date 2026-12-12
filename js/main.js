document.documentElement.classList.add("js");


// 1. Mobile menu 
let menuToggle = document.getElementById("menuToggle");
let navLinks = document.getElementById("navLinks");

menuToggle.onclick = function () {
  menuToggle.classList.toggle("open");
  navLinks.classList.toggle("open");
};


//2. Show blocks when you scroll to them 
let revealItems = document.getElementsByClassName("reveal");

function showOnScroll() {
  for (let i = 0; i < revealItems.length; i++) {
    let top = revealItems[i].getBoundingClientRect().top;

    // If the block is inside the screen, show it
    if (top < window.innerHeight - 50) {
      revealItems[i].classList.add("visible");
    }
  }
}


// 3. Shadow under the menu when scrolling
let header = document.getElementById("header");

function headerShadow() {
  if (window.scrollY > 10) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
}


//4. Numbers that count up 
let numbers = document.getElementsByClassName("stat-number");
let counted = false;

function countNumber(element) {
  let target = parseInt(element.getAttribute("data-target"));
  let current = 0;
  let step = Math.ceil(target / 50);

  let timer = setInterval(function () {
    current = current + step;

    if (current >= target) {
      current = target;
      clearInterval(timer);
      if (target > 20) {
        element.innerHTML = target + "+";
        return;
      }
    }
    element.innerHTML = current;
  }, 30);
}

function startCounting() {
  if (counted || numbers.length === 0) {
    return;
  }

  let top = numbers[0].getBoundingClientRect().top;

  if (top < window.innerHeight - 50) {
    counted = true;
    for (let i = 0; i < numbers.length; i++) {
      countNumber(numbers[i]);
    }
  }
}


//5. Year in the footer 
document.getElementById("year").innerHTML = new Date().getFullYear();


// ===== Run everything when the page scrolls =====
window.onscroll = function () {
  showOnScroll();
  headerShadow();
  startCounting();
};

// Run once when the page opens, for blocks already on screen
showOnScroll();
startCounting();