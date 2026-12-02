 const WORDS = [
            "ELEPHANT", "GIRAFFE", "PENGUIN", "DOLPHIN", "CHEETAH",
            "KANGAROO", "FLAMINGO", "OCTOPUS", "HEDGEHOG", "CROCODILE",
            "TIGER", "ZEBRA", "LEOPARD", "PANTHER", "GORILLA",
            "MONKEY", "RABBIT", "HAMSTER", "SQUIRREL", "RACCOON",
            "OSTRICH", "PEACOCK", "PELICAN", "SPARROW", "TORTOISE",
            "IGUANA", "PLATYPUS", "WALRUS", "BUFFALO", "ANTELOPE"
        ];

        let index = 0;
        let rescrambles = 3;
        let skips = 3;
        let reverseOrder = false;

        const progressText = document.getElementById("progressText");
        const lettersRow = document.getElementById("lettersRow");
        const guessForm = document.getElementById("guessForm");
        const guessInput = document.getElementById("guessInput");
        const rescrambleBtn = document.getElementById("rescrambleBtn");
        const skipBtn = document.getElementById("skipBtn");
        const playAgainBtn = document.getElementById("playAgainBtn");
        const messageEl = document.getElementById("message");

        function showWord() {
            if (index >= WORDS.length) {
                progressText.textContent = "Finished";
                lettersRow.innerHTML = "";
                guessForm.style.display = "none";
                playAgainBtn.style.display = "block";
                messageEl.textContent = "All 30 words completed!";
                messageEl.className = "message success";
                return;
            }

            const currentWord = WORDS[index];
            let scrambled = "";

            if (reverseOrder === false) {
                for (let i = 0; i < currentWord.length; i += 2) {
                    scrambled += currentWord[i];
                }
                for (let i = 1; i < currentWord.length; i += 2) {
                    scrambled += currentWord[i];
                }
            } else {
                for (let i = currentWord.length - 1; i >= 0; i--) {
                    scrambled += currentWord[i];
                }
            }

            let tilesHTML = "";
            for (let i = 0; i < scrambled.length; i++) {
                tilesHTML += '<div class="tile">' + scrambled[i] + '</div>';
            }

            progressText.textContent = "Word " + (index + 1) + " of " + WORDS.length;
            lettersRow.innerHTML = tilesHTML;
            guessInput.value = "";
            messageEl.textContent = "";
            guessInput.focus();
        }

        guessForm.addEventListener("submit", function (event) {
            event.preventDefault();
            const guess = guessInput.value.trim().toUpperCase();

            if (guess === WORDS[index]) {
                let solvedHTML = "";
                for (let i = 0; i < WORDS[index].length; i++) {
                    solvedHTML += '<div class="tile solved">' + WORDS[index][i] + '</div>';
                }
                lettersRow.innerHTML = solvedHTML;

                messageEl.textContent = "Correct!";
                messageEl.className = "message success";
                index++;
                reverseOrder = false;
                setTimeout(showWord, 700);
            } else {
                messageEl.textContent = "Try again!";
                messageEl.className = "message error";
            }
        });

        rescrambleBtn.addEventListener("click", function () {
            if (rescrambles > 0) {
                rescrambles--;
                rescrambleBtn.textContent = "Re-scramble (" + rescrambles + " left)";
                if (rescrambles === 0) {
                    rescrambleBtn.disabled = true;
                }
                reverseOrder = !reverseOrder;
                showWord();
            }
        });

        skipBtn.addEventListener("click", function () {
            if (skips > 0) {
                skips--;
                skipBtn.textContent = "Skip (" + skips + " left)";
                if (skips === 0) {
                    skipBtn.disabled = true;
                }
                index++;
                reverseOrder = false;
                showWord();
            }
        });

         playAgainBtn.addEventListener("click", function () {
            index = 0;
            rescrambles = 3;
            skips = 3;
            reverseOrder = false;
            rescrambleBtn.textContent = "Re-scramble (3 left)";
            skipBtn.textContent = "Skip (3 left)";
            rescrambleBtn.disabled = false;
            skipBtn.disabled = false;
            guessForm.style.display = "flex";
            playAgainBtn.style.display = "none";
            showWord();
        });

        showWord();