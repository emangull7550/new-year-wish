
const passwordForm = document.getElementById("passwordForm");
const passwordInput = document.getElementById("passwordInput");
const errorMessage = document.getElementById("errorMessage");
const fallingLayer = document.getElementById("fallingLayer");

let currentLetter = 0;
let floatingStarted = false;

const letters = [
  `As 2027 begins, I hope it brings you countless reasons to smile.

May every new day bring happiness, peace, and beautiful opportunities. 💗`,

  `A new year means new memories and fresh beginnings.

May your dreams get closer and your days become brighter. ✨`,

  `Wishing you a beautiful year filled with happiness, laughter and wonderful moments.

Happy New Year 2027! 💕`
];

function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById(screenId).classList.add("active");
}

// CONTINUOUS FALLING I LOVE YOU

function createFloatingColumn(position) {
  const column = document.createElement("div");
  column.className = "floating-column";

  column.style.left = position + "%";
  column.style.width = "5%";

  const track = document.createElement("div");
  track.className = "stream-track";

  const repeatedText = `
    I<br>L<br>O<br>V<br>E<br>Y<br>O<br>U
  `.repeat(8);

  const firstCopy = document.createElement("div");
  firstCopy.className = "stream-copy";
  firstCopy.innerHTML = repeatedText;

  const secondCopy = document.createElement("div");
  secondCopy.className = "stream-copy";
  secondCopy.innerHTML = repeatedText;

  track.appendChild(firstCopy);
  track.appendChild(secondCopy);

  const duration = 18 + Math.random() * 8;

  track.style.animationDuration = duration + "s";
  track.style.animationDelay = -(Math.random() * duration) + "s";

  column.appendChild(track);
  fallingLayer.appendChild(column);
}

function startFloatingWords() {
  if (floatingStarted) return;

  floatingStarted = true;

  const columns = 15;

  for (let i = 0; i < columns; i++) {
    const position = i * (100 / columns) + Math.random() * 2;

    createFloatingColumn(position);
  }
}

// TYPEWRITER

function typeText(element, text, speed, callback) {
  let index = 0;
  element.textContent = "";

  function typeNext() {
    if (index < text.length) {
      element.textContent += text.charAt(index);
      index++;
      setTimeout(typeNext, speed);
    } else if (callback) {
      callback();
    }
  }

  typeNext();
}

// PASSWORD CHECK

passwordForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const enteredPassword = passwordInput.value.trim();

  if (enteredPassword === "2027") {
    errorMessage.textContent = "";

    startFloatingWords();
    showScreen("newYearScreen");

    setTimeout(() => {
      showScreen("specialScreen");

      typeText(
        document.getElementById("specialText"),
        "Mera Bacha 💗",
        120,
        () => {
          setTimeout(() => {
            showScreen("letterScreen");
            showLetter(0);
          }, 2000);
        }
      );

    }, 3500);

  } else {
    errorMessage.textContent = "Incorrect password! Try again 💗";
    passwordInput.value = "";
  }
});

// LETTERS

function showLetter(index) {
  currentLetter = index;

  const letterText = document.getElementById("letterText");
  const nextButton = document.getElementById("nextLetter");

  nextButton.classList.add("hidden");

  typeText(letterText, letters[index], 35, () => {

    nextButton.textContent =
      index < letters.length - 1
        ? "Read Another Wish 💗"
        : "Final Surprise ✨";

    nextButton.classList.remove("hidden");
  });
}

document.getElementById("nextLetter").addEventListener("click", function() {

  if (currentLetter < letters.length - 1) {
    showLetter(currentLetter + 1);
  } else {
    showScreen("finalScreen");
  }

});
