"use strict";
console.log("Hello, World!");
/*const game = document.querySelector(".message").textContent="🥇🍃🍷❄️⛄Correct Number!";
const number = document.querySelector(".number").textContent=Math.trunc(Math.random()*20)+1;
let score = document.querySelector(".score").textContent=20;
const guess = document.querySelector(".guess").value=23;*/

const displayMessage = function (message) {
    document.querySelector(".message").textContent = message;
};
let secretNumber = Math.trunc(Math.random() * 5) + 1;
let score = 20;
let highscore = 0;



document.querySelector(".check").addEventListener("click", function () {
  const guess = Number(document.querySelector(".guess").value);
  console.log(guess, typeof guess);
  if (!guess) {
    displayMessage("⛔ No number!");
  } else if (guess === secretNumber) {
    displayMessage("🥳 Correct Number!");
    document.querySelector("body").style.backgroundColor = "#60b347";
    document.querySelector(".number").textContent= secretNumber;
    document.querySelector(".number").style.width = "30rem";
    if (score>highscore){
        highscore=score
        document.querySelector('.highscore').textContent=highscore
    }
  }else if (guess !== secretNumber) {
    if (score > 1) {
      displayMessage(guess > secretNumber ? "📈 Too high!" : "📉 Too low!" );
        score--;
        document.querySelector(".score").textContent = score;
    } else {
      displayMessage("💥 You lost the game!");
      document.querySelector(".score").textContent = 0;
    }
    }
   else if (guess > secretNumber) {
    if (score > highscore) {
      displayMessage("📈 Too high!");
      highscore === score;
      document.querySelector(".highscore").textContent = highscore;
    } else {
      displayMessage("💥 You lost the game!");
      document.querySelector(".score").textContent = 0;
    }
    
  }
  else if (guess < secretNumber) {
    if (score > 1) {
      displayMessage("📉 Too low!");
      score--;
      document.querySelector(".score").textContent = score;
    } else {
      displayMessage("💥 You lost the game!");
      document.querySelector(".score").textContent = 0;
    }
  }
});

document.querySelector(".again").addEventListener("click", function () {
  score = 20;
  secretNumber = Math.trunc(Math.random() * 5) + 1;
    displayMessage("Start guessing...");
    document.querySelector(".score").textContent = score;
    document.querySelector(".number").textContent = "?";
    document.querySelector(".guess").value = "";
    document.querySelector("body").style.backgroundColor = "#222";
    document.querySelector(".number").style.width = "15rem";
});



