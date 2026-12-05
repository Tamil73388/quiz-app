const JS_LOGO =
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg";

const questions = [
  {
    id: 1,
    question: "Which keyword declares a block-scoped variable that can be reassigned?",
    image: JS_LOGO,
    options: ["var", "let", "const", "static"],
    answer: "let",
  },
  {
    id: 2,
    question: "What does typeof null return?",
    image: JS_LOGO,
    options: ["'null'", "'undefined'", "'object'", "'number'"],
    answer: "'object'",
  },
  {
    id: 3,
    question: "Which method adds an element to the end of an array?",
    image: JS_LOGO,
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: "push()",
  },
  {
    id: 4,
    question: "What is the result of '5' + 3 in JavaScript?",
    image: JS_LOGO,
    options: ["8", "'53'", "NaN", "Error"],
    answer: "'53'",
  },
  {
    id: 5,
    question: "Which operator checks both value AND type equality?",
    image: JS_LOGO,
    options: ["==", "=", "===", "!="],
    answer: "===",
  },
  {
    id: 6,
    question: "Which array method returns a new array with only the items that pass a test?",
    image: JS_LOGO,
    options: ["map()", "filter()", "reduce()", "forEach()"],
    answer: "filter()",
  },
  {
    id: 7,
    question: "How do you write an arrow function that returns x * 2?",
    image: JS_LOGO,
    options: ["x => x * 2", "function => x * 2", "(x) -> x * 2", "x = > x * 2"],
    answer: "x => x * 2",
  },
  {
    id: 8,
    question: "Which value is NOT falsy in JavaScript?",
    image: JS_LOGO,
    options: ["0", "''", "NaN", "'0'"],
    answer: "'0'",
  },
];

export default questions;
