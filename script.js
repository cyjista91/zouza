const options = [
    "bawię się jak nigdy",
    "śpię jak nigdy",
    "jak nigdy jeszcze coś innego"
];

const resultDiv = document.getElementById("result");
const drawButton = document.getElementById("draw");
const tryAgainButton = document.getElementById("try-again");

function drawOption() {
    const randomIndex = Math.floor(Math.random() * options.length);
    resultDiv.textContent = options[randomIndex];
}

drawButton.addEventListener("click", drawOption);
tryAgainButton.addEventListener("click", drawOption);
