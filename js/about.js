//Tell the CSS that JavaScript is working
document.documentElement.classList.add("js");


//  1. Mobile menu 
let menuToggle = document.getElementById("menuToggle");
let navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.onclick = function () {
    menuToggle.classList.toggle("open");
    navLinks.classList.toggle("open");
  };
}


// 2. Show blocks when you scroll to them
let revealItems = document.getElementsByClassName("reveal");

function showOnScroll() {
  for (let i = 0; i < revealItems.length; i++) {
    let top = revealItems[i].getBoundingClientRect().top;

    if (top < window.innerHeight - 50) {
      revealItems[i].classList.add("visible");
    }
  }
}


//  3. Shadow under the menu when scrolling 
let header = document.getElementById("header");

function headerShadow() {
  if (!header) {
    return;
  }

  if (window.scrollY > 10) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
}


// 4. Numbers that count up 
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


// ===== 5. FAQ: open and close the answers =====
let faqItems = document.getElementsByClassName("faq-item");

for (let i = 0; i < faqItems.length; i++) {
  let question = faqItems[i].querySelector(".faq-question");

  question.onclick = function () {
    let item = faqItems[i];
    let answer = item.querySelector(".faq-answer");
    let isOpen = item.classList.contains("open");

    // First close all answers
    for (let j = 0; j < faqItems.length; j++) {
      faqItems[j].classList.remove("open");
      faqItems[j].querySelector(".faq-answer").style.maxHeight = null;
    }

    // Then open the clicked one (if it was closed)
    if (!isOpen) {
      item.classList.add("open");
      answer.style.maxHeight = answer.scrollHeight + "px";
    }
  };
}


//6. Year in the footer 
let year = document.getElementById("year");
if (year) {
  year.innerHTML = new Date().getFullYear();
}


// Run when the page scrolls 
window.onscroll = function () {
  showOnScroll();
  headerShadow();
  startCounting();
};

// Run once when the page opens
showOnScroll();
startCounting();
