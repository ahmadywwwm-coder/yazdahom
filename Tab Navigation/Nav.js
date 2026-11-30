let items = document.querySelectorAll(".cd-nav ul li a");
items.forEach((item) => {
  item.addEventListener("click", function (e) {
    e.preventDefault();

    document.querySelector(".cd-nav ul li a.selector").classList.remove("selector");
    this.classList.add("selector");

    let contentBox = this.getAttribute("data-content");
    localStorage.setItem("tab", contentBox);
   
    document.querySelector(".content ul li.selector").classList.remove("selector");
    let box =  document.querySelector(`.content ul li[data-content="${contentBox}"]`);
    box.classList.add("selector");
  });
});



let savedTab = localStorage.getItem("tab") || "We";
let savedLink = document.querySelector(`.cd-nav a[data-content="${savedTab}"]`);
let savedBox = document.querySelector(`.content li[data-content="${savedTab}"]`);

savedLink?.classList.add("selector");
savedBox?.classList.add("selector");

