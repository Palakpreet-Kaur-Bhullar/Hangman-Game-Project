let word = faker.animal.type().split("");
console.log(word)
let empty = [];
for(let i in word){
    empty.push("_");
}
let storage = [];
let input = document.getElementById("input");
let btnElement = document.getElementById("button");
let wordDisplay = document.getElementById("display");
let livesCount = document.getElementById("livesCount");
let lives = 5;
livesCount.textContent = lives;
wordDisplay.textContent = empty.join(" ");


const handleClick = () => {
  let userguess = input.value;
  let flag = false;

  if (storage.includes(userguess)) {
    alert(`Duplicate case: Try guessing another letter`);
    return;
  } else {
    storage.push(userguess);
  }
  for (let i in word) {
    if (userguess === word[i]) {
      empty[i] = word[i];
      flag = true;
    }
  }
  if (!empty.includes("_")) {
    alert("Congratulations!! You won the Game");
  }
  wordDisplay.textContent = empty.join("  ");
  if (!flag) {
    lives--;
  }
  livesCount.textContent = lives;
  if (lives == 0) {
    alert(`You have lost the game!!`);
    return;
  }
};

btnElement.addEventListener("click", handleClick);
input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    handleClick();
  }
});
