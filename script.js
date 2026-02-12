let arthurScore = 0;
let dutchScore = 0;
let micahScore = 0;
let sadieScore = 0;

let questionNumber = 1;

function nextQuestion() {
  document.getElementById("start-screen").style.display = "none";

  document.getElementById("question-screen").className = "";

  let title = document.getElementById("q-text");
  let buttons = document.getElementById("q-options");

  if (questionNumber === 1) {
    title.innerText = "Favorite animal...";

    buttons.innerHTML = `
            <button class="option-btn" onclick="clickedArthur()">Coyote</button>
            <button class="option-btn" onclick="clickedDutch()">Arabian Horse</button>
            <button class="option-btn" onclick="clickedMicah()">Rat</button>
            <button class="option-btn" onclick="clickedSadie()">German Shepherd</button>
        `;
  } else if (questionNumber === 2) {
    title.innerText = "Pick a celebrity";

    buttons.innerHTML = `
            <button class="option-btn" onclick="clickedArthur()">James Hetfield</button>
            <button class="option-btn" onclick="clickedDutch()">Ronald Reagan</button>
            <button class="option-btn" onclick="clickedMicah()">Jake Paul</button>
            <button class="option-btn" onclick="clickedSadie()">Sydney Sweeney</button>
        `;
  } else {
    showResult();
  }
}

function clickedArthur() {
  arthurScore = arthurScore + 1;
  questionNumber = questionNumber + 1;
  nextQuestion();
}

function clickedDutch() {
  dutchScore = dutchScore + 1;
  questionNumber = questionNumber + 1;
  nextQuestion();
}

function clickedMicah() {
  micahScore = micahScore + 1;
  questionNumber = questionNumber + 1;
  nextQuestion();
}

function clickedSadie() {
  sadieScore = sadieScore + 1;
  questionNumber = questionNumber + 1;
  nextQuestion();
}

function showResult() {
  document.getElementById("question-screen").style.display = "none";

  document.getElementById("result-screen").className = "";

  let winner = "";

  if (
    arthurScore >= dutchScore &&
    arthurScore >= micahScore &&
    arthurScore >= sadieScore
  ) 
  {
    winner = "Arthur";
  } else if (
    dutchScore >= arthurScore &&
    dutchScore >= micahScore &&
    dutchScore >= sadieScore
  ) 
  {
    winner = "Dutch";
  } else if (
    micahScore >= arthurScore &&
    micahScore >= dutchScore &&
    micahScore >= sadieScore
  ) 
  {
    winner = "Micah";
  } else {
    winner = "Sadie";
  }

  document.getElementById("res-name").innerText = winner;

  if (winner === "Arthur") {
    document.getElementById("res-desc").innerText =
      "One real SOB. Loyal and tough.";
    document.getElementById("res-img").src = "images/arthurquiz.png";
  } else if (winner === "Dutch") {
    document.getElementById("res-desc").innerText = "You have a plan. Right?";
    document.getElementById("res-img").src = "images/dutchquiz.png";
  } else if (winner === "Micah") {
    document.getElementById("res-desc").innerText =
      "I'm so sorry for the person you chose to be";
    document.getElementById("res-img").src = "images/micahquiz.png";
  } else {
    document.getElementById("res-desc").innerText = "Dayum";
    document.getElementById("res-img").src = "images/sadiequiz.png";
  }
}
