import { useState } from "react";
import { Link } from "react-router-dom";
import "./Css/Home.css";
import Header from "./components/Header";

const QUIZ_STAGES = [
  {
    stage: 1,
    title: "Stage 1: God's Love & Promises ❤️",
    color: "#2B8CEE",
    bgGradient: "linear-gradient(135deg, #E0F2FE 0%, #FEF9C3 55%, #EDE9FE 100%)",
    questions: [
      {
        question:
          "Which verse says: 'For I know the thoughts that I think toward you, says the Lord, thoughts of peace and not of evil'?",
        options: ["Jeremiah 29:11", "John 14:6", "Joshua 1:8", "Psalms 46:10"],
        answer: "Jeremiah 29:11",
      },
      {
        question:
          "According to Romans 8:28, all things work together for _____ to those who love God.",
        options: ["Sadness", "Good", "Sleep", "Fear"],
        answer: "Good",
      },
      {
        question:
          "Who cares for you when you cast all your burdens upon Him (I Peter 5:7)?",
        options: ["Jesus", "Pharaoh", "Goliath", "Nebuchadnezzar"],
        answer: "Jesus",
      },
    ],
  },
  {
    stage: 2,
    title: "Stage 2: Strength & Courage 🦁",
    color: "#6366F1",
    bgGradient: "linear-gradient(135deg, #E0E7FF 0%, #FEF3C7 55%, #E0F2FE 100%)",
    questions: [
      {
        question:
          "Which verse says: 'I can do all things through Christ who strengthens me'?",
        options: ["Philippians 4:13", "Genesis 1:1", "Matthew 6:33", "I John 1:9"],
        answer: "Philippians 4:13",
      },
      {
        question:
          "According to II Timothy 1:7, God has NOT given us a spirit of _____.",
        options: ["Love", "Power", "Fear", "Sound mind"],
        answer: "Fear",
      },
      {
        question:
          "In Isaiah 40:31, those who wait on the Lord shall mount up with wings like _____.",
        options: ["Sparrows", "Eagles", "Butterflies", "Doves"],
        answer: "Eagles",
      },
    ],
  },
  {
    stage: 3,
    title: "Stage 3: Honour & God's Word 📖",
    color: "#0284C7",
    bgGradient: "linear-gradient(135deg, #E0F2FE 0%, #FEF9C3 55%, #F3E8FF 100%)",
    questions: [
      {
        question:
          "According to Ephesians 6:1-3, what is the first commandment with a promise?",
        options: [
          "Sing every day",
          "Honor your father and mother",
          "Run fast",
          "Read books",
        ],
        answer: "Honor your father and mother",
      },
      {
        question:
          "How often does Joshua 1:8 tell us to meditate on the Book of the Law?",
        options: ["Once a year", "Only on Sundays", "Day and night", "Never"],
        answer: "Day and night",
      },
      {
        question:
          "What does I Thessalonians 5:18 tell us to do in everything?",
        options: ["Give thanks", "Complain", "Hide", "Worry"],
        answer: "Give thanks",
      },
    ],
  },
  {
    stage: 4,
    title: "Stage 4: Shining Star Champion Round 👑",
    color: "#7C5DFA",
    bgGradient: "linear-gradient(135deg, #EDE9FE 0%, #FEF08A 55%, #E0F2FE 100%)",
    questions: [
      {
        question:
          "According to Matthew 5:14, Jesus says we are the _____ of the world.",
        options: ["Darkness", "Light", "Sand", "Wind"],
        answer: "Light",
      },
      {
        question: "Who is 'the way, the truth, and the life' in John 14:6?",
        options: ["Jesus", "Elijah", "Abraham", "Samuel"],
        answer: "Jesus",
      },
      {
        question:
          "According to Isaiah 54:17, no _____ formed against you shall prosper!",
        options: ["Friend", "Weapon", "Song", "Star"],
        answer: "Weapon",
      },
    ],
  },
];

// Strictly non-green, non-red colors before answering
const OPTION_THEMES = ["opt-blue", "opt-yellow", "opt-purple", "opt-indigo"];
const OPTION_LETTERS = ["A", "B", "C", "D"];
const TOTAL_QUESTIONS = QUIZ_STAGES.reduce(
  (sum, s) => sum + s.questions.length,
  0
);

export default function Quiz({ logo }) {
  const [stageIdx, setStageIdx] = useState(0);
  const [qIdx, setQIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [stageScore, setStageScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [stageComplete, setStageComplete] = useState(false);
  const [allFinished, setAllFinished] = useState(false);

  const activeStage = QUIZ_STAGES[stageIdx];
  const activeQuestion = activeStage.questions[qIdx];
  const minPassScore = Math.ceil(activeStage.questions.length / 2); // 2 out of 3
  const passedStage = stageScore >= minPassScore;

  const answeredCount =
    stageIdx * 3 + qIdx + (selectedOption || stageComplete ? 1 : 0);
  const progressPercent = Math.min(
    100,
    Math.round(
      ((allFinished ? TOTAL_QUESTIONS : answeredCount) / TOTAL_QUESTIONS) * 100
    )
  );

  const handleAnswer = (option) => {
    if (selectedOption) return;
    setSelectedOption(option);

    if (option === activeQuestion.answer) {
      setScore((prev) => prev + 1);
      setStageScore((prev) => prev + 1);
      setStreak((prev) => prev + 1);
    } else {
      setStreak(0);
    }
  };

  const handleContinue = () => {
    setSelectedOption("");
    if (qIdx + 1 < activeStage.questions.length) {
      setQIdx(qIdx + 1);
    } else {
      setStageComplete(true);
    }
  };

  const retryStage = () => {
    setScore((prev) => Math.max(0, prev - stageScore));
    setStageScore(0);
    setStreak(0);
    setQIdx(0);
    setSelectedOption("");
    setStageComplete(false);
  };

  const nextStage = () => {
    if (!passedStage) return;
    setStageComplete(false);
    setStageScore(0);
    if (stageIdx + 1 < QUIZ_STAGES.length) {
      setStageIdx(stageIdx + 1);
      setQIdx(0);
    } else {
      setAllFinished(true);
    }
  };

  const restartAll = () => {
    setStageIdx(0);
    setQIdx(0);
    setScore(0);
    setStageScore(0);
    setStreak(0);
    setSelectedOption("");
    setStageComplete(false);
    setAllFinished(false);
  };

  return (
    <div
      className="page-wrapper quiz-colorful-page"
      style={{ background: activeStage.bgGradient }}
    >
      <Header logo={logo} />

      <main className="main-content quiz-main">
        <div className="stage-tracker">
          {QUIZ_STAGES.map((s, idx) => (
            <span
              key={s.stage}
              className={`stage-pill ${idx === stageIdx ? "current" : ""} ${idx < stageIdx || allFinished ? "done" : ""
                }`}
              style={
                idx === stageIdx
                  ? {
                    backgroundColor: s.color,
                    color: "#FFFFFF",
                    borderColor: "#FFFFFF",
                  }
                  : undefined
              }
            >
              Stage {s.stage} {idx < stageIdx || allFinished ? "✅" : ""}
            </span>
          ))}
        </div>

        <div className="quiz-progress-shell">
          <div
            className="quiz-progress-bar"
            style={{
              width: `${progressPercent}%`,
              backgroundColor: activeStage.color,
            }}
          />
        </div>

        <section
          className="quiz-card-box"
          style={{ borderColor: activeStage.color }}
        >
          {!stageComplete && !allFinished && (
            <>
              <div
                className="quiz-stage-banner"
                style={{ backgroundColor: activeStage.color }}
              >
                {activeStage.title}
              </div>

              <div className="quiz-stats-row">
                <span className="stat-badge stat-q">
                  Question {qIdx + 1} of {activeStage.questions.length}
                </span>
                <span className="stat-badge stat-stars">
                  Stage: {stageScore}/{activeStage.questions.length} • Total:{" "}
                  {score}/{TOTAL_QUESTIONS} ⭐
                </span>
                <span className="stat-badge stat-streak">
                  Streak: {streak} 🔥
                </span>
              </div>

              <h2 className="quiz-question-text">{activeQuestion.question}</h2>

              <div className="quiz-options-grid">
                {activeQuestion.options.map((opt, i) => {
                  let cls = `quiz-option-btn ${OPTION_THEMES[i % OPTION_THEMES.length]
                    }`;
                  if (selectedOption) {
                    if (opt === activeQuestion.answer) cls += " correct";
                    else if (opt === selectedOption) cls += " wrong";
                    else cls += " dimmed";
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      className={cls}
                      onClick={() => handleAnswer(opt)}
                      disabled={Boolean(selectedOption)}
                    >
                      <span className="option-letter">{OPTION_LETTERS[i]}</span>
                      <span className="option-label">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {selectedOption && (
                <div
                  className={`quiz-feedback-box ${selectedOption === activeQuestion.answer
                      ? "feedback-right"
                      : "feedback-wrong"
                    }`}
                >
                  <p className="feedback-text">
                    {selectedOption === activeQuestion.answer
                      ? "🎉 Brilliant! You earned a Shining Star! ⭐"
                      : `💛 Good try! The right answer is: ${activeQuestion.answer}`}
                  </p>
                  <button
                    type="button"
                    className="btn-accent quiz-continue-btn"
                    onClick={handleContinue}
                  >
                    {qIdx + 1 < activeStage.questions.length
                      ? "Next Question ➔"
                      : "Check Stage Result"}
                  </button>
                </div>
              )}
            </>
          )}

          {stageComplete && !allFinished && (
            <div className="quiz-result">
              {passedStage ? (
                <>
                  <span className="hero-badge">
                    Stage {activeStage.stage} Passed! ({stageScore}/
                    {activeStage.questions.length}) 🎉
                  </span>
                  <h2>Awesome Job, Shining Star! ⭐⭐</h2>
                  <p>
                    You scored above average in Stage {activeStage.stage}! Ready
                    to move on?
                  </p>
                  <button
                    type="button"
                    className="btn-accent quiz-continue-btn"
                    onClick={nextStage}
                  >
                    {stageIdx + 1 < QUIZ_STAGES.length
                      ? `Start Stage ${stageIdx + 2} ➔`
                      : "See Final Score 🏆"}
                  </button>
                </>
              ) : (
                <>
                  <span className="hero-badge">
                    Stage {activeStage.stage} Score: {stageScore}/
                    {activeStage.questions.length}
                  </span>
                  <h2>Almost There! Let&apos;s Try Again 💛</h2>
                  <p>
                    You need at least <strong>{minPassScore}</strong> out of{" "}
                    <strong>{activeStage.questions.length}</strong> right to
                    unlock the next stage.
                  </p>
                  <button
                    type="button"
                    className="btn-accent quiz-continue-btn"
                    onClick={retryStage}
                  >
                    Retry Stage {activeStage.stage} 🔄
                  </button>
                </>
              )}
            </div>
          )}

          {allFinished && (
            <div className="quiz-result">
              <span className="hero-badge">All 4 Stages Completed! 🏆</span>
              <h2>
                Final Score: {score} / {TOTAL_QUESTIONS} Stars! 🌟
              </h2>
              <p>
                {score >= 9
                  ? "👑 You are a true CM Shining Star Champion in God's Word!"
                  : "✨ Wonderful effort! Keep meditating on God's Word day and night!"}
              </p>
              <div className="hero-buttons">
                <button
                  type="button"
                  className="btn-accent quiz-continue-btn"
                  onClick={restartAll}
                >
                  Play All 4 Stages Again 🔄
                </button>
                <Link to="/" className="btn-primary-outline">
                  Back to Homepage 🏠
                </Link>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
