import { useState, useEffect } from "react";
import questions from "./question.js";
import "./App.css";

function App() {
  const [index, setIndex] = useState(0); // which question we are on
  const [picked, setPicked] = useState(null); // option the user clicked
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const q = questions[index];

  // change the tab title when the question changes
  useEffect(() => {
    document.title = "JS Quiz - Question " + (index + 1);
  }, [index]);

  // when user clicks an option
  function handleClick(option) {
    if (picked !== null) return; // already answered

    setPicked(option);

    if (option === q.answer) {
      setScore(score + 1);
    }
  }

  // go to next question or show result
  function handleNext() {
    if (index === questions.length - 1) {
      setShowResult(true);
    } else {
      setIndex(index + 1);
      setPicked(null);
    }
  }

  // start again
  function handleRestart() {
    setIndex(0);
    setPicked(null);
    setScore(0);
    setShowResult(false);
  }

  // decide the css class for each option button
  function getClass(option) {
    if (picked === null) return "option";
    if (option === q.answer) return "option correct";
    if (option === picked) return "option wrong";
    return "option dim";
  }

  // result screen
  if (showResult) {
    return (
      <main className="stage">
        <div className="sun"></div>
        <div className="grid-floor"></div>

        <section className="console">
          <div className="result">
            <h2>Quiz finished</h2>
            <p className="big-score">
              {score}
              <span> / {questions.length}</span>
            </p>
            <button className="btn" onClick={handleRestart}>
              Play again
            </button>
          </div>
        </section>
      </main>
    );
  }

  // quiz screen
  return (
    <main className="stage">
      <div className="sun"></div>
      <div className="grid-floor"></div>

      <section className="console">
        <header className="console-head">
          <h1 className="logo">JS//QUIZ</h1>
          <span className="score">SCORE {score}</span>
        </header>

        <div className="meta">
          <span>
            Question {index + 1} of {questions.length}
          </span>
        </div>

        <div className="question-box">
          <img className="question-img" src={q.image} alt="javascript logo" />
          <h2 className="question">{q.question}</h2>
        </div>

        <ul className="options">
          {q.options.map((option) => (
            <li key={option}>
              <button
                className={getClass(option)}
                onClick={() => handleClick(option)}
                disabled={picked !== null}
              >
                {option}
              </button>
            </li>
          ))}
        </ul>

        {picked !== null && (
          <div className="footer-row">
            <p className="feedback">
              {picked === q.answer
                ? "Correct!"
                : "Wrong! Answer is " + q.answer}
            </p>
            <button className="btn" onClick={handleNext}>
              {index === questions.length - 1 ? "See result" : "Next"}
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

export default App;
