const quizData = [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyperlink Markup Language", "None"],
        answer: 0
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "CSS", "JavaScript", "PHP"],
        answer: 1
    },
    {
        question: "Which is a JavaScript framework?",
        options: ["React", "Laravel", "Django", "Flask"],
        answer: 0
    },
    {
        question: "Which tag is used for JavaScript?",
        options: ["<script>", "<js>", "<javascript>", "<code>"],
        answer: 0
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["//", "/* */", "#", "<!-- -->"],
        answer: 0
    }
];

let currentQuestion = 0;
let score = 0;
let selectedOption = null;

function startQuiz() {
    document.getElementById("start-screen").classList.add("hidden");
    document.getElementById("quiz-screen").classList.remove("hidden");
    loadQuestion();
}

function loadQuestion() {
    selectedOption = null;
    const questionEl = document.getElementById("question");
    const optionsEl = document.getElementById("options");

    questionEl.innerText = quizData[currentQuestion].question;
    optionsEl.innerHTML = "";

    quizData[currentQuestion].options.forEach((option, index) => {
        const li = document.createElement("li");
        li.innerText = option;
        li.onclick = () => selectOption(li, index);
        optionsEl.appendChild(li);
    });
}

function selectOption(element, index) {
    const options = document.querySelectorAll("li");
    options.forEach(opt => opt.classList.remove("selected"));
    element.classList.add("selected");
    selectedOption = index;
}

function nextQuestion() {
    if (selectedOption === null) return alert("Please select an option");

    if (selectedOption === quizData[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("quiz-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.remove("hidden");
    document.getElementById("score").innerText = `${score} / ${quizData.length}`;
}
