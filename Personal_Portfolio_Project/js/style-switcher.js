/* =========================================
   Style Switcher & Theme Persistence
   ========================================= */

const styleSwitcherToggle = document.querySelector(".style-switcher-toggle");
styleSwitcherToggle.addEventListener("click", () => {
    document.querySelector(".style-switcher").classList.toggle("open");
});

// Hide style switcher on scroll
window.addEventListener("scroll", () => {
    if(document.querySelector(".style-switcher").classList.contains("open")) {
        document.querySelector(".style-switcher").classList.remove("open");
    }
});

/* =========================================
   2. Theme Colors
   ========================================= */
const alternateStyles = document.querySelectorAll(".alternate-style");

// Main function to set style
function setActiveStyle(color) {
    // 1. Save color to Local Storage
    localStorage.setItem("color", color);
    // 2. Change the color
    changeColor();
}

// Wrapper to fix the typo in your HTML onclick="setActiviteStyle(...)"
function setActiviteStyle(color) {
    setActiveStyle(color);
}

function changeColor() {
    // 1. Get color from Local Storage
    const color = localStorage.getItem("color"); 
    
    // 2. Apply it
    if (color) { 
        alternateStyles.forEach((style) => {
            if(color === style.getAttribute("title")) {
                style.removeAttribute("disabled");
            } else {
                style.setAttribute("disabled", "true");
            }
        });
    }
}

/* =========================================
   3. Dark Mode
   ========================================= */
const dayNight = document.querySelector(".day-night");

dayNight.addEventListener("click", () => {
    dayNight.querySelector("i").classList.toggle("fa-sun");
    dayNight.querySelector("i").classList.toggle("fa-moon");
    document.body.classList.toggle("dark");
    
    // Save theme preference to Local Storage
    if(document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
});

/* =========================================
   4. Initialization (Run on Page Load)
   ========================================= */
function initTheme() {
    // A. Apply Saved Color
    changeColor();

    // B. Apply Saved Theme (Dark/Light)
    const savedTheme = localStorage.getItem("theme");
    
    // Default to dark mode if saved, otherwise light
    if(savedTheme === "dark") {
        document.body.classList.add("dark");
        // Update the icon to Sun
        if(dayNight) {
            const icon = dayNight.querySelector("i");
            icon.classList.add("fa-sun");
            icon.classList.remove("fa-moon");
        }
    } else {
        document.body.classList.remove("dark");
        // Update the icon to Moon
        if(dayNight) {
            const icon = dayNight.querySelector("i");
            icon.classList.add("fa-moon");
            icon.classList.remove("fa-sun");
        }
    }
}

// Run immediately when script loads
initTheme();