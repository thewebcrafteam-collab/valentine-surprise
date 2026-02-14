const board = document.getElementById("gameBoard");

/* 20 CARDS DATA */
const cardsData = [
  "❤️","❤️",
  "😘","😘",
  "🌹","🌹",
  "🍫","🍫",
  "💑","💑",
  "🎁","🎁",
  "💍","💍",
  "🌸","🌸",
  "💖","💖",
  "🧸","🧸"
];

/* SHUFFLE */
cardsData.sort(() => 0.5 - Math.random());

/* CREATE CARDS */
cardsData.forEach(symbol => {

  const card = document.createElement("div");
  card.classList.add("card");

  card.innerText = "?";

  card.addEventListener("click", () => {
    card.innerText = symbol;
  });

  board.appendChild(card);

});
