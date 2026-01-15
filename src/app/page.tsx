'use client';

import React, { useState, useEffect } from 'react';
import './App.css';
import './Card.css';
import wordsData from '@/app/data/words.json';

interface Word {
  word: string;
  article: string;
  translation?: string;
}

interface Score {
  correct: number;
  total: number;
}

type SwipeDirection = 'left' | 'right' | null;
type Feedback = 'correct' | 'incorrect' | null;

function App() {
  const [words, setWords] = useState<Word[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [score, setScore] = useState<Score>({ correct: 0, total: 0 });
  const [swipeDirection, setSwipeDirection] = useState<SwipeDirection>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragOffset, setDragOffset] = useState<number>(0);
  const [startX, setStartX] = useState<number>(0);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);

  useEffect(() => {
    shuffleWords();
  }, []);

  const shuffleWords = () => {
    const shuffled = [...wordsData].sort(() => Math.random() - 0.5);
    setWords(shuffled);
    setCurrentIndex(0);
    setScore({ correct: 0, total: 0 });
    setDragOffset(0);
    setSwipeDirection(null);
    setFeedback(null);
    setIsFlipped(false);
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
      setSwipeDirection('left');
    } else if (diff > 50) {
      setSwipeDirection('right');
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
      setIsFlipped(prev => !prev);
      setDragOffset(0);
      setSwipeDirection(null);
      return;
    }

    // Otherwise handle as swipe
    if (diff > 100) {
      const direction = dragOffset < 0 ? 'left' : 'right';
      handleSwipe(direction);
    } else {
      setDragOffset(0);
      setSwipeDirection(null);
    }
  };

  const handleSwipe = (direction: 'left' | 'right'): void => {
    if (currentIndex >= words.length || isAnimating) return;

    setIsAnimating(true);
    const currentWord = words[currentIndex];
    const isMasculine = currentWord.article === 'el' || currentWord.article === 'los';
    const isFeminine = currentWord.article === 'la' || currentWord.article === 'las';
    
    const isCorrect = 
      (direction === 'left' && isMasculine) || 
      (direction === 'right' && isFeminine);

    setScore(prev => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1
    }));

    setFeedback(isCorrect ? 'correct' : 'incorrect');

    setTimeout(() => {
      setCurrentIndex(prev => prev + 1);
      setDragOffset(0);
      setSwipeDirection(null);
      setFeedback(null);
      setIsAnimating(false);
      setIsFlipped(false);
    }, 600);
  };

  const handleKeyPress = (e: KeyboardEvent): void => {
    if (e.key === 'ArrowLeft') {
      setDragOffset(-500);
      handleSwipe('left');
    } else if (e.key === 'ArrowRight') {
      setDragOffset(500);
      handleSwipe('right');
    }
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentIndex, words, isAnimating]);

  const isGameOver = currentIndex >= words.length && words.length > 0;
  const currentWord = words[currentIndex];
  const percentage = score.total > 0 ? Math.round((score.correct / score.total) * 100) : 0;

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>Spanish Articles</h1>
          <div className="score">
            <span className="score-label">Score:</span>
            <span className="score-value">{score.correct} / {score.total}</span>
          </div>
        </header>

        {!isGameOver ? (
          <>
            <div className="instructions">
              <div className="instruction-item masculine">
                <span className="arrow">←</span>
                <div>
                  <strong>Masculine</strong>
                  <span className="articles">el / los</span>
                </div>
              </div>
              <div className="instruction-item feminine">
                <span className="arrow">→</span>
                <div>
                  <strong>Feminine</strong>
                  <span className="articles">la / las</span>
                </div>
              </div>
            </div>

            <div className="card-container">
              {currentWord && (
                <div
                  className={`card ${swipeDirection ? `swiping-${swipeDirection}` : ''} ${
                    isAnimating ? 'animating' : ''
                  } ${isFlipped ? 'flipped' : ''}`}
                  style={{
                    transform: `translateX(${dragOffset}px) rotate(${dragOffset / 20}deg)`,
                  }}
                  onMouseDown={(e) => handleDragStart(e.clientX)}
                  onMouseMove={(e) => handleDragMove(e.clientX)}
                  onMouseUp={handleDragEnd}
                  onMouseLeave={handleDragEnd}
                  onTouchStart={(e) => {
                    e.preventDefault();
                    handleDragStart(e.touches[0].clientX);
                  }}
                  onTouchMove={(e) => {
                    e.preventDefault();
                    handleDragMove(e.touches[0].clientX);
                  }}
                  onTouchEnd={(e) => {
                    e.preventDefault();
                    handleDragEnd();
                  }}
                >
                  <div className="card-inner">
                    <div className="card-front">
                      <div className="card-content">
                        <h2 className="word">{currentWord.word}</h2>
                        {swipeDirection && (
                          <span className="hint">
                            {swipeDirection === 'left' ? 'MASCULINE' : 'FEMININE'}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="card-back">
                      <div className="card-content">
                        <h2 className="word">{currentWord.translation}</h2>
                        <p className="translation-label">Translation</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {feedback && (
              <div className={`feedback ${feedback}`}>
                {feedback === 'correct' ? '✓' : '✗'}
              </div>
            )}
          </>
        ) : (
          <div className="game-over">
            <h2>Game Complete!</h2>
            <div className="final-score">
              <div className="score-number">{score.correct} / {score.total}</div>
              <div className="percentage">{percentage}%</div>
            </div>
          </div>
        )}

        <button className="reset-button" onClick={shuffleWords}>
          {isGameOver ? 'Play Again' : 'Reset Game'}
        </button>
      </div>
    </div>
  );
}

export default App;