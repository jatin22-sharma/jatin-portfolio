const title = document.querySelector(".hero h3");

const roles = [
  "Aspiring Python Developer",
  "AI/ML Enthusiast",
  "Data Science Learner",
  "Streamlit App Developer"
];

let roleIndex = 0;

setInterval(() => {
  title.textContent = roles[roleIndex];
  roleIndex = (roleIndex + 1) % roles.length;
}, 2000);


// Simple scroll animation
const cards = document.querySelectorAll(
  ".stat-box, .about-box, .skills-grid div, .project-card, .contact-box"
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

cards.forEach(card => {
  card.classList.add("hidden");
  observer.observe(card);
});