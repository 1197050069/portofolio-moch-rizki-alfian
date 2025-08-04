document.addEventListener("DOMContentLoaded", () => {
  // --- THEME TOGGLE ---
  const themeToggle = document.getElementById("theme-toggle");
  const body = document.body;
  const themeIcon = themeToggle.querySelector("i");

  // Check for saved theme in localStorage
  if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark");
    themeIcon.classList.replace("bxs-moon", "bxs-sun");
  }

  themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark");
    if (body.classList.contains("dark")) {
      localStorage.setItem("theme", "dark");
      themeIcon.classList.replace("bxs-moon", "bxs-sun");
    } else {
      localStorage.setItem("theme", "light");
      themeIcon.classList.replace("bxs-sun", "bxs-moon");
    }
  });

  // --- MOBILE MENU ---
  const mobileMenuButton = document.getElementById("mobile-menu-button");
  const mobileMenu = document.getElementById("mobile-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  mobileMenuButton.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });

  // Close mobile menu when a link is clicked
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (!mobileMenu.classList.contains("hidden")) {
        mobileMenu.classList.add("hidden");
      }
    });
  });

  // --- HEADER SHADOW ON SCROLL ---
  const header = document.getElementById("header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("shadow-lg");
    } else {
      header.classList.remove("shadow-lg");
    }
  });

  // --- INTERSECTION OBSERVER FOR SCROLL ANIMATIONS ---
  const revealElements = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    {
      threshold: 0.1,
    }
  );

  revealElements.forEach((el) => {
    observer.observe(el);
  });

  // --- CUSTOM CURSOR ---
  const cursorDot = document.querySelector(".cursor-dot");
  const cursorDotOutline = document.querySelector(".cursor-dot-outline");

  window.addEventListener("mousemove", function (e) {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    cursorDotOutline.animate(
      {
        left: `${posX}px`,
        top: `${posY}px`,
      },
      {duration: 500, fill: "forwards"}
    );
  });
});
