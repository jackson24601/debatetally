const STORAGE_KEY = "debate-round-scores";
const DEFAULT_SCORES = {
  team1: 0,
  team2: 0,
};

const scoreOutputs = {
  team1: document.querySelector("#team1-score"),
  team2: document.querySelector("#team2-score"),
};
const statusMessage = document.querySelector("#status-message");

let scores = loadScores();

function loadScores() {
  try {
    const savedScores = JSON.parse(localStorage.getItem(STORAGE_KEY));

    if (
      savedScores &&
      Number.isFinite(savedScores.team1) &&
      Number.isFinite(savedScores.team2)
    ) {
      return savedScores;
    }
  } catch (error) {
    // Ignore invalid saved data and start a fresh round.
  }

  return { ...DEFAULT_SCORES };
}

function saveScores() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
}

function renderScores() {
  scoreOutputs.team1.value = scores.team1;
  scoreOutputs.team1.textContent = scores.team1;
  scoreOutputs.team2.value = scores.team2;
  scoreOutputs.team2.textContent = scores.team2;
}

function updateScore(team, delta) {
  if (!Object.hasOwn(scores, team)) {
    return;
  }

  scores = {
    ...scores,
    [team]: scores[team] + delta,
  };
  saveScores();
  renderScores();
  statusMessage.textContent = `${team === "team1" ? "Team 1" : "Team 2"} ${
    delta > 0 ? "gained" : "lost"
  } ${Math.abs(delta)} point${Math.abs(delta) === 1 ? "" : "s"}.`;
}

document.querySelectorAll(".score-button").forEach((button) => {
  button.addEventListener("click", () => {
    updateScore(button.dataset.team, Number(button.dataset.delta));
  });
});

document.querySelector("#reset-button").addEventListener("click", () => {
  scores = { ...DEFAULT_SCORES };
  saveScores();
  renderScores();
  statusMessage.textContent = "Scores reset for a new round.";
});

renderScores();
