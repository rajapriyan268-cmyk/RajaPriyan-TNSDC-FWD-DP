// Dark / Light Mode Toggle
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    themeToggle.textContent = document.body.classList.contains('dark-mode') ? '☀ Light Mode' : '🌙 Dark Mode';
});

// Photo Editing Quiz
const quizData = [
    {
        question: "Which tool is used to remove blemishes in Photoshop?",
        options: ["Clone Stamp", "Healing Brush", "Crop Tool"],
        answer: "Healing Brush"
    },
    {
        question: "Which format is best for web images?",
        options: ["PNG", "BMP", "RAW"],
        answer: "PNG"
    },
    {
        question: "What does 'HDR' stand for?",
        options: ["High Dynamic Range", "High Data Resolution", "Horizontal Display Ratio"],
        answer: "High Dynamic Range"
    }
];

const quizContainer = document.getElementById('quiz-container');
const submitBtn = document.getElementById('submitQuiz');
const result = document.getElementById('quizResult');

// Display quiz questions
quizData.forEach((q, index) => {
    const div = document.createElement('div');
    div.innerHTML = `<p>${index + 1}. ${q.question}</p>`;
    q.options.forEach(opt => {
        div.innerHTML += `<label><input type="radio" name="q${index}" value="${opt}"> ${opt}</label><br>`;
    });
    quizContainer.appendChild(div);
});

// Calculate quiz score
submitBtn.addEventListener('click', () => {
    let score = 0;
    quizData.forEach((q, index) => {
        const selected = document.querySelector(`input[name="q${index}"]:checked`);
        if (selected && selected.value === q.answer) {
            score++;
        }
    });
    result.textContent = `You scored ${score} / ${quizData.length}`;
});