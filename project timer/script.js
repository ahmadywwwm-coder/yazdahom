let inputbox = document.querySelector(".input-sarch");
let sarchTim = document.querySelector(".input");
let butonSarch = document.querySelector(".button");
let timing = document.querySelector(".timing");
let time = document.querySelector(".number");
let errormessage = document.querySelector(".errmessage");
let messageLoding = document.querySelector(".loading");
let messagesuccess = document.querySelector(".success");
let model = document.querySelector(".listModleTime");
let selectWrap = document.querySelector(".select-wrap");
let selectButton = document.querySelector(".select-button");
let selectOptions = document.querySelector(".select-options");
let secnd, orginalsecnd, secnd2, timerId;

selectButton.addEventListener("click", () => {
  const open = selectButton.getAttribute("aria-expanded") === "true";
  selectButton.setAttribute("aria-expanded", String(!open));
  selectOptions.hidden = open;
});

selectOptions.addEventListener("click", (event) => {
  const option = event.target.closest(".select-option");
  if (!option) return;

  model.value = option.dataset.value;
  selectButton.textContent = option.textContent;
  selectOptions.querySelectorAll(".select-option").forEach((item) => {
    item.classList.toggle("is-selected", item === option);
  });
  selectButton.setAttribute("aria-expanded", "false");
  selectOptions.hidden = true;
});

document.addEventListener("click", (event) => {
  if (!selectWrap.contains(event.target)) {
    selectButton.setAttribute("aria-expanded", "false");
    selectOptions.hidden = true;
  }
});
sarchTim.addEventListener("input", function () {
  if ((sarchTim.value !== '')) {
    messagesuccess.style.display = "none";
  }
});

butonSarch.addEventListener("click", function () {
  secnd = parseInt(sarchTim.value);
  if (isNaN(secnd)) return errorMessageIntarval({ show: true });
  classListcontent({ show: true });
  setConectList({ show: true });

  orginalsecnd = secnd;
  timerId = setInterval(() => {
    if (secnd <= 0 && model.value == "shomarshMachos") {
      endTimline({ show: true });
    } else if (secnd2 == orginalsecnd && model.value == "shomarnde") {
      endTimline({ show: true });
    }
    if (model.value == "shomarshMachos") {
      setTimlainModel({ show: true });
    } else {
      setTimlainModel({ show: false });
    }
  }, 1000);
});

let errorMessageIntarval = ({ show }) => {
  if (show) {
    errormessage.classList.add("active");
  }
};

let classListcontent = ({ show }) => {
  if (show) {
    messagesuccess.style.display = "none";
    selectWrap.classList.add("removecontent");
    timing.classList.add("active");
    inputbox.classList.add("removecontent");
  } else {
    selectWrap.classList.remove("removecontent");
    timing.classList.remove("active");
    inputbox.classList.remove("removecontent");
    messageLoding.style.display = "none";
  }
};

let setConectList = ({ show }) => {
  if (show) {
    if (model.value == "shomarshMachos") {
      secnd2 = time.textContent = secnd;
      timing.style.background = `conic-gradient(green 100% ,0, #f0f0f0 )`;
    } else {
      secnd2 = time.textContent = 0;
    }
    messageLoding.style.display = "block";
  } else {
    sarchTim.value = "";
    messageLoding.style.display = "none";
    messagesuccess.style.display = "block";
    timing.style.background = `conic-gradient(green 0% ,0, #f0f0f0 )`;
  }
};

setTimlainModel = ({ show }) => {
  if (show) {
    secnd -= 1;
    let parsent = Math.abs(((orginalsecnd - secnd) / orginalsecnd) * 100 - 100);
    time.textContent = secnd;
    timing.style.background = `conic-gradient(green 0% ${parsent}%,0, #f0f0f0 ${parsent}% 0%)`;
  } else {
    secnd2 += 1;
    if (secnd2 <= orginalsecnd) {
      let parsent = Math.abs(
        ((orginalsecnd - secnd2) / orginalsecnd) * 100 - 100,
      );
      time.textContent = secnd2;
      timing.style.background = `conic-gradient(green 0% ${parsent}%, #f0f0f0 ${parsent}% 100%)`;
    }
  }
};

endTimline = ({ show }) => {
  if (show) {
    classListcontent({ show: false });
    setConectList({ show: false });
    clearInterval(timerId);
    return;
  }
};
