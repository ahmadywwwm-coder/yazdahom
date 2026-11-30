class draggble {
  constructor(option) {
    this.setuplist(option);
    this.list = option.list;
    if(option.list) this.update = option.update;
    for (let lisnerDrag of option.el.children) {
      this.addDraghandler(lisnerDrag);
    }
  }
  setuplist(option) {
    let { list, el: element, template } = option;
    if (!list) throw Error("the list is not exits");
    if (!element) throw Error("the element is not exits");
    if (!Array.isArray(list)) throw Error("the list is not an Array");
    if (!template) throw Error("the tamplat is not exits");
    if (typeof template !== "function")
      throw Error("the tamplat is not a function");
    list.forEach((item) => (element.innerHTML += template(item)));
  }

  addDraghandler(element) {
    element.setAttribute("draggable", true);

    element.addEventListener("dragstart", this.handlerdragStart.bind(this));
    element.addEventListener("dragenter", this.handlerdragEnter.bind(this));
    element.addEventListener("dragover", this.handlerdragOver.bind(this));
    element.addEventListener("dragleave", this.handlerdragleave.bind(this));
    element.addEventListener("drop", this.handlerdragDrop.bind(this));
    element.addEventListener("dragend", this.handlerdragEnd.bind(this));
  }
  handlerdragStart(e) {
    this.setdragEl = e.target;
    e.dataTransfer.setData("text/html", e.target.outerHTML);

    e.target.classList.add("dragel");
  }
  handlerdragEnter(e) {
    e.target.classList.add("Dragenter");
  }
  handlerdragOver(e) {
    if (e.preventDefault) e.preventDefault();
    e.target.classList.add("drag");
  }
  handlerdragleave(e) {
    e.target.classList.remove("Dragenter");
    e.target.classList.remove("drag");
  }
  handlerdragDrop(e) {
    e.target.classList.remove("Dragenter");
    e.target.classList.remove("drag");
    let target = e.target.closest(".list-item");
    if (this.setdragEl != target) {
      target.parentNode.removeChild(this.setdragEl);
      let drahtml = e.dataTransfer.getData("text/html");
      target.insertAdjacentHTML("beforebegin", drahtml);
      this.addDraghandler(target.previousSibling);
    }
  }
  handlerdragEnd(e) {
    let newlist = [];
    e.target.classList.remove("dragel");
    list.querySelectorAll(".list-item").forEach(elm => newlist.push(this.list.find(item => item.id == elm.id)));
    this.update(newlist);
  }
}
