// Scroll reveal animation
const sections = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
  sections.forEach(section => {
    const top = section.getBoundingClientRect().top;
    if (top < window.innerHeight - 120) {
      section.classList.add("active");
    }
  });
});

// Contact form
document.querySelector("form").addEventListener("submit", e => {
  e.preventDefault();
  alert("Message sent successfully 🚀");
  e.target.reset();
});
