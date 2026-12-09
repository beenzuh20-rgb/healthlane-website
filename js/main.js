const HEALTHLANE_CONFIG = {
  whatsappNumber: "260964904907",
  appointmentMessage: "Hello Healthlane Medical Centre, I would like to enquire about booking an appointment.",
  generalWhatsAppMessage: "Hello Healthlane Medical Centre, I would like to make an enquiry."
};

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  navigation?.classList.toggle("open", !isOpen);
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navigation?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

const currentPage = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-link").forEach((link) => {
  const linkPage = link.getAttribute("href");
  link.classList.toggle("active", linkPage === currentPage);
});

const whatsappUrl = (message) =>
  `https://wa.me/${HEALTHLANE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;

const appointmentLink = document.querySelector("#appointmentBtn");
appointmentLink?.addEventListener("click", (event) => {
  event.preventDefault();
  window.open(whatsappUrl(HEALTHLANE_CONFIG.appointmentMessage), "_blank", "noopener,noreferrer");
});

const whatsappFloat = document.querySelector("#whatsappFloat");
whatsappFloat?.setAttribute("href", whatsappUrl(HEALTHLANE_CONFIG.generalWhatsAppMessage));
whatsappFloat?.setAttribute("target", "_blank");
whatsappFloat?.setAttribute("rel", "noopener noreferrer");

const year = document.querySelector("#currentYear");
if (year) year.textContent = new Date().getFullYear();

if (currentPage === "index.html") {
  document.querySelector("main #about")?.remove();
  document.querySelector("main #affiliates")?.remove();
  document.querySelector("main #contact")?.remove();
}
