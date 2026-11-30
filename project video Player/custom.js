let playerAra = document.querySelector(".myplayer");
let myplayer__controls = document.querySelector(".myplayer__controls");

let mdia = playerAra.querySelector("video");
let media = playerAra.querySelector(".media");
let controls = playerAra.querySelector(".controls__btns");
let timer = playerAra.querySelector(".videoTime");
let currentTime = playerAra.querySelector(".currentTime");
let curnvolume = playerAra.querySelector(".volume");
let volumebar = curnvolume.querySelector(".volume__progress");
let volumebarinput = volumebar.querySelector("input");

let controls__progressbar = playerAra.querySelector(".controls__progressbar");
let range = playerAra.querySelector(
  '.controls__progressbar-current[type="range"]',
);
const canvas = playerAra.querySelector("#preview");
let timelenght = playerAra.querySelector(".controls__progressbar-current");
const ctx = canvas.getContext("2d");

let play = controls.querySelector(".play");
let row = controls.querySelector(".rewind");
let fullscreen = playerAra.querySelector(".fullscreen");

let forward = controls.querySelector(".forward");
mdia.addEventListener("timeupdate", function () {
  let timing = mdia.duration - mdia.currentTime;
  let timewar = mdia.currentTime;
  timeline(timing, timer);
  timeline(timewar, currentTime);
  corlenght = (mdia.currentTime / mdia.duration) * 100;
  timelenght.style.background = `linear-gradient(90deg, rgb(2, 61, 255) 0% ${corlenght}%, #e1e1e1 0%)`;
  timelenght.value = corlenght;
});
timelenght.addEventListener("input", function () {
  mdia.currentTime = (this.value / 100) * mdia.duration;
  corlenght = (mdia.currentTime / mdia.duration) * 100;
  timelenght.style.background = `linear-gradient(90deg, rgb(2, 61, 255) 0% ${corlenght}%, #e1e1e1 0%)`;
});
range.addEventListener("mousemove", (e) => {
  const rect = range.getBoundingClientRect();
  const percent = (e.clientX - rect.left) / rect.width;
  const percent2 = e.clientX - rect.left;
  const time = percent * media.duration;
  media.style.left = `${percent2 - media.offsetWidth / 2}px`;
  media.currentTime = time;
});
let hideTime;
playerAra.addEventListener("mousemove", function () {
  myplayer__controls.style.display = "flex";
  clearTimeout(hideTime);
  hideTime = setTimeout(() => {
    myplayer__controls.style.display = "none";
  }, 2000);
});
playerAra.addEventListener("mouseleave", function () {
  myplayer__controls.style.display = "none";
});

volumebarinput.addEventListener("input", function () {
  mdia.volume = this.value / 100;
  this.style = `background: linear-gradient(90deg, rgba(230, 126, 34, 1) ${this.value}% , #e1e1e1 0%);`;
});

fullscreen.addEventListener("click", function () {
  if (!document.fullscreenElement) {
    playerAra.requestFullscreen();
  } else if (document.exitFullscreen) {
    playerAra.exitFullscreen();
  }
});

playerAra.addEventListener("fullscreenchange", function () {
  controls__progressbar.classList.toggle("size");
});

function timeline(time, element) {
  let secend = Math.floor(time / 60);
  let minsecend = Math.floor(time % 60);
  minsecend = String(minsecend).padStart(2, "0");
  secend = String(secend).padStart(2, "0");
  element.textContent = `${secend}:${minsecend}`;
}
play.addEventListener("click", function () {
  playState();
});
document.addEventListener("keydown", function (e) {
  if(e.keyCode == 32) {
    playState();
  }
});


function playState() {
  if (mdia.paused) {
    keydownlow();
    keydownAl();
    taggaleplat();
    mdia.play();
  } else {
    taggaleplat();
    mdia.pause();
  }
}

row.addEventListener("click", function () {
  mdia.currentTime -= 5;
});
forward.addEventListener("click", function () {
  mdia.currentTime += 5;
});

function keydownAl() {
  document.addEventListener("keydown", function (e) {
    if (e.key == "ArrowRight") {
      mdia.currentTime += 5;
    }
  });
}
function keydownlow() {
  document.addEventListener("keydown", function (e) {
    if (e.key == "ArrowLeft") {
      mdia.currentTime -= 5;
    }
  });
}

let orginalvolume = parseInt(volumebarinput.value);
document.addEventListener("keydown", function (e) {
  if (e.key == "ArrowUp" && volumebarinput.value < 100) {
    setElemntvolume();
    orginalvolume += 5;
    setvalueVolume();
  } else if (e.key == "ArrowDown" && volumebarinput.value > 1) {
    setElemntvolume();
    orginalvolume -= 5;
    stratvolume();
    setvalueVolume();
  }
});

let volumehide;
function stratvolume() {
  clearTimeout(volumehide);
  volumehide = setTimeout(() => {
    myplayer__controls.style.display = "none";
    volumebar.style.display = "none";
  }, 1000);
}

function setvalueVolume() {
  stratvolume();
  volumebarinput.value = orginalvolume;
  mdia.volume = orginalvolume / 100;
  volumebarinput.style = `background: linear-gradient(90deg, rgba(230, 126, 34, 1) ${orginalvolume}% , #e1e1e1 0%);`;
}
function setElemntvolume() {
  myplayer__controls.style.display = "flex";
  volumebar.style.display = "block";
}

function taggaleplat() {
  let iconpusd = controls.querySelector("i");
  iconpusd.classList.toggle("ion-md-play");
  iconpusd.classList.toggle("ion-md-pause");
}
