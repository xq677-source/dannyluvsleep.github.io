const colorButton = document.querySelector("#colorMode");

function switchColors() {
    document.body.classList.toggle("light-mode");
}

colorButton.addEventListener("click", switchColors);