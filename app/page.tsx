"use client";

import { useMemo, useState } from "react";

type PersonalityId = "bold" | "cozy" | "sweet" | "zen";

type Answer = {
  text: string;
  personality: PersonalityId;
  icon: string;
};

type Question = {
  prompt: string;
  answers: Answer[];
};

type Personality = {
  id: PersonalityId;
  name: string;
  coffee: string;
  tagline: string;
  copy: string;
  icon: string;
};

const personalities: Record<PersonalityId, Personality> = {
  bold: {
    id: "bold",
    name: "Bold Explorer",
    coffee: "Double Espresso",
    tagline: "You live for intensity and discovery.",
    copy:
      "You like bold choices, fast starts, and coffee with a clear point of view. Your Basecamp match is a Double Espresso: small cup, big energy.",
    icon: "↗",
  },
  cozy: {
    id: "cozy",
    name: "Cozy Classic",
    coffee: "Medium Roast Drip",
    tagline: "Comfort in every cup.",
    copy:
      "You know what works, and you know the value of a steady ritual. Your Basecamp match is a Medium Roast Drip: warm, familiar, and quietly excellent.",
    icon: "⌂",
  },
  sweet: {
    id: "sweet",
    name: "Sweet Enthusiast",
    coffee: "Caramel Latte",
    tagline: "Life is too short for bitter.",
    copy:
      "You bring warmth, fun, and a little treat-yourself energy. Your Basecamp match is a Caramel Latte: soft, sweet, and easy to love.",
    icon: "✦",
  },
  zen: {
    id: "zen",
    name: "Zen Minimalist",
    coffee: "Single-Origin Black Coffee",
    tagline: "Simple. Clean. Perfect.",
    copy:
      "You prefer clarity over clutter and craft over noise. Your Basecamp match is a Single-Origin Black Coffee: focused, clean, and full of character.",
    icon: "○",
  },
};

const questions: Question[] = [
  {
    prompt: "Your ideal morning starts with...",
    answers: [
      { text: "A quick spark and a clear mission.", personality: "bold", icon: "↗" },
      { text: "A familiar routine that feels calm and steady.", personality: "cozy", icon: "⌂" },
      { text: "Something warm, sweet, and a little indulgent.", personality: "sweet", icon: "✦" },
      { text: "Quiet space, no rush, no extra noise.", personality: "zen", icon: "○" },
    ],
  },
  {
    prompt: "A friend asks you to pick the weekend plan. You choose...",
    answers: [
      { text: "A new place no one has tried yet.", personality: "bold", icon: "↗" },
      { text: "A favorite neighborhood spot.", personality: "cozy", icon: "⌂" },
      { text: "Brunch, dessert, and good conversation.", personality: "sweet", icon: "✦" },
      { text: "A slow walk and one excellent cup of coffee.", personality: "zen", icon: "○" },
    ],
  },
  {
    prompt: "Pick a movie-night vibe.",
    answers: [
      { text: "Fast, intense, maybe a little chaotic.", personality: "bold", icon: "↗" },
      { text: "Cozy, familiar, rewatchable.", personality: "cozy", icon: "⌂" },
      { text: "Romantic, funny, or full of comfort.", personality: "sweet", icon: "✦" },
      { text: "Quiet, beautiful, and carefully made.", personality: "zen", icon: "○" },
    ],
  },
  {
    prompt: "When you try something new, you usually...",
    answers: [
      { text: "Go straight for the boldest option.", personality: "bold", icon: "↗" },
      { text: "Start with the safe classic.", personality: "cozy", icon: "⌂" },
      { text: "Choose whatever sounds most fun.", personality: "sweet", icon: "✦" },
      { text: "Ask what has the cleanest, purest flavor.", personality: "zen", icon: "○" },
    ],
  },
  {
    prompt: "Your desk or workspace is usually...",
    answers: [
      { text: "Full of ideas, notes, and momentum.", personality: "bold", icon: "↗" },
      { text: "Comfortable, practical, and lived-in.", personality: "cozy", icon: "⌂" },
      { text: "Cheerful, colorful, and personal.", personality: "sweet", icon: "✦" },
      { text: "Minimal, organized, and calm.", personality: "zen", icon: "○" },
    ],
  },
  {
    prompt: "At Basecamp, you want the barista to recommend...",
    answers: [
      { text: "The strongest thing on the menu.", personality: "bold", icon: "↗" },
      { text: "The house favorite that never misses.", personality: "cozy", icon: "⌂" },
      { text: "Something creamy, sweet, and happy.", personality: "sweet", icon: "✦" },
      { text: "The cleanest single-origin brew available today.", personality: "zen", icon: "○" },
    ],
  },
];

function getResult(answered: PersonalityId[]) {
  const scores: Record<PersonalityId, number> = {
    bold: 0,
    cozy: 0,
    sweet: 0,
    zen: 0,
  };

  answered.forEach((id) => {
    scores[id] += 1;
  });

  return answered.reduce<PersonalityId>((winner, id) => {
    if (scores[id] > scores[winner]) {
      return id;
    }

    return winner;
  }, answered[0] ?? "cozy");
}

export default function Home() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<PersonalityId[]>([]);

  const isComplete = answers.length === questions.length;
  const progress = isComplete
    ? 100
    : Math.round((currentQuestion / questions.length) * 100);

  const result = useMemo(() => {
    if (!isComplete) {
      return null;
    }

    return personalities[getResult(answers)];
  }, [answers, isComplete]);

  const handleAnswer = (personality: PersonalityId) => {
    const nextAnswers = [...answers, personality];
    setAnswers(nextAnswers);

    if (nextAnswers.length < questions.length) {
      setCurrentQuestion((question) => question + 1);
    }
  };

  const restart = () => {
    setAnswers([]);
    setCurrentQuestion(0);
  };

  const question = questions[currentQuestion];

  return (
    <main className="page-shell">
      <section className="quiz-card" aria-label="Basecamp Coffee Personality Quiz">
        <aside className="brand-panel">
          <div>
            <div className="bean-mark" aria-hidden="true">
              ☕
            </div>
            <p className="eyebrow">Basecamp Rewards</p>
            <h1>Find your coffee personality.</h1>
            <p>
              Answer a few easy questions and your local Basecamp will match you
              with a drink worth coming back for.
            </p>
          </div>
          <p className="panel-note">
            Warm recommendations, no corporate points maze. Just better coffee
            discovery.
          </p>
        </aside>

        <div className="quiz-panel">
          <div className="progress-row" aria-label="Quiz progress">
            <span>{isComplete ? "Result" : `Question ${currentQuestion + 1}`}</span>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <span>{isComplete ? "100%" : `${currentQuestion + 1}/${questions.length}`}</span>
          </div>

          {!result ? (
            <div className="question-area">
              <h2>{question.prompt}</h2>
              <p className="helper-text">
                Choose what feels most like you. Your answer helps us find your
                Basecamp match.
              </p>
              <div className="answers">
                {question.answers.map((answer) => (
                  <button
                    className="answer-button"
                    key={answer.text}
                    onClick={() => handleAnswer(answer.personality)}
                    type="button"
                  >
                    <span className="answer-icon" aria-hidden="true">
                      {answer.icon}
                    </span>
                    <span className="answer-text">{answer.text}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="result-layout">
              <div className="result-copy">
                <div className="result-icon" aria-hidden="true">
                  {result.icon}
                </div>
                <p className="result-label">Your coffee personality</p>
                <h2>{result.name}</h2>
                <p className="helper-text">{result.tagline}</p>
                <div className="drink-card">
                  <strong>Your Basecamp drink</strong>
                  <span>{result.coffee}</span>
                </div>
                <p className="helper-text">{result.copy}</p>
                <div className="actions">
                  <button className="primary-button" type="button">
                    Save my match
                  </button>
                  <button className="secondary-button" onClick={restart} type="button">
                    Retake quiz
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
