// Developer: Jonathan Hernandez
// Project 1 - Basic Website
// Interactive JavaScript functionality

// ==========================================
// 1. MOBILE NAVIGATION MENU
// ==========================================

function toggleMenu() {
  const menu = document.getElementById("navMenu");
  const toggle = document.querySelector(".menu-toggle");

  // Make sure both elements exist
  if (!menu || !toggle) return;

  // Open or close the navigation menu
  menu.classList.toggle("active");

  // Update button appearance and accessibility
  const isOpen = menu.classList.contains("active");

  toggle.textContent = isOpen ? "X" : "☰";
  toggle.setAttribute("aria-expanded", isOpen);
}

// ==========================================
// 2. REUSABLE HTML SECTION LOADER
// ==========================================

function loadSection(elementID, filepath) {
  fetch(filepath)
    .then(function (response) {
      // Check whether the file loaded successfully
      if (!response.ok) {
        throw new Error(
          "Could not load " + filepath + ". Status: " + response.status,
        );
      }

      return response.text();
    })

    .then(function (data) {
      const element = document.getElementById(elementID);

      if (!element) {
        throw new Error("HTML container not found: " + elementID);
      }

      // Insert the HTML into the page
      element.innerHTML = data;

      // Once the hero loads, load the CTA inside it
      if (elementID === "hero-section") {
        loadSection("cta-section", "sections/cta.html");
      }
    })

    .catch(function (error) {
      console.error("Section loading error:", error);
    });
}

// ==========================================
// 3. LOAD WEBSITE SECTIONS
// ==========================================

// Load the hero first.
// The CTA will load automatically after the hero.
loadSection("hero-section", "sections/hero.html");

// ==========================================
// 4. FLOATING NAVBAR SCROLL EFFECT
// ==========================================

window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");

  if (!navbar) return;

  if (window.scrollY > 50) {
    navbar.classList.add("navbar-floating");
  } else {
    navbar.classList.remove("navbar-floating");
  }
});
