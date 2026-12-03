const today = new Date();
const day = today.getDay();

const dailyMessage = document.getElementById("daily-message");

if (day === 0) {
  dailyMessage.textContent = "Happy Sunday!";
} else if (day === 1) {
  dailyMessage.textContent = "Happy Monday!";
} else if (day === 2) {
  dailyMessage.textContent = "Happy Tuesday!";
} else if (day === 3) {
  dailyMessage.textContent = "Happy Wednesday!";
} else if (day === 4) {
  dailyMessage.textContent = "Happy Thursday!";
} else if (day === 5) {
  dailyMessage.textContent = "Happy Friday!";
} else {
  dailyMessage.textContent = "Happy Saturday!";
}

const logo = document.getElementById("portfolio-logo");

if (day === 2 || day === 4) {
  logo.style.fill = "orange";
}