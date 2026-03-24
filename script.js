/**
 * Main JavaScript File
 * Handles mobile navigation toggle and scroll reveal animations.
 */

document.addEventListener("DOMContentLoaded", () => {
  
  /* ==========================================
     1. MOBILE NAVIGATION TOGGLE
  ========================================== */
  const navToggle = document.querySelector(".nav-Toggle");
  const nav = document.querySelector(".nav-list");

  // Safety check: Only run if both navigation elements exist on the page
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      nav.classList.toggle("nav-open");
    });
  }

  /* =======================================
     2. STATS SCROLL REVEAL ANIMATION
  ========================================== */
  const stats = document.querySelectorAll(".stat");

  // Safety check: Only initialize the observer if there are stats on the page
  if (stats.length > 0) {
    const observer = new IntersectionObserver((entries, observerInstance) => {
      entries.forEach(entry => {
        // When the element scrolls into view
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          
          /* 
           * UNUSED CODE / OPTIONAL ENHANCEMENT:
           * If you only want the animation to happen ONCE (and not repeat 
           * every time you scroll up and down), uncomment the line below.
           */
          // observerInstance.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.4 // Triggers when 40% of the element is visible
    });

    // Attach the observer to each stat element
    stats.forEach(stat => {
      observer.observe(stat);
    });
  }

});