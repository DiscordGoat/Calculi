# Calculi

A lightweight front-end web app for practicing calculus (and more broadly, math) through function-based practice modules.

At the moment, the home page exposes a single practice function:

- **Fractal Conversion** – practice converting between fractions and decimals.


## Project Structure

```text
Calculi/
├── index.html        # Main entry point, home page + practice GUI shell
├── css/
│   └── styles.css    # Styling for the layout and components
└── js/
    └── app.js        # Logic for loading problems, checking answers, etc.
```

## How It Works

- The **home page** lists available practice functions as buttons.
- Clicking a function transitions to the **Practice GUI**, which:
  - pulls a random problem from the corresponding repository,
  - displays the problem using MathJax,
  - accepts an answer in plain text (e.g., `3/4` or `0.75`),
  - shows a live math **preview** of the answer (e.g., turning `3/4` into a rendered fraction),
  - checks numeric equivalence (so fractions and decimals are both accepted),
  - shows visual feedback (correct/incorrect) and the correct answer.

The questions for each function live inside `js/app.js` in the `repositories` object. As you learn new material, you can:

1. Add a new entry to `repositories` (e.g., `derivatives_power_rule`, `limits_basic`, etc.).
2. Add a corresponding button on the home page in `index.html` that points to that key via `data-function`.
3. Populate that repository with as many problems as you like.


## Running Locally

No build step is required. This is a static site.

1. Place this folder (`Calculi/`) anywhere on your machine.
2. Open `index.html` in a modern browser, or serve the folder with a static server such as:
   ```bash
   python -m http.server
   ```
3. Navigate to the page in your browser (for the Python example: `http://localhost:8000`).

From there you can expand the question repositories and the home page as your calculus course progresses.
