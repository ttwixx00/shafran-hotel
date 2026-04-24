const topbar = document.querySelector(".topbar");
document.documentElement.classList.add("has-reveal");
const menuButton = document.querySelector(".menu-toggle");
const navPanel = document.querySelector(".nav-panel");
const bookingForm = document.querySelector(".booking-card");
const arrivalInput = document.querySelector("#arrival");
const departureInput = document.querySelector("#departure");
const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox img");
const lightboxClose = document.querySelector(".lightbox-close");

const formatDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const setInitialDates = () => {
  if (!arrivalInput || !departureInput) return;

  const arrival = new Date();
  const departure = new Date();
  departure.setDate(arrival.getDate() + 1);

  arrivalInput.min = formatDate(arrival);
  departureInput.min = formatDate(departure);
  arrivalInput.value = formatDate(arrival);
  departureInput.value = formatDate(departure);
};

const syncDepartureDate = () => {
  if (!arrivalInput || !departureInput || !arrivalInput.value) return;

  const nextDate = new Date(arrivalInput.value);
  nextDate.setDate(nextDate.getDate() + 1);
  const minDeparture = formatDate(nextDate);

  departureInput.min = minDeparture;
  if (!departureInput.value || departureInput.value <= arrivalInput.value) {
    departureInput.value = minDeparture;
  }
};

const toggleMenu = (open) => {
  if (!menuButton || !navPanel) return;

  menuButton.classList.toggle("is-open", open);
  navPanel.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
};

const openLightbox = (src, alt) => {
  if (!lightbox || !lightboxImage) return;

  lightboxImage.src = src;
  lightboxImage.alt = alt;
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
};

const closeLightbox = () => {
  if (!lightbox || !lightboxImage) return;

  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  window.setTimeout(() => {
    if (!lightbox.classList.contains("is-open")) {
      lightboxImage.src = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";
      lightboxImage.alt = "";
    }
  }, 220);
};

const initReveal = () => {
  const revealItems = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((item) => observer.observe(item));
};

const initButtonPress = () => {
  document.querySelectorAll(".btn").forEach((button) => {
    button.addEventListener("pointermove", (event) => {
      const rect = button.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 4;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 4;
      button.style.setProperty("--tilt-x", `${x}px`);
      button.style.setProperty("--tilt-y", `${y}px`);
    });

    button.addEventListener("pointerleave", () => {
      button.style.setProperty("--tilt-x", "0px");
      button.style.setProperty("--tilt-y", "0px");
    });
  });
};

window.addEventListener("scroll", () => {
  topbar?.classList.toggle("is-scrolled", window.scrollY > 24);
});

menuButton?.addEventListener("click", () => {
  toggleMenu(!navPanel.classList.contains("is-open"));
});

navPanel?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    toggleMenu(false);
  }
});

arrivalInput?.addEventListener("change", syncDepartureDate);

bookingForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(bookingForm);
  const arrival = form.get("arrival");
  const departure = form.get("departure");
  const guests = form.get("guests");
  window.location.href = `mailto:info@shafran-hotel.ru?subject=${encodeURIComponent("Бронирование номера")}&body=${encodeURIComponent(`Здравствуйте! Хочу забронировать номер в отеле Шафран.\nЗаезд: ${arrival}\nВыезд: ${departure}\nГости: ${guests}`)}`;
});

document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    const image = item.querySelector("img");
    openLightbox(item.dataset.full, image?.alt || "Фотография отеля");
  });
});

lightboxClose?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
    toggleMenu(false);
  }
});

setInitialDates();
initReveal();
initButtonPress();
