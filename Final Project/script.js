let clickCount = 0;
const rollBtn = document.getElementById("roll-btn");
const results = document.getElementById("results");
const messageText = document.getElementById("message");
const loopInterval = setInterval(() => {
const randomNum = Math.floor(Math.random() * 20) + 1;
    results.textContent = randomNum;
  }, 50);


rollBtn.addEventListener("click", () => {
    clickCount++;
    const roll = Math.floor(Math.random() * 20) + 1;
    clearInterval(loopInterval);
    results.textContent = roll;
    messageText.textContent = '';
    if (roll === 1) {
    messageText.textContent = "Critical Fail";
} else if (roll === 20) {
    messageText.textContent = "Critical Success!";
} else if (roll < 15) {
    messageText.textContent = "Not a great roll...";
} else if (roll > 15) {
    messageText.textContent = "Great Roll!";
} else if (roll === 15) {
    messageText.textContent = "Average Roll! Good Job!"
};
    if (clickCount === 2) {
        window.location.reload();
}

});