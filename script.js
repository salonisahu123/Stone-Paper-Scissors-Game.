const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScoreElem = document.querySelector("#user-score");
const compScoreElem = document.querySelector("#computer-score");

let userScore = 0;
let compScore = 0;

// Function to generate computer choice
const genCompChoice = () => {
  const options = ["stone", "paper", "scissor"];
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

// Function to determine winner
const playGame = (userChoice) => {
  const compChoice = genCompChoice();

  if (userChoice === compChoice) {
    drawGame(userChoice, compChoice);
  } else {
    let userWin = true;
    if (userChoice === "stone") {
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      userWin = compChoice === "scissor" ? false : true;
    } else {
      userWin = compChoice === "stone" ? false : true;
    }
    showWinner(userWin, userChoice, compChoice);
  }
};

// Function for draw
const drawGame = (userChoice, compChoice) => {
  msg.innerText = `It's a draw! You both chose ${userChoice.toUpperCase()}.`;
  msg.classList.remove("win", "lose");
};

// Function to show winner
const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    userScoreElem.innerText = userScore;
    msg.innerText = `You win! ${userChoice.toUpperCase()} beats ${compChoice.toUpperCase()}.`;
    msg.classList.add("win");
    msg.classList.remove("lose");
  } else {
    compScore++;
    compScoreElem.innerText = compScore;
    msg.innerText = `You lose! ${compChoice.toUpperCase()} beats ${userChoice.toUpperCase()}.`;
    msg.classList.add("lose");
    msg.classList.remove("win");
  }
};

// Add event listeners
choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});
