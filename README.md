# NFL Trivia Quiz

A single-page NFL history quiz built with plain HTML, CSS and JavaScript. It includes 10 multiple-choice questions, immediate right/wrong feedback, a final score, and a reshuffled Play again mode. After the main quiz, you can play an optional three-question Seahawks bonus round with its own score.

## Play

No installation or build step is required.

1. Start a local web server in this folder. For example, with Python:

   ```bash
   python3 -m http.server 8000
   ```

2. Open `http://localhost:8000` in a browser.

You can also open `index.html` directly, but browsers commonly restrict loading local JSON files from `file://` pages. Serving the folder keeps `questions.json` and `bonus-questions.json` loading reliably.

## Add or edit questions

Edit `questions.json`. It is a JSON array containing exactly 10 question objects. Each object needs:

- `question`: the question text
- `options`: an array of exactly four answer choices
- `answer`: the correct choice, which must match one of the strings in `options`

The bonus round uses the same format in `bonus-questions.json`, with exactly 3 questions.

Example:

```json
{
  "question": "Which team won Super Bowl I?",
  "options": ["Packers", "Chiefs", "Cowboys", "Giants"],
  "answer": "Packers"
}
```
