import "./style.css";

const joyButton = document.querySelector("#joy-button");
const joyCount = document.querySelector("#joy-count");
const joyMessage = document.querySelector("#joy-message");

const happyThoughts = [
  "You’re doing better than you think. Keep going! ✨",
  "Somewhere, a dog just found its favorite stick. 🐕",
  "Plot twist: you’re already someone’s favorite person. 💛",
  "Tiny steps still move you forward. You’ve got this! 🌱",
  "Reminder: taking a break is productive too. ☁️",
  "Your future self is cheering you on right now. 🎉",
];

let smiles = 0;
let previousThought = -1;

joyButton.addEventListener("click", () => {
  smiles += 1;
  joyCount.textContent = String(smiles);

  let nextThought = Math.floor(Math.random() * happyThoughts.length);
  if (happyThoughts.length > 1 && nextThought === previousThought) {
    nextThought = (nextThought + 1) % happyThoughts.length;
  }
  previousThought = nextThought;
  joyMessage.textContent = happyThoughts[nextThought];

  joyButton.classList.remove("is-bouncing");
  void joyButton.offsetWidth;
  joyButton.classList.add("is-bouncing");
});
