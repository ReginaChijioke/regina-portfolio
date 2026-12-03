
// ==============================
// 1. MOBILE NAVIGATION
// ==============================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close the mobile menu after clicking a navigation link

const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach((item) => {
    item.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// ==============================
// 2. AUTOMATIC FOOTER YEAR
// ==============================

const currentYear = document.getElementById("current-year");

currentYear.textContent = new Date().getFullYear();

// ==============================
// 3. CONSOLE MESSAGE
// ==============================

console.log("Welcome to Regina's portfolio!");
