const nextButton = document.querySelector("#nextStep");
const stepText = document.querySelector("#stepText");

function showFirstStep() {
    stepText.textContent = "Step 1: Gather the materials for your foxhole radio.";
}

nextButton.addEventListener("click", showFirstStep);

const largerButton = document.querySelector("#largerText");

function makeTextLarger() {
    stepText.style.fontSize = "1.5rem";
}

largerButton.addEventListener("click", makeTextLarger);