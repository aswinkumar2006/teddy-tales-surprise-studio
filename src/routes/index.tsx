import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState, type TouchEvent } from "react";

import { getNextMemoryIndex, MEMORY_PHOTOS } from "../lib/birthday-memories";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "A Birthday Surprise for Divya" },
      {
        name: "description",
        content: "A little romantic birthday surprise made with love for Divya.",
      },
      { property: "og:title", content: "A Birthday Surprise for Divya" },
      {
        property: "og:description",
        content: "A little romantic birthday surprise made with love for Divya.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const QUESTIONS = [
  {
    prompt: "Who is the cutest girl in the world?",
    answers: ["Divya ❤️", "Of course, Divya!"],
  },
  {
    prompt: "Do you know how special you are to me?",
    answers: ["Yes 🥰", "Tell me again!"],
  },
  {
    prompt: "Will you keep smiling forever?",
    answers: ["Promise! 💗", "Always!"],
  },
] as const;

const FLOATING_HEARTS = [
  { id: 1, symbol: "♡", left: 7, delay: 0, duration: 18, size: 23 },
  { id: 2, symbol: "♥", left: 18, delay: 7, duration: 20, size: 16 },
  { id: 3, symbol: "♡", left: 32, delay: 3, duration: 17, size: 28 },
  { id: 4, symbol: "♥", left: 47, delay: 11, duration: 21, size: 18 },
  { id: 5, symbol: "♡", left: 62, delay: 5, duration: 19, size: 22 },
  { id: 6, symbol: "♥", left: 77, delay: 9, duration: 18, size: 15 },
  { id: 7, symbol: "♡", left: 91, delay: 2, duration: 22, size: 27 },
];

const FLOATING_GLITTERS = [
  { id: 1, left: 5, delay: 0, duration: 13, size: 12 },
  { id: 2, left: 14, delay: 4, duration: 16, size: 17 },
  { id: 3, left: 25, delay: 8, duration: 14, size: 10 },
  { id: 4, left: 37, delay: 2, duration: 18, size: 14 },
  { id: 5, left: 49, delay: 10, duration: 15, size: 11 },
  { id: 6, left: 61, delay: 5, duration: 17, size: 16 },
  { id: 7, left: 73, delay: 1, duration: 14, size: 10 },
  { id: 8, left: 84, delay: 7, duration: 19, size: 15 },
  { id: 9, left: 95, delay: 3, duration: 16, size: 12 },
] as const;

type Screen = "intro" | "questions" | "gallery" | "final";

function TeddyBear({ reaction, cake = false }: { reaction: number; cake?: boolean }) {
  return (
    <div
      key={reaction}
      className={`teddy${reaction > 0 ? " teddy-react" : ""}`}
      role="img"
      aria-label={cake ? "A teddy bear holding a birthday cake" : "A cute teddy bear"}
    >
      <span className="bear-ear bear-ear-left" aria-hidden="true" />
      <span className="bear-ear bear-ear-right" aria-hidden="true" />
      <div className="bear-head" aria-hidden="true">
        <span className="bear-eye bear-eye-left" />
        <span className="bear-eye bear-eye-right" />
        <span className="bear-cheek bear-cheek-left" />
        <span className="bear-cheek bear-cheek-right" />
        <span className="bear-muzzle">
          <span className="bear-nose" />
          <span className="bear-smile" />
        </span>
      </div>
      <div className="bear-body" aria-hidden="true">
        <span className="bear-belly">♡</span>
      </div>
      <span className="bear-arm bear-arm-left" aria-hidden="true" />
      <span className="bear-arm bear-arm-right" aria-hidden="true" />
      <span className="bear-foot bear-foot-left" aria-hidden="true" />
      <span className="bear-foot bear-foot-right" aria-hidden="true" />
      {cake && <span className="cake-prop" aria-hidden="true">🎂</span>}
    </div>
  );
}

function Index() {
  const [screen, setScreen] = useState<Screen>("intro");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [questionsComplete, setQuestionsComplete] = useState(false);
  const [reaction, setReaction] = useState(0);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<"forward" | "back">("forward");
  const touchStartX = useRef<number | null>(null);
  const question = QUESTIONS[questionIndex] ?? QUESTIONS[0];
  const currentPhoto = MEMORY_PHOTOS[photoIndex];

  function answerQuestion() {
    setReaction((value) => value + 1);
    if (questionIndex === QUESTIONS.length - 1) {
      setQuestionsComplete(true);
      return;
    }
    setQuestionIndex((value) => value + 1);
  }

  function movePhoto(direction: 1 | -1) {
    setSlideDirection(direction === 1 ? "forward" : "back");
    setPhotoIndex((value) => getNextMemoryIndex(value, direction));
  }

  function choosePhoto(index: number) {
    setSlideDirection(index >= photoIndex ? "forward" : "back");
    setPhotoIndex(index);
  }

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    const touch = event.touches[0];
    touchStartX.current = touch ? touch.clientX : null;
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const startX = touchStartX.current;
    const touch = event.changedTouches[0];
    touchStartX.current = null;
    if (startX === null || !touch) return;
    const distance = touch.clientX - startX;
    if (Math.abs(distance) > 42) movePhoto(distance < 0 ? 1 : -1);
  }

  return (
    <main className="surprise-page">
      <div className="floating-hearts" aria-hidden="true">
        {FLOATING_HEARTS.map((heart) => (
          <span
            className="floating-heart"
            key={heart.id}
            style={{
              left: `${heart.left}%`,
              animationDelay: `-${heart.delay}s`,
              animationDuration: `${heart.duration}s`,
              fontSize: `${heart.size}px`,
            }}
          >
            {heart.symbol}
          </span>
        ))}
        {FLOATING_GLITTERS.map((glitter) => (
          <span
            className="floating-glitter"
            key={glitter.id}
            style={{
              left: `${glitter.left}%`,
              animationDelay: `-${glitter.delay}s`,
              animationDuration: `${glitter.duration}s`,
              fontSize: `${glitter.size}px`,
            }}
          >
            ✦
          </span>
        ))}
      </div>
      <div className="floating-couple" aria-hidden="true">
        A <span>♥</span> D
      </div>

      <div className="surprise-wrap">
        <div className="surprise-card">
          {screen === "intro" && (
            <section className="screen intro-screen" aria-label="Birthday surprise introduction">
              <div className="scene-layout">
                <div className="teddy-stage">
                  <TeddyBear reaction={0} />
                </div>
                <div className="scene-board">
                  <p className="board-eyebrow">A little surprise for you</p>
                  <h1 className="intro-title">Hey Divya! <span aria-hidden="true">❤️</span></h1>
                  <p className="intro-message">I have something special for you!</p>
                  <button className="sweet-button" onClick={() => setScreen("questions")}>
                    Start Surprise 💗
                  </button>
                </div>
              </div>
            </section>
          )}

          {screen === "questions" && (
            <section className="screen question-screen" aria-label="Teddy bear questions">
              <div className="scene-layout">
                <div className="teddy-stage">
                  <TeddyBear reaction={reaction} />
                </div>
                {questionsComplete ? (
                  <div className="scene-board complete-board" aria-live="polite">
                    <p className="board-eyebrow">You got them all right!</p>
                    <h2 className="intro-title">Yayyy! You made my day! ❤️</h2>
                    <p className="intro-message">That smile looks perfect on you.</p>
                    <button className="sweet-button" onClick={() => setScreen("gallery")}>
                      See Our Memories
                    </button>
                  </div>
                ) : (
                  <div className="scene-board question-board" aria-live="polite">
                    <p className="step-label">Question {questionIndex + 1} of {QUESTIONS.length}</p>
                    <h2 className="question-title" key={questionIndex}>{question.prompt}</h2>
                    <div className="answer-options">
                      {question.answers.map((answer) => (
                        <button className="answer-button" key={answer} onClick={answerQuestion}>
                          {answer}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}

          {screen === "gallery" && (
            <section className="screen gallery-screen" aria-label="Photo memories">
              <h2 className="gallery-heading">Our little memories</h2>
              <p className="gallery-subtitle">A few moments I want to keep close 💗</p>
              {currentPhoto ? (
                <>
                  <div className="memory-frame" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
                    <img
                      key={currentPhoto.src}
                      className={`memory-photo${slideDirection === "back" ? " slide-back" : ""}`}
                      src={currentPhoto.src}
                      alt={currentPhoto.alt}
                      width={800}
                      height={600}
                      fetchPriority={photoIndex === 0 ? "high" : "auto"}
                      draggable={false}
                    />
                  </div>
                  <div className="memory-controls">
                    <button className="arrow-button" aria-label="Previous photo" onClick={() => movePhoto(-1)}>
                      ‹
                    </button>
                    <p className="memory-caption" aria-live="polite">
                      Memory {photoIndex + 1} of {MEMORY_PHOTOS.length}
                    </p>
                    <button className="arrow-button" aria-label="Next photo" onClick={() => movePhoto(1)}>
                      ›
                    </button>
                  </div>
                  <div className="memory-dots" aria-label="Choose a memory photo">
                    {MEMORY_PHOTOS.map((photo, index) => (
                      <button
                        key={photo.src}
                        className="dot-button"
                        aria-label={`Go to photo ${index + 1}`}
                        aria-current={index === photoIndex}
                        onClick={() => choosePhoto(index)}
                      />
                    ))}
                  </div>
                </>
              ) : (
                <div className="memory-frame memory-empty">
                  <p>Your 10 memories are being prepared 💗</p>
                </div>
              )}
              <button className="sweet-button" onClick={() => setScreen("final")}>
                One last surprise 🎂
              </button>
            </section>
          )}

          {screen === "final" && (
            <section className="screen ending-screen" aria-label="Birthday wishes for Divya">
              <div className="confetti-rain" aria-hidden="true">
                {Array.from({ length: 14 }, (_, index) => <i className="confetti-bit" key={index} />)}
              </div>
              <div className="scene-layout">
                <div className="teddy-stage">
                  <TeddyBear reaction={reaction} cake />
                </div>
                <div className="scene-board">
                  <p className="board-eyebrow">Made with so much love</p>
                  <h2 className="ending-title">Advance Happy Birthday, Divya! ❤️🎂</h2>
                  <p className="ending-message">
                    You are my favourite person. Keep smiling and stay happy forever!
                  </p>
                  <p className="signature">divvyaswin 💗</p>
                  <span className="tiny-sparkle" aria-hidden="true">✦ ♡ ✦</span>
                </div>
              </div>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}
