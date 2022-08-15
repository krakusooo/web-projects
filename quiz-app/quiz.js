const questions = [
    { q: "What does HTML stand for?", options: ["HyperText Markup Language","High Tech Modern Language","HyperText Modern Links","None"], answer: 0 },
    { q: "Which is not a JavaScript data type?", options: ["String","Boolean","Float","Undefined"], answer: 2 },
    { q: "CSS stands for?", options: ["Creative Style Sheets","Cascading Style Sheets","Computer Style Sheets","Colorful Style Sheets"], answer: 1 }
];

let current = 0, score = 0;

function renderQuestion() {
    const q = questions[current];
    document.getElementById('question').textContent = q.q;
    const opts = document.getElementById('options');
    opts.innerHTML = q.options.map((o, i) =>
        `<button onclick="checkAnswer(${i})">${o}</button>`
    ).join('');
    document.getElementById('result').classList.add('hidden');
    document.getElementById('next').classList.add('hidden');
}

function checkAnswer(idx) {
    const q = questions[current];
    const result = document.getElementById('result');
    if (idx === q.answer) { score++; result.textContent = '✓ Correct!'; result.className = 'correct'; }
    else { result.textContent = `✗ Wrong. Answer: ${q.options[q.answer]}`; result.className = 'wrong'; }
    result.classList.remove('hidden');
    document.getElementById('next').classList.remove('hidden');
}

function nextQuestion() {
    current++;
    if (current < questions.length) renderQuestion();
    else {
        document.querySelector('.quiz-container').innerHTML =
            `<h2>Score: ${score}/${questions.length}</h2><button onclick="location.reload()">Restart</button>`;
    }
}

renderQuestion();
