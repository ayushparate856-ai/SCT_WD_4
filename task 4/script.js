
const questions = [

    {
        type: "single",
        question: "Which language is used to structure web pages?",
        options: ["CSS", "HTML", "Python", "Java"],
        answer: ["HTML"]
    },

    {
        type: "multiple",
        question: "Which of the following are programming languages?",
        options: ["JavaScript", "Python", "HTML", "Java"],
        answer: ["JavaScript", "Python", "Java"]
    },

    {
        type: "blank",
        question: "Which language is used to style web pages?",
        answer: ["css"]
    },

    {
        type: "single",
        question: "What does CSS stand for?",
        options: [
            "Creative Style Sheets",
            "Cascading Style Sheets",
            "Computer Style System",
            "Colorful Style Sheets"
        ],
        answer: ["Cascading Style Sheets"]
    },

    {
        type: "multiple",
        question: "Which are JavaScript data types?",
        options: [
            "String",
            "Boolean",
            "Number",
            "Browser"
        ],
        answer: ["String", "Boolean", "Number"]
    },

    {
        type: "blank",
        question: "Which HTML tag is used to create a hyperlink?",
        answer: ["a", "<a>"]
    },

    {
        type: "single",
        question: "Which symbol is used for comments in JavaScript (single line)?",
        options: ["<!-- -->", "//", "##", "**"],
        answer: ["//"]
    },

    {
        type: "single",
        question: "Which method selects an element by its ID?",
        options: [
            "getElementById()",
            "getElementsByClass()",
            "queryAll()",
            "getTag()"
        ],
        answer: ["getElementById()"]
    }

];

let currentQuestion = 0;
let userAnswers = new Array(questions.length).fill(null);

const questionNumber = document.getElementById("question-number");
const scoreDisplay = document.getElementById("score");
const questionElement = document.getElementById("question");
const questionType = document.getElementById("question-type");
const answerContainer = document.getElementById("answer-container");
const feedback = document.getElementById("feedback");
const progressBar = document.getElementById("progress-bar");

const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

const quizBox = document.getElementById("quiz-box");
const resultBox = document.getElementById("result-box");

// Display Question
function loadQuestion() {

    const q = questions[currentQuestion];

    questionNumber.textContent =
        `Question ${currentQuestion + 1} / ${questions.length}`;

    questionElement.textContent = q.question;

    questionType.textContent =
        q.type === "single" ? "Single Select" :
        q.type === "multiple" ? "Multiple Select" :
        "Fill in the Blanks";

    progressBar.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    answerContainer.innerHTML = "";
    feedback.textContent = "";

    if (q.type === "single" || q.type === "multiple") {

        q.options.forEach(option => {

            const label = document.createElement("label");
            label.className = "answer-option";

            const input = document.createElement("input");

            input.type = q.type === "single" ? "radio" : "checkbox";
            input.name = "answer";
            input.value = option;

            const saved = userAnswers[currentQuestion];

            if (saved && saved.includes(option)) {
                input.checked = true;
                label.classList.add("selected");
            }

            input.addEventListener("change", () => {

                if (q.type === "single") {
                    userAnswers[currentQuestion] = [option];
                } else {
                    const selected = [
                        ...answerContainer.querySelectorAll("input:checked")
                    ].map(input => input.value);

                    userAnswers[currentQuestion] = selected;
                }

                answerContainer.querySelectorAll("label").forEach(item => {
                    item.classList.toggle(
                        "selected",
                        item.querySelector("input").checked
                    );
                });

                updateScore();
            });

            label.appendChild(input);
            label.appendChild(document.createTextNode(option));

            answerContainer.appendChild(label);

        });

    } else {

        const input = document.createElement("input");

        input.type = "text";
        input.id = "blank-input";
        input.placeholder = "Type your answer here...";

        input.value = userAnswers[currentQuestion]
            ? userAnswers[currentQuestion][0]
            : "";

        input.addEventListener("input", () => {
            userAnswers[currentQuestion] = [input.value.trim()];
            updateScore();
        });

        answerContainer.appendChild(input);
    }

    prevBtn.disabled = currentQuestion === 0;

    nextBtn.textContent =
        currentQuestion === questions.length - 1
            ? "Finish Quiz"
            : "Next";

    updateScore();
}

// Check Answers
function isCorrect(index) {

    const correct = questions[index].answer;
    const user = userAnswers[index];

    if (!user || user.length === 0) return false;

    if (questions[index].type === "blank") {
        return correct.some(answer =>
            user[0].trim().toLowerCase() === answer.toLowerCase()
        );
    }

    return user.length === correct.length &&
        correct.every(answer => user.includes(answer));
}

// Update Score
function updateScore() {

    let score = 0;

    questions.forEach((q, index) => {
        if (isCorrect(index)) score++;
    });

    scoreDisplay.textContent = `Score: ${score}`;
}

// Next Button
nextBtn.addEventListener("click", () => {

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;
        loadQuestion();

    } else {

        showResult();

    }

});

// Previous Button
prevBtn.addEventListener("click", () => {

    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }

});

// Show Final Result
function showResult() {

    let score = 0;

    questions.forEach((q, index) => {
        if (isCorrect(index)) score++;
    });

    const percentage = Math.round(
        (score / questions.length) * 100
    );

    quizBox.classList.add("hidden");
    resultBox.classList.remove("hidden");

    document.getElementById("final-score").textContent =
        percentage + "%";

    document.getElementById("score-details").textContent =
        `You scored ${score} out of ${questions.length} questions.`;

    const message =
        percentage >= 80 ? "Excellent Work! 🎉" :
        percentage >= 50 ? "Good Job! Keep Practicing! 👍" :
        "Keep Learning and Try Again! 💪";

    document.getElementById("result-message").textContent = message;
}

// Restart Quiz
document.getElementById("restart-btn").addEventListener("click", () => {

    currentQuestion = 0;
    userAnswers = new Array(questions.length).fill(null);

    resultBox.classList.add("hidden");
    quizBox.classList.remove("hidden");

    loadQuestion();

});

// Start Quiz
loadQuestion();
