document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic Footer Year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Dark / Light Theme Toggle with LocalStorage Persistence
  const themeToggle = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("portfolio-theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
    if (themeToggle) themeToggle.textContent = "☀️";
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isDark = document.body.classList.toggle("dark-theme");
      themeToggle.textContent = isDark ? "☀️" : "🌙";
      localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
    });
  }

  // 3. Mobile Navigation Menu Toggle
  const menuToggle = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = document.querySelectorAll(".nav-link");

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      });
    });
  }

  // 4. Rotating Role Subtitle in Hero Section
  const roleText = document.getElementById("role-text");
  const roles = [
    "Aspiring Software Developer",
    "B.Tech CSE Student",
    "DSA & Python Enthusiast",
    "Web Development Learner",
  ];
  let roleIndex = 0;

  if (roleText) {
    setInterval(() => {
      roleIndex = (roleIndex + 1) % roles.length;
      roleText.textContent = roles[roleIndex];
    }, 3000);
  }

  // 5. Project Filter Buttons
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;

      projectCards.forEach((card) => {
        const category = card.dataset.category;
        if (filter === "all" || category === filter) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // 6. Contact Form Validation & Character Counter
  const contactForm = document.getElementById("contact-form");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const charCount = document.getElementById("char-count");
  const formStatus = document.getElementById("form-status");

  if (messageInput && charCount) {
    messageInput.addEventListener("input", () => {
      charCount.textContent = `${messageInput.value.length} / 300`;
    });
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameError = document.getElementById("name-error");
      const emailError = document.getElementById("email-error");
      const messageError = document.getElementById("message-error");

      nameError.textContent = "";
      emailError.textContent = "";
      messageError.textContent = "";
      formStatus.textContent = "";

      let isValid = true;

      if (nameInput.value.trim().length < 2) {
        nameError.textContent = "Please enter at least 2 characters.";
        isValid = false;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailInput.value.trim())) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
      }

      if (messageInput.value.trim().length < 10) {
        messageError.textContent = "Message should be at least 10 characters long.";
        isValid = false;
      }

      if (isValid) {
        formStatus.textContent = `Thanks, ${nameInput.value.trim()}! Your message has been received.`;
        contactForm.reset();
        if (charCount) charCount.textContent = "0 / 300";
      }
    });
  }

  // 7. Scroll Spy (Active Nav Link) & Back-to-Top Visibility
  const sections = document.querySelectorAll("main section[id]");
  const backToTop = document.getElementById("back-to-top");

  window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY;

    if (backToTop) {
      if (scrollPos > 300) {
        backToTop.classList.add("visible");
      } else {
        backToTop.classList.remove("visible");
      }
    }

    sections.forEach((section) => {
      const top = section.offsetTop - 120;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  });
});