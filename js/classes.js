
let menuToggle = document.getElementById("menuToggle");
let navLinks = document.getElementById("navLinks");

menuToggle.onclick = function () {
  menuToggle.classList.toggle("open");
  navLinks.classList.toggle("open");
};


let revealItems = document.getElementsByClassName("reveal");

function showOnScroll() {
  for (let i = 0; i < revealItems.length; i++) {
    let top = revealItems[i].getBoundingClientRect().top;

    if (top < window.innerHeight - 50) {
      revealItems[i].classList.add("visible");
    }
  }
}


let header = document.getElementById("header");

function headerShadow() {
  if (window.scrollY > 10) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
}



let filterButtons = document.getElementsByClassName("filter-btn");
let classItems = document.getElementsByClassName("class-item");

for (let i = 0; i < filterButtons.length; i++) {
  filterButtons[i].onclick = function () {
    let filter = filterButtons[i].getAttribute("data-filter");

    // Make only the clicked button green
    for (let j = 0; j < filterButtons.length; j++) {
      filterButtons[j].classList.remove("active");
    }
    filterButtons[i].classList.add("active");

    // Show or hide each class card
    for (let k = 0; k < classItems.length; k++) {
      let type = classItems[k].getAttribute("data-type");

      if (filter === "all" || filter === type) {
        classItems[k].classList.remove("hide");
      } else {
        classItems[k].classList.add("hide");
      }
    }
  };
}



let year = document.getElementById("year");
if (year) {
  year.innerHTML = new Date().getFullYear();
}


// run when the page scrolls
window.onscroll = function () {
  showOnScroll();
  headerShadow();
};

// Run once when the page opens
showOnScroll();
