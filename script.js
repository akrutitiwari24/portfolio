// Typing animation
const text = ["Web Developer", "AI Enthusiast", "Problem Solver"];
let index = 0;
let char = 0;
const typing = document.querySelector(".typing");

function typeEffect() {
  if (char < text[index].length) {
    typing.textContent += text[index].charAt(char);
    char++;
    setTimeout(typeEffect, 100);
  } else {
    setTimeout(eraseEffect, 2000);
  }
}

function eraseEffect() {
  if (char > 0) {
    typing.textContent = text[index].substring(0, char - 1);
    char--;
    setTimeout(eraseEffect, 50);
  } else {
    index = (index + 1) % text.length;
    setTimeout(typeEffect, 500);
  }
}

typeEffect();

// Scroll reveal
window.addEventListener("scroll", () => {
  document.querySelectorAll(".reveal").forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
});

// Dark / Light mode
const themeToggle = document.getElementById("themeToggle");

// Load saved theme or default to dark
const savedTheme = localStorage.getItem("theme") || "dark";

document.body.classList.add(savedTheme);

// Toggle theme
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");

  const theme = document.body.classList.contains("dark")
    ? "dark"
    : "light";

  localStorage.setItem("theme", theme);
});



// Magnetic buttons
document.querySelectorAll(".magnetic").forEach(btn => {
  btn.addEventListener("mousemove", e => {
    const rect = btn.getBoundingClientRect();
    btn.style.transform = `translate(${(e.clientX - rect.left - rect.width / 2) / 5}px,
      ${(e.clientY - rect.top - rect.height / 2) / 5}px)`;
  });
  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "translate(0,0)";
  });
});

const img = document.querySelector(".hero-right img");

img.addEventListener("mousemove", (e) => {
  const rect = img.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const rotateY = (x / rect.width - 0.5) * 10;
  const rotateX = (y / rect.height - 0.5) * -10;

  img.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
});

img.addEventListener("mouseleave", () => {
  img.style.transform = "rotateX(0) rotateY(0) scale(1)";
});


const eduCards = document.querySelectorAll(".edu-card");

const eduObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: 0.2 });

eduCards.forEach(card => {
  card.style.opacity = "0";
  card.style.transform = "translateY(20px)";
  eduObserver.observe(card);
});



// 3D tilt
document.querySelectorAll(".tilt").forEach(card => {
  card.addEventListener("mousemove", e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.transform = `rotateX(${-(y - rect.height/2)/10}deg)
                            rotateY(${(x - rect.width/2)/10}deg)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0) rotateY(0)";
  });
});
