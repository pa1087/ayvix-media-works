// Ayvix Media Works - lightweight site interactions.
// Preview form only: no customer data is transmitted or stored yet.
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});
document.querySelector("#year").textContent = new Date().getFullYear();
document.querySelector("#contactForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#formHelp").textContent =
    "Thanks for your interest. The enquiry form is being prepared; please add a verified business email or connect Google Forms before accepting live enquiries.";
});