// 1. Page fade-in
document.addEventListener("DOMContentLoaded", () => {
  requestAnimationFrame(() => {
    document.body.classList.add("fade-in");
  });

  // 2. Smooth page transition on internal links
  document.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", (event) => {
      const destination = link.href;

      if (
        link.hostname !== window.location.hostname ||
        destination.includes("#") ||
        link.target === "_blank"
      ) {
        return;
      }

      event.preventDefault();
      document.body.classList.remove("fade-in");

      setTimeout(() => {
        window.location.href = destination;
      }, 350);
    });
  });

  // 3. Profile photo slider
  const track = document.getElementById("track");
  const slides = document.querySelectorAll(".profile-pic");
  const nextBtn = document.getElementById("nextBtn");
  const prevBtn = document.getElementById("prevBtn");

  // Safety check so other pages (About Me, Projects, etc.) don't throw errors
  if (track && slides.length > 0 && nextBtn && prevBtn) {
    let currentIndex = 0;

    function updateSlidePosition() {
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
    }

    nextBtn.addEventListener("click", () => {
      currentIndex = (currentIndex + 1) % slides.length;
      updateSlidePosition();
    });

    prevBtn.addEventListener("click", () => {
      currentIndex = (currentIndex - 1 + slides.length) % slides.length;
      updateSlidePosition();
    });
  }
});

  // 4. Mobile navigation toggle
  const navToggle = document.querySelector(".nav-toggle");
  const hdrNav = document.querySelector(".hdrnav");

  if (navToggle && hdrNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = hdrNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", isOpen);
      navToggle.textContent = isOpen ? "✕" : "☰";
    });
  }

