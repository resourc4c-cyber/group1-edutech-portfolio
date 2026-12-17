const themeButton = document.querySelector(".theme-btn");
const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector("nav ul");
const navLinks = document.querySelectorAll("nav a");

const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "dark") {
  document.documentElement.dataset.theme = "dark";
  themeButton.textContent = "Light";
  themeButton.setAttribute("aria-label", "Switch to light theme");
}

themeButton.addEventListener("click", () => {
  const isDark = document.documentElement.dataset.theme === "dark";
  document.documentElement.dataset.theme = isDark ? "light" : "dark";
  const nextTheme = isDark ? "light" : "dark";
  localStorage.setItem("portfolio-theme", nextTheme);
  themeButton.textContent = isDark ? "Dark" : "Light";
  themeButton.setAttribute("aria-label", isDark ? "Switch to dark theme" : "Switch to light theme");
});

menuButton.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("show");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("show");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll(".filter-btn").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;

    document.querySelectorAll(".project-card").forEach((card) => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

document.querySelectorAll(".video-poster").forEach((button) => {
  const container = button.closest(".media-container");
  const video = container.querySelector("video");

  button.addEventListener("click", () => {
    video.play().catch(() => {});
  });
  video.addEventListener("play", () => container.classList.add("is-playing"));
});

const memberTrack = document.querySelector("#member-track");
Array.from(memberTrack.children).forEach((member) => {
  const duplicate = member.cloneNode(true);
  duplicate.setAttribute("aria-hidden", "true");
  memberTrack.appendChild(duplicate);
});

const sections = document.querySelectorAll("main section[id]");
const sectionLinks = document.querySelectorAll("nav a[href^='#']");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        sectionLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
        });
      }
    });
  }, { rootMargin: "-35% 0px -55%", threshold: 0 });

  sections.forEach((section) => observer.observe(section));
}

document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#form-status").textContent = "Thank you! Your message is ready.";
  event.currentTarget.reset();
});

document.querySelector("#year").textContent = new Date().getFullYear();
