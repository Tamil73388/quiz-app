# JS//QUIZ

A retro-futuristic JavaScript basics quiz built with React. Answer multiple-choice questions, get instant feedback, and see your final score at the end.

![Screenshot](./screenshot.png)

**Live demo:** [clike me for vist my site](https://quiz-app-lemon-one-51.vercel.app/)


## Features

- Multiple-choice questions on JavaScript basics
- Instant feedback: correct answers glow green, wrong answers glow red
- Live score tracking
- Result screen with a "Play again" button
- Question data kept in a separate file, so adding questions is easy
- Retro Futurism design: synthwave sun, neon grid floor and glowing UI
- Responsive layout for mobile and desktop

## Tech Stack

- React (hooks: `useState`, `useEffect`)
- JavaScript (ES6+)
- CSS3
- Vite

## Project Structure

```
src/
├── App.jsx        # Quiz logic and UI
├── App.css        # Retro Futurism styling
└── question.js    # Array of quiz questions
```

## Getting Started

1. Clone the repository

   ```bash
   git clone https://github.com/your-username/your-repo-name.git
   cd your-repo-name
   ```

2. Install dependencies

   ```bash
   npm install
   ```

3. Start the development server

   ```bash
   npm run dev
   ```

4. Open the local address shown in the terminal (usually `http://localhost:5173`).

## How to Add More Questions

Open `src/question.js` and add a new object to the array:

```js
{
  id: 9,
  question: "Which method removes the last item of an array?",
  image: "https://example.com/your-image.png",
  options: ["push()", "pop()", "shift()", "slice()"],
  answer: "pop()",
}
```

The `answer` must match one of the `options` exactly.

## How It Works

- `useState` stores the current question number, the selected option, the score and whether to show the result screen.
- `useEffect` updates the browser tab title as you move through the questions.
- The `answer` field in each question is compared with the clicked option to decide if it is correct.

## Future Improvements

- Countdown timer for each question
- Save high score with localStorage
- More categories and difficulty levels
- Sound effects

## License

This project is open source and available under the [MIT License](LICENSE).
