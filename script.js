document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector(".navbar");
  const backToTop = document.getElementById("backToTop");
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const navbarCollapse = document.getElementById("navbarMenu");
  const counters = document.querySelectorAll(".counter");
  const forms = document.querySelectorAll(".needs-validation");
  const galleryLinks = document.querySelectorAll(".gallery-card");
  const lightbox = document.getElementById("imageLightbox");
  const lightboxImage = lightbox ? lightbox.querySelector("img") : null;
  const lightboxClose = lightbox ? lightbox.querySelector(".lightbox-close") : null;

  AOS.init({
    duration: 850,
    easing: "ease-out-cubic",
    once: true,
    offset: 80
  });

  const updateScrollUi = () => {
    const scrolled = window.scrollY > 20;
    navbar.classList.toggle("navbar-scrolled", scrolled);
    backToTop.classList.toggle("show", window.scrollY > 500);
  };

  updateScrollUi();
  window.addEventListener("scroll", updateScrollUi, { passive: true });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navbarCollapse.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navbarCollapse).hide();
      }
    });
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  const animateCounter = (counter) => {
    const target = Number(counter.dataset.target);
    const duration = 1800;
    const startTime = performance.now();

    const update = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      counter.textContent = Math.floor(easedProgress * target).toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        counter.textContent = target.toLocaleString();
      }
    };

    requestAnimationFrame(update);
  };

  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.45 });

  counters.forEach((counter) => counterObserver.observe(counter));

  forms.forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();
      form.classList.add("was-validated");

      if (form.checkValidity()) {
        const button = form.querySelector("button[type='submit']");
        const originalText = button.innerHTML;
        button.innerHTML = "<i class='bi bi-check-circle-fill' aria-hidden='true'></i> Submitted Successfully";
        button.disabled = true;

        setTimeout(() => {
          button.innerHTML = originalText;
          button.disabled = false;
          form.reset();
          form.classList.remove("was-validated");
        }, 2400);
      }
    });
  });

  galleryLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      if (!lightbox || !lightboxImage) return;
      event.preventDefault();
      lightboxImage.src = link.href;
      lightboxImage.alt = link.querySelector("img").alt;
      lightbox.classList.add("show");
      document.body.style.overflow = "hidden";
    });
  });

  const closeLightbox = () => {
    if (!lightbox || !lightboxImage) return;
    lightbox.classList.remove("show");
    lightboxImage.src = "";
    document.body.style.overflow = "";
  };

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox && lightbox.classList.contains("show")) {
      closeLightbox();
    }
  });
});
