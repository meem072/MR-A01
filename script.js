// Mobile Menu Toggle
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Add to Cart Functionality
const addButtons = document.querySelectorAll(".add-btn");
const cartCount = document.getElementById("cartCount");

let count = 0;

addButtons.forEach(button => {
  button.addEventListener("click", () => {
    count++;
    cartCount.textContent = count;
    alert("Item added to cart!");
  });
});

// Newsletter Subscribe
document.getElementById("subscribeBtn").addEventListener("click", () => {
  const email = document.getElementById("emailInput").value;
  if(email === "") {
    alert("Please enter a valid email.");
  } else {
    alert("Subscribed successfully!");
  }
});
