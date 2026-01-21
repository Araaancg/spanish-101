"use client";

import wordsData from "@/app/data/nouns.json";
import Button from "@/components/button/Button";
import Menu from "@/components/menu/Menu";
import ProgressBar from "@/components/progress-bar/ProgressBar";
import { IScore, IWord, TFeedback, TSwipeDirection } from "@/interfaces";
import useOutsideClick from "@/utils/useOutsideClick";
import EndView from "@/views/end-view/EndView";
import GameView from "@/views/game-view/GameView";
import { useEffect, useState } from "react";
import { HiMenu } from "react-icons/hi";
import "./globals.css";

function App() {
  const [words, setWords] = useState<IWord[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [score, setScore] = useState<IScore>({ correct: 0, total: 0 });
  const [swipeDirection, setSwipeDirection] = useState<TSwipeDirection>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragOffset, setDragOffset] = useState<number>(0);
  const [startX, setStartX] = useState<number>(0);
  const [feedback, setFeedback] = useState<TFeedback>(null);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    "all",
  ]);
  const [showMenu, setShowMenu] = useState<boolean>(false);
  const [availableCategories, setAvailableCategories] = useState<string[]>([]);

  const menuRef = useOutsideClick(() => {
    if (showMenu) {
      setShowMenu(false);
    }
  });

  useEffect(() => {
    // Extract unique categories from data
    const categories = Array.from(new Set(wordsData.map((w) => w.category)));
    setAvailableCategories(categories.sort());
    shuffleWords();
  }, []);

  const shuffleWords = () => {
    // Filter words based on selected categories
    let filteredWords = wordsData;
    if (!selectedCategories.includes("all")) {
      filteredWords = wordsData.filter((w) =>
        selectedCategories.includes(w.category)
      );
    }

    const shuffled = [...filteredWords].sort(() => Math.random() - 0.5);
    setWords(shuffled);
    setCurrentIndex(0);
    setScore({ correct: 0, total: 0 });
    setDragOffset(0);
    setSwipeDirection(null);
    setFeedback(null);
    setIsFlipped(false);
  };

  const toggleCategory = (category: string) => {
    if (category === "all") {
      setSelectedCategories(["all"]);
    } else {
      setSelectedCategories((prev) => {
        const newCategories = prev.filter((c) => c !== "all");
        if (newCategories.includes(category)) {
          const updated = newCategories.filter((c) => c !== category);
          return updated.length === 0 ? ["all"] : updated;
        } else {
          return [...newCategories, category];
        }
      });
    }
  };

  const applyCategories = () => {
    shuffleWords();
    setShowMenu(false);
  };

  const handleDragStart = (clientX: number): void => {
    if (isAnimating || currentIndex >= words.length) return;
    setIsDragging(true);
    setStartX(clientX);
  };

  const handleDragMove = (clientX: number): void => {
    if (!isDragging) return;

    const diff = clientX - startX;
    setDragOffset(diff);

    if (diff < -50) {
      setSwipeDirection("left");
    } else if (diff > 50) {
      setSwipeDirection("right");
    } else {
      setSwipeDirection(null);
    }
  };

  const handleDragEnd = (): void => {
    if (!isDragging) return;
    setIsDragging(false);

    const diff = Math.abs(dragOffset);

    // If barely moved, treat as a click/tap to flip
    if (diff < 10) {
      setIsFlipped((prev) => !prev);
      setDragOffset(0);
      setSwipeDirection(null);
      return;
    }

    // Otherwise handle as swipe
    if (diff > 100) {
      const direction = dragOffset < 0 ? "left" : "right";
      handleSwipe(direction);
    } else {
      setDragOffset(0);
      setSwipeDirection(null);
    }
  };

  const handleSwipe = (direction: "left" | "right"): void => {
    if (currentIndex >= words.length || isAnimating) return;

    setIsAnimating(true);
    const currentWord = words[currentIndex];
    const isMasculine =
      currentWord.article === "el" || currentWord.article === "los";
    const isFeminine =
      currentWord.article === "la" || currentWord.article === "las";

    const isCorrect =
      (direction === "left" && isMasculine) ||
      (direction === "right" && isFeminine);

    setScore((prev) => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1,
    }));

    setFeedback(isCorrect ? "correct" : "incorrect");

    setTimeout(() => {
      setCurrentIndex((prev) => prev + 1);
      setDragOffset(0);
      setSwipeDirection(null);
      setFeedback(null);
      setIsAnimating(false);
      setIsFlipped(false);
    }, 600);
  };

  const handleKeyPress = (e: KeyboardEvent): void => {
    if (e.key === "ArrowLeft") {
      setDragOffset(-500);
      handleSwipe("left");
    } else if (e.key === "ArrowRight") {
      setDragOffset(500);
      handleSwipe("right");
    }
  };

  useEffect(() => {
    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [currentIndex, words, isAnimating]);

  const isGameOver = currentIndex >= words.length && words.length > 0;
  const currentWord = words[currentIndex];

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <div className="header-top">
            <h1>Spanish Articles</h1>
            <button
              className="menu-button"
              onClick={() => setShowMenu(!showMenu)}
            >
              <HiMenu />
            </button>
          </div>
          <div className="header-info">
            <div className="score">
              <span className="score-label">Score:</span>
              <span className="score-value">
                {score.correct} / {score.total}
              </span>
            </div>
            <div className="category-badge">
              {selectedCategories.includes("all")
                ? "All Categories"
                : selectedCategories
                    .map((c) => c.charAt(0).toUpperCase() + c.slice(1))
                    .join(", ")}
            </div>
          </div>
        </header>

        <Menu
          isOpen={showMenu}
          onClose={() => setShowMenu(false)}
          availableCategories={availableCategories}
          selectedCategories={selectedCategories}
          onToggleCategory={toggleCategory}
          onApply={applyCategories}
          totalWords={wordsData.length}
          wordsData={wordsData}
          menuRef={menuRef}
        />

        {!isGameOver ? (
          currentWord && (
            <GameView
              currentWord={currentWord}
              swipeDirection={swipeDirection}
              isFlipped={isFlipped}
              dragOffset={dragOffset}
              isAnimating={isAnimating}
              onDragStart={handleDragStart}
              onDragMove={handleDragMove}
              onDragEnd={handleDragEnd}
            />
          )
        ) : (
          <EndView
            correct={score.correct}
            total={score.total}
            onPlayAgain={shuffleWords}
          />
        )}

        {!isGameOver && (
          <div
            style={{
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
              alignItems: "center",
            }}
          >
            <ProgressBar
              current={currentIndex + 1}
              total={words.length}
              variant="inline"
            />
            <Button
              onClick={shuffleWords}
              variant="primary"
              color="green"
              size="lg"
            >
              Reset Game
            </Button>
          </div>
        )}

        {feedback && (
          <div className={`feedback ${feedback}`}>
            {feedback === "correct" ? "✓" : "✗"}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
