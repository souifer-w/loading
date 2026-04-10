const counterHtml = document.querySelector(".counter-js");
const container = document.querySelector(".container-counter");
const span = document.querySelector(".span");
const counterNumber = document.querySelector(".counter-number");
let increaseCounter = 0;
let counterSet;
counterSet = setInterval(() => {
  increaseCounter++;
  if (increaseCounter === 100) {
    clearInterval(counterSet);
    container.innerHTML = `<svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">

  <!-- Background circle -->
  <circle cx="60" cy="60" r="45" stroke="#e6e6e6" stroke-width="8"/>

  <!-- Animated progress circle -->
  <circle cx="60" cy="60" r="45"
    stroke="#001aff"
    stroke-width="8"
    stroke-linecap="round"
    stroke-dasharray="282"
    stroke-dashoffset="282">

    <animate
      attributeName="stroke-dashoffset"
      from="282"
      to="0"
      dur="1.2s"
      fill="freeze" />
  </circle>

  <!-- Check mark -->
  <path d="M40 62 L55 78 L82 45"
    stroke="#001aff"
    stroke-width="8"
    stroke-linecap="round"
    stroke-linejoin="round"
    stroke-dasharray="100"
    stroke-dashoffset="100">

    <animate
      attributeName="stroke-dashoffset"
      from="100"
      to="0"
      begin="1.2s"
      dur="0.3s"
      fill="freeze" />
  </path>

</svg>`;
  }
  span.style.width = `${increaseCounter}px`;
  counterNumber.innerHTML = `${increaseCounter}%`;
}, 30);
