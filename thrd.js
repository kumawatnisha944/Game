const cards = document.querySelectorAll(".box");
const newGameBtn = document.querySelector("#new-btn");
const msgContainer = document.querySelector(".msg-container");
const msg = document.querySelector("#msg");

let firstCard=null;
let secondCard=null;
let lockBoard=false;
let matchedPairs=0;

// 6 types of emojis (you can use images too)
let cardValues = ["🍎", "🍌", "🍇", "🍓", "🍍", "🥝"];
let gameValues=[...cardValues,...cardValues];

// Shuffle cards
function shuffle() {
    for (let i = gameValues.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [gameValues[i], gameValues[j]] = [gameValues[j], gameValues[i]];
    }
}

// Initialize game
function initGame() {
    shuffle();
    matchedPairs = 0;
    msgContainer.classList.add("hide");
    firstCard = null;
    secondCard = null;
    lockBoard = false;

    cards.forEach((card, index) => {
        card.innerText = "";
        card.disabled = false;
        card.dataset.value = gameValues[index];
    });
}

initGame();

// Flip card
window.flipCard = function (card) {
    if (lockBoard || card.innerText !== "") return;

    card.innerText = card.dataset.value;

    if (!firstCard) {
        firstCard = card;
    } else {
        secondCard = card;
        lockBoard = true;

        if (firstCard.dataset.value === secondCard.dataset.value) {
            // Match found
            firstCard.disabled = true;
            secondCard.disabled = true;
            matchedPairs++;
            resetCards();

            if (matchedPairs === cardValues.length) {
                // Game won
                msgContainer.classList.remove("hide");
                msg.innerText = "🎉 You Win!";
            }
        } else {
            // Not matched, flip back
            setTimeout(() => {
                firstCard.innerText = "";
                secondCard.innerText = "";
                resetCards();
            }, 1000);
        }
    }
};

// Reset selected cards
function resetCards() {
    firstCard = null;
    secondCard = null;
    lockBoard = false;
}

// New game button
newGameBtn.addEventListener("click", initGame);
