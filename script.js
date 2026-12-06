const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

// Smooth in-page navigation is handled by CSS; this file keeps small
// progressive enhancements separate from the page structure.