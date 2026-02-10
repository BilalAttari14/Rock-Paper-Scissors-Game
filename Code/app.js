let userScore = 0;
let compScore = 0;
//get score elements
let user_Score = document.querySelector("#user-score");
let comp_Score = document.querySelector("#comp-score");
//get choices and msg elements
const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

// Generate computer choice
const genCompChoice = () => {
  const compChoices = ["rock", "paper", "scissors"];
  const compChoiceidx = Math.floor(Math.random() * 3);
  return compChoices[compChoiceidx];
};

// for draw game
const drawGame = () => {
  // Show draw msg
  msg.innerText = "Game is draw! Try again.";
  msg.style.backgroundColor = "#534c5c";
};

// Show winner and update score
const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    //user score increase
    userScore++;
    user_Score.innerText = userScore;
    // Show winner msg
    msg.innerText = `You Win! Your ${userChoice} beats Computer's ${compChoice}`;
    msg.style.backgroundColor = "blue";
  } else {
    //comp score increase
    compScore++;
    comp_Score.innerText = compScore;
    // Show winner msg
    msg.innerText = `You Lose! Computer's ${compChoice} beats Your ${userChoice}`;
    msg.style.backgroundColor = "red";
  }
  // For change score color
  if (userScore > compScore) {
    // if user win color is blue
    user_Score.style.color = "blue";
    comp_Score.style.color = "red";
  } else if (compScore > userScore) {
    // if comp win color is red
    user_Score.style.color = "red";
    comp_Score.style.color = "blue";
  } else {
    // if draw color is back to default
    user_Score.style.color = "#71697a";
    comp_Score.style.color = "#71697a";
  }
};

// Play game
const playGame = (userChoice) => {
  // Computer generated choice
  let compChoice = genCompChoice();

  if (userChoice === compChoice) {
    // Game is draw
    drawGame();
  } else {
    // Win or lose Check
    let userWin = true;
    if (userChoice === "rock") {
      // if user choice rock comp lose
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      //if user choice paper comp lose
      userWin = compChoice === "scissors" ? false : true;
    } else {
      // if user choice scissors comp lose
      userWin = compChoice === "rock" ? false : true;
    }
    // Show winner
    showWinner(userWin, userChoice, compChoice);
  }
};
// Add event listeners to choices
choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    //push user choice to play game function
    playGame(userChoice);
  });
});
