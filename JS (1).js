const leftArm = document.querySelector('.left-arm');
const rightArm = document.querySelector('.right-arm');
const leftLeg = document.querySelector('.left-leg');
const rightLeg = document.querySelector('.right-leg');

let angle = 0;
let direction = 1;

function dance() {
  angle += direction * 4;

  if (angle > 40 || angle < -40) {
    direction *= -1;
  }

  // Arms swing opposite
  leftArm.style.transform = `rotate(${angle}deg)`;
  rightArm.style.transform = `rotate(${-angle}deg)`;

  // Legs move like walking
  leftLeg.style.transform = `rotate(${-angle}deg)`;
  rightLeg.style.transform = `rotate(${angle}deg)`;

  requestAnimationFrame(dance);
}

dance();