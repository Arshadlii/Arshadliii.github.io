// --- Hamburger Menu Functionality ---
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
    // Toggle active class on hamburger and nav-menu
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});

// Close menu when a link is clicked
document.querySelectorAll(".nav-link").forEach(n => n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
}));

// --- Search Functionality ---
const searchButton = document.getElementById("searchButton");
const searchInput = document.getElementById("searchInput");

function performSearch() {
    // The search query now looks for "about", "projects", or "contact"
    const query = searchInput.value.trim().toLowerCase();
    if (!query) {
        alert("Please enter a section to search (e.g., 'about', 'projects').");
        return;
    }

    const section = document.getElementById(query);

    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    } else {
        alert(`Section "${query}" not found.`);
    }
}

// Trigger search on button click
searchButton.addEventListener("click", performSearch);

// Optional: Trigger search on pressing "Enter" key
searchInput.addEventListener("keyup", (event) => {
    if (event.key === "Enter") {
        performSearch();
    }
});