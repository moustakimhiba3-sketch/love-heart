const ui = document.getElementById("ui");
const totalItems = 100;
const words = [];

for (let i = 0; i < totalItems; i++) {
  const word = document.createElement("div");
  word.className = "love_word";
  word.textContent = "I love you";
  ui.appendChild(word);
  words.push(word);
}

let progress = 0;
const speed = 0.35; // زيد الرقم باش يتحرك بسرعة أكثر

function animateHeart() {
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;
  const scale = Math.min(window.innerWidth, window.innerHeight) / 38;

  // كنظهر الكلمات بالتدريج على مسار القلب
  const visibleCount = Math.min(
    totalItems,
    Math.floor(progress)
  );

  for (let i = 0; i < visibleCount; i++) {
    const t = (i / totalItems) * Math.PI * 2;

    const x = 16 * Math.pow(Math.sin(t), 3);
    const y =
      13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t);

    words[i].style.left = `${centerX + x * scale}px`;
    words[i].style.top = `${centerY - y * scale}px`;
  }

  progress += speed;

  // منين يكمل القلب، كيبدا يرسمو من جديد
  if (progress > totalItems) {
    progress = 0;
    words.forEach(word => {
      word.style.left = "-1000px";
      word.style.top = "-1000px";
    });
  }

  requestAnimationFrame(animateHeart);
}

words.forEach(word => {
  word.style.left = "-1000px";
  word.style.top = "-1000px";
});

animateHeart();