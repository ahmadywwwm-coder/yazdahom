const hero = document.querySelector(".hero");
const text = hero.querySelector("h1");
let walk = 500;
hero.addEventListener("mousemove", function (e) {
  let { offsetWidth: width, offsetHeight: height } = hero;
  let { offsetX: x, offsetY: y } = e;
  x += e.target.offsetLeft;
  y += e.target.offsetTop;
  const walkX = Math.round((x / width) * walk - walk / 2);
  const walkY = Math.round((y / height) * walk - walk / 2);

  text.style.textShadow = `
    ${walkX}px ${walkY * -1}px 0 rgba(209, 120, 102, 0.7),
    ${walkX * -1}px ${walkY * -1}px 0 rgba(255, 200, 45, .7),
    ${walkX * -1}px ${walkY}px 0 rgba(255, 100, 93, .7),
    ${walkX}px ${walkY}px 0 rgba(255, 88, 56, .7)
    `;
});

window.addEventListener("deviceorientation", function (event) {
  let { offsetWidth: width, offsetHeight: height } = hero;
  let { gamma: x, beta: y } = event;
  const walkX = Math.round((x / width) * walk + 40);
  const walkY = Math.round((y / height) * walk + 40);

  text.style.textShadow = `
    ${walkX}px ${walkY * -2}px 0 rgba(209, 120, 102, 0.7),
    ${walkX * -2}px ${walkY * -2}px 0 rgba(255, 200, 45, .7),
    ${walkX * -2}px ${walkY}px 0 rgba(255, 100, 93, .7),
    ${walkX}px ${walkY}px 0 rgba(255, 88, 56, .7)
    `;
  let gamma, beta;
 

  if (walkX < 0) {
    gamma = walkX - 20;
  } else if (walkX <= 180 ) {
    beta = walkY + 10;
    gamma = walkX * 3.5;
  }
  console.log(walkY)
  text.style.transform = `
    translate3d(${gamma -20}px , ${beta - 60}px, ${20000}px)
  `;
});
