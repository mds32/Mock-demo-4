const questions = [
  {
    q: "If $\\dfrac{3}{5}$ of a number is 54, what is the number?",
    options: ["80", "81", "90", "100"],
    answer: 2,
    explanation: "Let the number be x. (3/5)x = 54 → x = 54 × (5/3) = 90."
  },
  {
    q: "The value of $\\sqrt{324}$ is:",
    options: ["16", "17", "18", "19"],
    answer: 2,
    explanation: "√324 = 18."
  },
  {
    q: "If $x^2 - 5x + 6 = 0$, then the roots are:",
    options: ["2 and 3", "3 and 4", "1 and 6", "None"],
    answer: 0,
    explanation: "x² - 5x + 6 = 0 → (x-2)(x-3)=0 → roots are 2 and 3."
  },
  {
    q: "Simplify: $\\dfrac{1}{2} + \\dfrac{1}{3}$",
    options: ["5/6", "1/5", "2/5", "3/5"],
    answer: 0,
    explanation: "1/2 + 1/3 = (3+2)/6 = 5/6."
  },
  {
    q: "The value of $2^5$ is:",
    options: ["16", "32", "64", "128"],
    answer: 1,
    explanation: "2⁵ = 32."
  }
];

let current = 0;
let score = 0;
let timer = 15 * 60; // 15 min

function loadQ() {
  const q = questions[current];
  let html = `<div>
    <h3>Q${current + 1}. ${q.q}</h3>
    <ul>`;
  q.options.forEach((opt, i) => {
    html += `<li><label>
      <input type='radio' name='q${current}' value='${i}'> ${opt}
    </label></li>`;
  });
  html += `</ul>
    <button onclick="prevQ()">Previous</button>
    <button onclick="nextQ()">Next</button>
    <button onclick="submitQuiz()">Submit</button>
  </div>`;
  document.getElementById("quizApp").innerHTML = html;
  if (window.MathJax) MathJax.typeset();
}

function nextQ() {
  if (current < questions.length - 1) {
    current++;
    loadQ();
  }
}

function prevQ() {
  if (current > 0) {
    current--;
    loadQ();
  }
}

function submitQuiz() {
  let selected = document.querySelector(`input[name='q${current}']:checked`);
  if (selected) {
    let ans = parseInt(selected.value);
    if (ans === questions[current].answer) {
      score += 2;
    } else {
      score -= 0.5;
    }
  }
  let result = `<h2>Result: ${score}</h2><ul>`;
  questions.forEach((q, i) => {
    result += `<li>Q${i + 1}: Correct = ${q.options[q.answer]} <br>Explanation: ${q.explanation}</li>`;
  });
  result += "</ul>";
  document.getElementById("quizApp").innerHTML = result;
}

loadQ();
