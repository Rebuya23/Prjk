document.addEventListener("DOMContentLoaded", function () {

    // European flags array
    const flags = [
        { country: "germany", img: "https://flagcdn.com/w320/de.png" },
        { country: "france", img: "https://flagcdn.com/w320/fr.png" },
        { country: "italy", img: "https://flagcdn.com/w320/it.png" },
        { country: "switzerland", img: "https://flagcdn.com/w320/ch.png" },
        { country: "norway", img: "https://flagcdn.com/w320/no.png" },
        { country: "greece", img: "https://flagcdn.com/w320/gr.png" },
        { country: "belgium", img: "https://flagcdn.com/w320/be.png" },
        { country: "portugal", img: "https://flagcdn.com/w320/pt.png" },
        { country: "netherlands", img: "https://flagcdn.com/w320/nl.png" },
        { country: "austria", img: "https://flagcdn.com/w320/at.png" }
    ];

    let randomIndex = Math.floor(Math.random() * flags.length);
    let secretCountry = flags[randomIndex].country;
    let maxAttempts = 5;
    let attemptsLeft = maxAttempts;

    const flagImage = document.getElementById("flagImage");
    const input = document.getElementById("guessInput");
    const message = document.getElementById("message");
    const attemptsDisplay = document.getElementById("attempts");
    const submitBtn = document.getElementById("submitBtn");
    const restartBtn = document.getElementById("restartBtn");
    const hintBtn = document.getElementById("hintBtn");
    const hintText = document.getElementById("hint");

    // Show initial flag and hint
    flagImage.src = flags[randomIndex].img;
    hintText.textContent = "Hint: Starts with '" + secretCountry.charAt(0).toUpperCase() + "'";

    console.log("Answer:", secretCountry); // for testing

    // Guess button
    submitBtn.addEventListener("click", function () {
        let userGuess = input.value.trim().toLowerCase();

        if (attemptsLeft > 0) {

            if (userGuess === secretCountry) {
                message.textContent = "🎉 Correct! You guessed the country!";
                document.body.style.backgroundColor = "#b6fcb6";
                flagImage.style.filter = "blur(0px)";
                attemptsLeft = 0;
            } else {
                attemptsLeft--;
                attemptsDisplay.textContent = attemptsLeft;

                if (attemptsLeft > 0) {
                    message.textContent = "❌ Wrong answer. Try again!";
                } else {
                    message.textContent = "💀 Game over! The correct answer was " + secretCountry.toUpperCase();
                    document.body.style.backgroundColor = "#ffb3b3";
                    flagImage.style.filter = "blur(0px)"; // reveal flag
                }
            }
        }

        input.value = "";
    });

    // Restart button
    restartBtn.addEventListener("click", function () {
        randomIndex = Math.floor(Math.random() * flags.length);
        secretCountry = flags[randomIndex].country;

        flagImage.src = flags[randomIndex].img;
        flagImage.style.filter = "blur(8px)";
        attemptsLeft = maxAttempts;
        attemptsDisplay.textContent = attemptsLeft;
        message.textContent = "";
        hintText.textContent = "Hint: Starts with '" + secretCountry.charAt(0).toUpperCase() + "'";
        document.body.style.backgroundColor = "#e6f2ff";

        console.log("New Answer:", secretCountry);
    });

    // Reveal flag button
    hintBtn.addEventListener("click", function () {
        flagImage.style.filter = "blur(0px)";
    });

    // Enter key support
    input.addEventListener("keyup", function (e) {
        if (e.key === "Enter") {
            submitBtn.click();
        }
    });

})
