// Simple interactions for the portfolio. No external JavaScript libraries.
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");
  const themeToggle = document.getElementById("themeToggle");
  const backToTop = document.getElementById("backToTop");
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  const modal = document.getElementById("previewModal");
  const modalClose = document.getElementById("modalClose");

  // Mobile navigation opens and closes from the hamburger button.
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  // Close the mobile menu after a navigation link is selected.
  navItems.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Light/dark theme toggle. The selected theme stays for this page session only.
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    themeToggle.textContent = document.body.classList.contains("light-theme") ? "☾" : "☼";
  });

  // Typing effect cycles through beginner-friendly roles.
  const typedRole = document.getElementById("typedRole");
  const words = ["Student", "Problem Solver", "Future Developer"];
  let wordIndex = 0;
  let letterIndex = words[0].length;
  let deleting = false;

  function typeRole() {
    const currentWord = words[wordIndex];
    if (deleting) {
      letterIndex--;
    } else {
      letterIndex++;
    }
    typedRole.textContent = currentWord.slice(0, letterIndex);

    let delay = deleting ? 65 : 110;
    if (!deleting && letterIndex === currentWord.length) {
      deleting = true;
      delay = 1300;
    } else if (deleting && letterIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      delay = 350;
    }
    window.setTimeout(typeRole, delay);
  }
  window.setTimeout(typeRole, 1400);

  // Reveal elements when they enter the viewport.
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

  // Highlight the navigation item for the section currently on screen.
  const sections = document.querySelectorAll("main section[id]");
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navItems.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach((section) => sectionObserver.observe(section));

  // Show the back-to-top button after scrolling down.
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 500);
  });
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Certificate buttons show a clear placeholder preview until real files are linked.
  document.querySelectorAll(".certificate-info .placeholder-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const title = link.closest(".certificate-info").querySelector("h3").textContent;
      document.getElementById("modalTitle").textContent = title;
      document.getElementById("modalMessage").textContent =
        "Certificate placeholder. Add your certificate image or PDF, then change this button's href to its file path or public URL.";
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }
  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });

  // Basic front-end validation only. This form does not send data to a server.
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const fields = ["name", "email", "subject", "message"].map((id) => document.getElementById(id));
    let isValid = true;

    fields.forEach((field) => {
      field.classList.remove("invalid");
      if (!field.value.trim()) {
        field.classList.add("invalid");
        isValid = false;
      }
    });

    const emailField = document.getElementById("email");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailField.value.trim() && !emailPattern.test(emailField.value.trim())) {
      emailField.classList.add("invalid");
      isValid = false;
    }

    feedback.className = "form-feedback";
    if (!isValid) {
      feedback.textContent = "Please complete all fields and enter a valid email address.";
      feedback.classList.add("error");
      return;
    }

    feedback.textContent = "Looks good! This demo validates your message but does not send it. Connect a backend or form service to receive submissions.";
    feedback.classList.add("success");
    form.reset();
  });

  // Update the copyright year automatically.
  document.getElementById("year").textContent = new Date().getFullYear();
});
