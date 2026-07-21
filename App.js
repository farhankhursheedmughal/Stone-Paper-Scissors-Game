let navbar = document.querySelector(".navbar");
let choices = document.querySelectorAll(".choices");
let choice = document.querySelectorAll(".choice");
let paper = document.querySelector("#paper");
let rock = document.querySelector("#rock");
let scissors = document.querySelector("#scissors");
let scoreCard = document.querySelector(".score-card");
let score = document.querySelectorAll(".score");
let userScorepara = document.querySelector("#user-score");
let comScorepara = document.querySelector("#com-score");
msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let userScore = 0;
let comScore = 0;

const drawGame = () => {
  msg.innerText = "Game Draw! Try Again";
};

ShowWinner = (userWin, userChoice, comChoice) => {
  if (userWin === true) {
    userScore++;
    userScorepara.innerText = userScore;
    msg.innerText = `You Won! Your ${userChoice} Beats his ${comChoice}`;
    msg.style.backgroundColor = "green";
  } else if (userWin === false) {
    comScore++;
    comScorepara.innerText = comScore++;
    msg.innerText = `You Lose! his ${comChoice} Beats your ${userChoice}`;
    msg.style.backgroundColor = "#8B0000";
  }
};
const playGame = (userChoice) => {
  const comChoice = genComChoice();


  if (userChoice === comChoice) {
    drawGame();
    return;
  } else {
    let userWin = true;
  }

  if (userChoice === "rock") {
    userWin = comChoice === "paper" ? false : true;
  } else if (userChoice == "paper") {
    userWin = comChoice === "scissors" ? false : true;
  } else if (userChoice === "scissors") {
    userWin = comChoice === "rock" ? false : true;
  }
  ShowWinner(userWin, userChoice, comChoice);
};

const genComChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

choice.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});
