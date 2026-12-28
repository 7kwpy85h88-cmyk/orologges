const hourHand = document.querySelector(".hour-hand");
const minuteHand = document.querySelector(".minute-hand");
const secondHand = document.querySelector(".second-hand");

function updateClock() {
  const now = new Date();

  const seconds = now.getSeconds() + now.getMilliseconds() / 1000;
  const minutes = now.getMinutes() + seconds / 60;
  const hours = (now.getHours() % 12) + minutes / 60;

  const secondDeg = seconds * 6;
  const minuteDeg = minutes * 6;
  const hourDeg = hours * 30;

  if (hourHand) {
    hourHand.style.transform = `translateX(-50%) rotate(${hourDeg}deg)`;
  }
  if (minuteHand) {
    minuteHand.style.transform = `translateX(-50%) rotate(${minuteDeg}deg)`;
  }
  if (secondHand) {
    secondHand.style.transform = `translateX(-50%) rotate(${secondDeg}deg)`;
  }

  requestAnimationFrame(updateClock);
}

updateClock();
