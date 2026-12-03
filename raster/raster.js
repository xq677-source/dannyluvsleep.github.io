const image = document.querySelector(".foreground");

image.style.position = "fixed";
image.style.inset = "auto";
image.style.transform = "none";

const maxX = Math.max(0, window.innerWidth - image.offsetWidth);
const maxY = Math.max(0, window.innerHeight - image.offsetHeight);

image.style.left = Math.random() * maxX + "px";
image.style.top = Math.random() * maxY + "px";