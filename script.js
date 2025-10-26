// Прелоадер
window.addEventListener("load", () => {
  document.getElementById("preloader").style.display = "none";
});

// Бургер меню
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
burger.addEventListener("click", () => {
  burger.classList.toggle("active");
  nav.classList.toggle("active");
});

// Sticky Header
window.addEventListener("scroll", () => {
  const header = document.getElementById("header");
  header.classList.toggle("scrolled", window.scrollY > 50);
});

// Прогресс бар
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.body.scrollHeight - window.innerHeight;
  const width = (scrollTop / docHeight) * 100;
  document.getElementById("progressBar").style.width = width + "%";
});

// Печатающаяся машинка
const text = "Здравствуйте, тут находятся несколько анимаций через JS! :D";
const typedEl = document.getElementById("typed");
let i = 0;
function typing() {
  if (i < text.length) {
    typedEl.textContent += text.charAt(i);
    i++;
    setTimeout(typing, 80);
  }
}
typing();

// Факты о JS
const facts = [
  "JavaScript был создан всего за 10 дней!",
  "JavaScript — это не Java. Они совершенно разные языки.",
  "В JavaScript можно использовать функции как значения.",
  "JavaScript — язык с динамической типизацией.",
  "Асинхронность в JS реализуется через промисы и async/await.",
  "JS может работать как на клиенте, так и на сервере (например, через Node.js).",
  "Тип NaN в JavaScript означает 'Not a Number', но typeof NaN — это 'number'.",
  "JavaScript поддерживает замыкания — мощный механизм работы с функциями и областью видимости."
];

const factBtn = document.getElementById("factBtn");
const factBox = document.getElementById("fact");

factBtn.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * facts.length);
  factBox.textContent = facts[randomIndex];

  factBtn.style.transition = "transform 0.3s ease, box-shadow 0.3s ease";
  factBtn.style.transform = "scale(1.1)";
  factBtn.style.boxShadow = "0 0 10px rgba(240, 219, 79, 0.6)";

  setTimeout(() => {
    factBtn.style.transform = "scale(1)";
    factBtn.style.boxShadow = "none";
  }, 300);

  factBox.style.opacity = "0";
  factBox.style.transition = "opacity 0.5s ease";
  setTimeout(() => {
    factBox.style.opacity = "1";
  }, 50);
});

// Счетчик
const counters = document.querySelectorAll(".counter");
let started = false;

function startCounter() {
  counters.forEach(counter => {
    const update = () => {
      const target = +counter.getAttribute("data-target");
      const count = +counter.innerText;
      const speed = 50;
      const increment = Math.ceil(target / speed);
      if (count < target) {
        counter.innerText = count + increment;
        setTimeout(update, 20);
      } else {
        counter.innerText = target;
      }
    };
    update();
  });
}

window.addEventListener("scroll", () => {
  const score = document.getElementById("score");
  if (!started && score.getBoundingClientRect().top < window.innerHeight) {
    startCounter();
    started = true;
  }
});

// Анимации карточек
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card");

  cards.forEach((card, index) => {
    card.addEventListener("mouseenter", () => {
      switch (index) {
        case 0:
          card.classList.add("animate-scale");
          break;
        case 1:
          card.classList.add("animate-rotate");
          break;
        case 2:
          card.classList.add("animate-pulse");
          break;
      }
    });

    card.addEventListener("mouseleave", () => {
      card.classList.remove("animate-scale", "animate-rotate", "animate-pulse");
    });
  });
});
