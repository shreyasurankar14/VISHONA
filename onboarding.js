
const questions = [
    {
        title: "What are your biggest goals right now?",
        options: [
            "Building my dream career",
            "Improving my lifestyle",
            "Financial independence",
            "Personal growth and learning"
        ]
    },
    {
        title: "What are your career interests?",
        options: [
            "Technology and AI",
            "Business and entrepreneurship",
            "Creative industries",
            "Education and research",
            "Other"
        ]
    },
    {
        title: "What would you like to improve?",
        options: [
            "Time management",
            "Consistency and discipline",
            "Learning new skills",
            "Health and wellness",
            "All of these"
        ]
    },
    {
        title: "How do you prefer planning your day?",
        options: [
            "Detailed hourly timetable",
            "Flexible daily checklist",
            "Weekly planning",
            "A combination of everything"
        ]
    },
    {
        title: "What are your biggest priorities?",
        options: [
            "Career growth",
            "Education",
            "Personal development",
            "Balanced lifestyle"
        ]
    }
];

let currentQuestion = 0;
let userAnswers = questions.map(() => []);

function showQuestion() {

    const question = questions[currentQuestion];
    if (!question) return;

    const questionTitle = document.getElementById("question-title");
    const questionNumber = document.getElementById("question-number");
    const progressBar = document.getElementById("progress-bar");
    const optionsContainer = document.getElementById("answer-options");
    const backButton = document.getElementById("back-btn");
    const nextButton = document.getElementById("next-btn");

    if (!questionTitle || !questionNumber || !progressBar ||
        !optionsContainer || !backButton || !nextButton) return;

    questionTitle.textContent = question.title;
    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;
    progressBar.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    optionsContainer.innerHTML = "";

    question.options.forEach(option => {

        const button = document.createElement("button");

        button.className = "answer-option";
        button.textContent = option;

        if (userAnswers[currentQuestion].includes(option)) {
            button.classList.add("selected");
        }

        button.addEventListener("click", () => {

            const selected = userAnswers[currentQuestion];

            if (selected.includes(option)) {

                userAnswers[currentQuestion] =
                    selected.filter(item => item !== option);

                button.classList.remove("selected");

            } else {

                userAnswers[currentQuestion].push(option);

                button.classList.add("selected");

            }

        });

        optionsContainer.appendChild(button);

    });

    backButton.style.visibility =
        currentQuestion === 0 ? "hidden" : "visible";

    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "Finish →"
            : "Continue →";
}

document.getElementById("next-btn").addEventListener("click", () => {

    if (userAnswers[currentQuestion].length === 0) {
        alert("Please select at least one answer.");
        return;
    }

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;
        showQuestion();

    } else {

        localStorage.setItem(
            "visionaAnswers",
            JSON.stringify(userAnswers)
        );

        showDashboard(userAnswers);

    }

});

document.getElementById("back-btn").addEventListener("click", () => {

    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();
    }

});
