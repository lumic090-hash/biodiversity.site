let score = 0;
let currentQuestion = 0;

function checkAnswer(answer) {
    let result = "";

    // Question 1
    if (currentQuestion === 0) {
        if (answer === "a") {
            result = "Correct! Deforestation is a major cause.";
            score++;
        } else {
            result = "Incorrect. Deforestation is the main cause.";
        }
    }

    // Question 2
    else if (currentQuestion === 1) {
        if (answer === "b") {
            result = "Correct! Biodiversity supports ecosystems.";
            score++;
        } else {
            result = "Incorrect. Biodiversity supports ecosystems.";
        }
    }

    // Question 3
    else if (currentQuestion === 2) {
        if (answer === "a") {
            result = "Correct! SDG 8 focuses on jobs and growth.";
            score++;
        } else {
            result = "Incorrect. SDG 8 is about economic growth.";
        }
    }

    // Question 4
    else if (currentQuestion === 3) {
        if (answer === "c") {
            result = "Correct! Renewable energy helps sustainability.";
            score++;
        } else {
            result = "Incorrect. Renewable energy is the answer.";
        }
    }

    // Question 5
    else if (currentQuestion === 4) {
        if (answer === "a") {
            result = "Correct! Bird of Paradise is important in PNG.";
            score++;
        } else {
            result = "Incorrect. It is a national species.";
        }

        result += " Final Score: " + score + "/5";
    }

    document.getElementById("quizResult").innerText = result;

    currentQuestion++;
}