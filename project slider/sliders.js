class slider {
  slidIndex = 1;
  constructor(option) {
    this.option = option;
    this.intialStuff();
    this.cratednextAndprve();
    this.cratedDots();
    this.showslider(1);
    this.setInterval();
  }

  intialStuff() {
    let { el: ElementSlider, suslider, auto } = this.option;
    if (!ElementSlider) throw Error("slider elment is not exits");
    Number.isInteger(auto) ? (this.auto = auto) : (this.auto = 0);
    this.sliders = [...ElementSlider.children].filter((elm) =>
      elm.classList.contains(suslider),
    );
  }

  cratednextAndprve() {
    let { el: ElementSlider } = this.option;
    ElementSlider.insertAdjacentHTML(
      "beforeend",
      `
         <a class="next">&#10097<a>
         <a class="prev">&#10096<a>
         `,
    );
    ElementSlider.querySelector(".next").addEventListener("click", () =>
      this.incrementSlide((this.slidIndex -= 1)),
    );
    ElementSlider.querySelector(".prev").addEventListener("click", () =>
      this.decrementSlide((this.slidIndex += 1)),
    );
  }

  incrementSlide = (n) => {
    this.showslider(n);
     this.clarIntarval();
  };
  decrementSlide = (n) => {
    this.showslider(n);
     this.clarIntarval();
  };
  currentslide = (n) => this.showslider((this.slidIndex = n));

  cratedDots() {
    let { el: ElementSlider } = this.option;
    let dotElement = [...this.sliders].map(
      (slider, index) => `<span class= "dot" data-slide="${index + 1}"></span>`,
    );

    let dots = document.createElement("div");
    dots.classList.add("dots");
    dots.innerHTML = `${dotElement.join("")}`;
    ElementSlider.append(dots);
    this.dots = dots.querySelectorAll(".dot");
    this.dots.forEach((dot) =>
      dot.addEventListener("click", (e) =>
        this.currentslide(parseInt(e.target.dataset.slide)),
      ),
    );
  }
  showslider(number) {
    let { el: ElementSlider, suslider, currentSlider } = this.option;

    if (number > this.sliders.length) this.slidIndex = 1;
    if (number < 1) this.slidIndex = this.sliders.length;
    ElementSlider.querySelector(`.${suslider}.active`).classList.remove(
     "active", "anime"
    );
    this.dots.forEach((dot) => dot.classList.remove("active"));
    this.sliders[this.slidIndex - 1].classList.add("active","anime");
    this.dots[this.slidIndex - 1].classList.add("active");
  }

  setInterval() {
    if (this.auto !== 0) {
      this.IntarvalID = setInterval(
        () => this.showslider((this.slidIndex += 1)),
        this.auto,
      );
    }
  }
  clarIntarval() {
    clearInterval(this.IntarvalID);
    this.setInterval();
  }
}
