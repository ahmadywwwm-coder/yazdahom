(function (window) {
  let definelibery = () => ({
    init: function (galery) {
      let container = document.querySelector(galery);
      if (!container) {
        console.error(`this is a not elment ${galery} exits`);
        return;
      }

      let firstImage = container.querySelector(".imag-gallery");
      let zoomGalery = container.querySelector(".zoom-imag-sidbar");
      if (!firstImage) {
        console.error("elemnt is not imag-gallery class exits");
        return;
      }
      if (!zoomGalery) {
        console.error("elemnt is not zoom-imag-sidbar class exits");
        return;
      }
      zoomGalery.style.backgroundImage = `url(${firstImage.src})`;

      container.addEventListener("click", function (event) {
        if (event.target.classList.contains("imag-gallery")) {
          zoomGalery.style.backgroundImage = `url(${event.target.src})`;
        }
      });
      let presntZoomImag = 250;
      zoomGalery.addEventListener("mouseenter", function () {
        this.style.backgroundSize = `${presntZoomImag}%`;
      });
      
      zoomGalery.addEventListener("mousemove", function (e) {
        let dimantion = this.getBoundingClientRect();
        let x = e.clientX - dimantion.left;
        let y = e.clientY - dimantion.top;

        x = Math.round(100/(dimantion.width / x));
        y = Math.round(100/(dimantion.height / y));
        this.style.backgroundPosition = `${x}% ${y}%`;
      });

       zoomGalery.addEventListener("mouseleave", function () {
        this.style.backgroundSize = "100% 100%";
        this.style.backgroundPosition = "center";
      });
    },
  });
  if (typeof zoomGalery === "undefined") {
    window.zoomGalery = definelibery();
  } else {
    console.log("libery is not defind");
  }
})(window);
