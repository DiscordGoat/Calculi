// ==== Simple state ====
let currentFunction = null;
let currentProblem = null;

// Repository of practice problems
// Fractal Conversion = converting between fractions and decimals.
// We'll check numeric equivalence, but display the "nice" answer.
const repositories = {
    fractal_conversion: [
        // fraction -> decimal
        {
            id: 1,
            prompt: "Convert \\( \\frac{1}{2} \\) to a decimal.",
            answerValue: 1 / 2,
            answerDisplay: "0.5"
        },
        {
            id: 2,
            prompt: "Convert \\( \\frac{3}{4} \\) to a decimal.",
            answerValue: 3 / 4,
            answerDisplay: "0.75"
        },
        {
            id: 3,
            prompt: "Convert \\( \\frac{5}{8} \\) to a decimal.",
            answerValue: 5 / 8,
            answerDisplay: "0.625"
        },
        // decimal -> fraction
        {
            id: 4,
            prompt: "Convert \\(0.2\\) to a fraction in simplest form.",
            answerValue: 0.2,
            answerDisplay: "\\(\\frac{1}{5}\\)"
        },
        {
            id: 5,
            prompt: "Convert \\(0.75\\) to a fraction in simplest form.",
            answerValue: 0.75,
            answerDisplay: "\\(\\frac{3}{4}\\)"
        },
        {
            id: 6,
            prompt: "Convert \\(0.6\\) to a fraction in simplest form.",
            answerValue: 0.6,
            answerDisplay: "\\(\\frac{3}{5}\\)"
        }
    ]
};

// ==== Utility: switch page ====
function showPage(id) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("visible"));
    const page = document.getElementById(id);
    if (page) page.classList.add("visible");
}

// ==== Load a random problem ====
function loadRandomProblem(funcKey) {
    const repo = repositories[funcKey];
    if (!repo || repo.length === 0) {
        document.getElementById("problemBox").innerHTML =
            "No problems available for this function yet.";
        currentProblem = null;
        return;
    }
    const index = Math.floor(Math.random() * repo.length);
    currentProblem = repo[index];

    const problemBox = document.getElementById("problemBox");
    problemBox.innerHTML = currentProblem.prompt;

    // reset UI
    const answerBox = document.getElementById("answerBox");
    answerBox.value = "";
    answerBox.classList.remove("correct", "incorrect");

    document.getElementById("feedback").textContent = "";
    document.getElementById("feedback").className = "feedback";
    document.getElementById("correctAnswer").textContent = "";
    document.getElementById("answerPreview").textContent = "Nothing yet.";

    if (window.MathJax && MathJax.typeset) {
        MathJax.typeset();
    }
}

// ==== Parse user input into a number ====
function parseMathInputToNumber(str) {
    if (!str) return null;
    const s = str.replace(/\s+/g, "");

    // fraction pattern a/b
    const fracMatch = s.match(/^(-?\d+)\s*\/\s*(-?\d+)$/);
    if (fracMatch) {
        const num = parseFloat(fracMatch[1]);
        const den = parseFloat(fracMatch[2]);
        if (den === 0) return null;
        return num / den;
    }

    // fallback: parse as float
    const val = Number(s);
    if (!Number.isNaN(val)) {
        return val;
    }
    return null;
}

// ==== Update preview (auto-convert 3/4 -> fraction) ====
function updateAnswerPreview() {
    const input = document.getElementById("answerBox").value.trim();
    const preview = document.getElementById("answerPreview");

    if (input === "") {
        preview.textContent = "Nothing yet.";
        return;
    }

    // if it matches a simple fraction pattern, show TeX fraction
    const s = input.replace(/\s+/g, "");
    const fracMatch = s.match(/^(-?\d+)\s*\/\s*(-?\d+)$/);

    if (fracMatch) {
        const num = fracMatch[1];
        const den = fracMatch[2];
        preview.innerHTML = "\\(\\frac{" + num + "}{" + den + "}\\)";
    } else {
        // Otherwise just echo the text, wrapped in inline math
        preview.innerHTML = "\\(" + input + "\\)";
    }

    if (window.MathJax && MathJax.typeset) {
        MathJax.typeset();
    }
}

// ==== Check answer ====
function checkAnswer() {
    if (!currentProblem) return;

    const answerBox = document.getElementById("answerBox");
    const feedback = document.getElementById("feedback");
    const correctAnswerDiv = document.getElementById("correctAnswer");

    const rawInput = answerBox.value.trim();
    const userValue = parseMathInputToNumber(rawInput);
    const correctValue = currentProblem.answerValue;

    let isCorrect = false;
    if (userValue !== null && typeof correctValue === "number") {
        const diff = Math.abs(userValue - correctValue);
        isCorrect = diff < 1e-6;
    }

    if (isCorrect) {
        answerBox.classList.remove("incorrect");
        answerBox.classList.add("correct");
        feedback.textContent = "Correct!";
        feedback.classList.remove("incorrect");
        feedback.classList.add("correct");
    } else {
        answerBox.classList.remove("correct");
        answerBox.classList.add("incorrect");
        feedback.textContent = "Not quite. Keep practicing.";
        feedback.classList.remove("correct");
        feedback.classList.add("incorrect");
    }

    correctAnswerDiv.innerHTML = "Correct answer: " + currentProblem.answerDisplay;

    if (window.MathJax && MathJax.typeset) {
        MathJax.typeset();
    }
}

// ==== Event wiring ====
function init() {
    // Home buttons
    document.querySelectorAll(".functionBtn").forEach(btn => {
        btn.addEventListener("click", () => {
            const funcKey = btn.getAttribute("data-function");
            currentFunction = funcKey;
            showPage("practiceGUI");

            // Set a display title
            const title = document.getElementById("practiceTitle");
            title.textContent = btn.textContent.trim();

            loadRandomProblem(funcKey);
        });
    });

    // Back button
    document.getElementById("backBtn").addEventListener("click", () => {
        showPage("homePage");
    });

    // Answer events
    document.getElementById("answerBox").addEventListener("input", updateAnswerPreview);
    document.getElementById("submitBtn").addEventListener("click", checkAnswer);
}

document.addEventListener("DOMContentLoaded", init);
