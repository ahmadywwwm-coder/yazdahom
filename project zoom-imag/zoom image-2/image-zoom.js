(function (window) {
  definelibery = () => ({
    init: function (galery) {
      let image = document.querySelector(galery);
      if (!image) {
        console.error("image element is not difinde");
        return;
      }

      let container, zoomResult, zoomelens;
      image.addEventListener("mouseenter", function (e) {
        let imageBox = image.getBoundingClientRect();

        container = document.createElement("div");
        container.classList.add("zoom-image");
        container.style.width = `${imageBox.width}px`;
        container.style.height = `${imageBox.height}px`;
        container.style.position = "absolute";
        container.style.top = `${imageBox.y + window.pageYOffset}px`;
        container.style.left = `${imageBox.x + window.pageXOffset}px`;

        let body = document.querySelector("body");
        body.insertAdjacentElement("beforeend", container);

        zoomelens = document.createElement("div");
        zoomelens.classList.add("zoom-imagLens");

        zoomResult = document.createElement("div");
        zoomResult.classList.add("zoom-image-result");

        container.insertAdjacentElement("beforeend", zoomResult);
        container.insertAdjacentElement("beforeend", zoomelens);
        console.log(imageBox)
        zoomResult.style.top =`${imageBox.bottom}px`
        zoomResult.style.backgroundImage = `url(${image.src})`;
        let cx = zoomResult.offsetWidth / zoomelens.offsetWidth;
        let cy = zoomResult.offsetHeight / zoomelens.offsetHeight;
      
        zoomResult.style.backgroundSize = `${image.width * cx}px ${image.height * cy}px`;

        container.addEventListener("mousemove", function (e) {

          let x = e.clientX - imageBox.x;
          let y = e.clientY + window.pageYOffset - imageBox.top;

          x = x - zoomelens.offsetWidth / 2;
          y = y - zoomelens.offsetHeight / 2;

          if (x < 0) x = 0;
          if (x > imageBox.width - zoomelens.offsetWidth) {
            x = imageBox.width - zoomelens.offsetWidth;
          }

          if (y < 0) y = 0;
          if (y > imageBox.height - zoomelens.offsetHeight) {
            y = imageBox.height - zoomelens.offsetHeight;
          }
          zoomResult.style.backgroundPosition = `-${x * cx}px -${y * cy}px`
         
          zoomelens.style.left = `${x}px`;
          zoomelens.style.top = `${y}px`;
        });
         container.addEventListener("mouseleave" , function() {
          this.remove();
          zoomResult.remove();
        });
      });
    },
  });
  window.zoomGalery = definelibery();
})(window);
