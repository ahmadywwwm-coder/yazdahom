let hid = document.querySelectorAll(".hints");
const secndArr = [6.5, 16.5, 36.5, 46.5, 56.5, 76.5, 86.5];
hid.forEach((key, index) => {
  key.style.left = `${secndArr[index]}%`;
});

let drapdown = document.querySelector(".drapdown");
let keys = document.querySelector(".keys");
let showkey = keys.querySelectorAll(".key");
let span = document.querySelectorAll("span");

let ismuseinside = false;

let stkey, key;

let removestkey = new Map();

let isMs = false;
window.addEventListener("keydown", function (e) {
  if (!isMs) return;
  key = document.querySelector(`.key[data-key= "${e.keyCode}"]`);
  let audio = document.querySelector(`audio[data-key= "${e.keyCode}"]`);
  if (e.repeat) return;
  org(key, audio, e);
});
window.addEventListener("keyup", function (e) {
  let key = document.querySelector(`.key[data-key= "${e.keyCode}"]`);
  key.classList.remove("keyanime");
});

let keym = document.querySelectorAll(`.key`);
let lop2 = document.querySelectorAll(`audio`);

function org(metode1, metode2, e) {
  if (!metode1) return;
  let stkey = metode1.querySelector("span");
  metode1.classList.add("keyanime");
  stkey.style.opacity = 1;
  metode1.classList.add("keyanime");

clearTimeout(removestkey.get(stkey));
 removestkey.set(
    stkey,
   setTimeout(() => {
      console.log("zero", stkey);
      if (stkey && ismuseinside == false) {
        stkey.style.opacity = 0;
      }
      if (e.repeat) {
        metode1.classList.remove("keyanime");
      } else if (e.type == "touchmove") {
        metode1.classList.remove("keyanime");
      } 
    }, 400),
  );

  if (metode2) {
    metode2.currentTime = 0;
    metode2.play();
  }
  keynote = metode1.getAttribute("data-note");
  drapdown.innerHTML = keynote;
}

keys.addEventListener("mouseenter", function(e) {
    ismuseinside = true;
    if(ismuseinside) {
        span.forEach(spanElement => {
            spanElement.style.opacity = 1;
        });
    }
})
keys.addEventListener("mouseleave", function(e) {
  ismuseinside = false;
    span.forEach(spanElement => {
        spanElement.style.opacity = 0;
    })
})

let lastkey = new Map();
keys.addEventListener(
  "touchstart",
  function (e) {
    touchPad(e, true);
  },
  { passive: false },
);

keys.addEventListener(
  "touchmove",
  function (e) {
    touchPad(e, false);
  },
  { passive: false },
);

lastTouchkey = new Map();
keys.addEventListener("touchend", function (e) {
  for (let touch of e.changedTouches) {
    let keys = lastkey.get(touch.identifier);

    if (keys) {
      keys.classList.remove("keyanime");
    }
  }
  lastkey.delete(touch.identifier);
  lastTouchkey.delete(touch.identifier);
});

function touchPad(e, isstart) {
  let touch = e.changedTouches[0];
  let key = document.elementFromPoint(touch.clientX, touch.clientY);
  let previouskey = lastTouchkey.get(touch.identifier);
  if (key) {
    key = key.closest(".key");
  }
  if (!key) return;
  if (isstart) {
    previouskey = key;
    lastTouchkey.set(touch.identifier, key);
    lastkey.set(touch.identifier, key);
  } else {
    if (key == previouskey) return;
    if (previouskey) {
      previouskey.classList.remove("keyanime");
    }
    previouskey = key;
    lastTouchkey.set(touch.identifier, key);
    lastkey.set(touch.identifier, key);
  }
  let index = [...keym].indexOf(key);
  let keycode = key;
  let audiocode = lop2[index];
  org(keycode, audiocode, e);
}

span.forEach(function (item, index) {
  item.style = `transition-delay: ${index * 20}ms;`;
});

let btn = document.querySelector(".send");
let message = document.querySelector(".start-play-piano");
let overlay = document.querySelector(".overlay");

window.addEventListener("load", function () {
  message.style = "transform: scale(1);";
});

btn.addEventListener("click", function () {
  isMs = true;
  overlay.style.display = "none";
  message.style.display = "none";
});
