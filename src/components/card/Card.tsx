'use client';

import React from 'react';
import './card.css';

interface CardProps {
  word: string;
  translation?: string;
  swipeDirection: 'left' | 'right' | null;
  isFlipped: boolean;
  dragOffset: number;
  isAnimating: boolean;
  onMouseDown: (e: React.MouseEvent) => void;
  onMouseMove: (e: React.MouseEvent) => void;
  onMouseUp: () => void;
  onMouseLeave: () => void;
  onTouchStart: (e: React.TouchEvent) => void;
  onTouchMove: (e: React.TouchEvent) => void;
  onTouchEnd: (e: React.TouchEvent) => void;
}

export default function Card({
  word,
  translation,
  swipeDirection,
  isFlipped,
  dragOffset,
  isAnimating,
  onMouseDown,
  onMouseMove,
  onMouseUp,
  onMouseLeave,
  onTouchStart,
  onTouchMove,
  onTouchEnd,
}: CardProps) {
  return (
    <div
      className={`card ${swipeDirection ? `swiping-${swipeDirection}` : ''} ${
        isAnimating ? 'animating' : ''
      } ${isFlipped ? 'flipped' : ''}`}
      style={{
        transform: `translateX(${dragOffset}px) rotate(${dragOffset / 20}deg)`,
      }}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseLeave}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      <div className="card-inner">
        <div className="card-front">
          <div className="card-content">
            <h2 className="word">{word}</h2>
            {swipeDirection && (
              <span className="hint">
                {swipeDirection === 'left' ? 'MASCULINE' : 'FEMININE'}
              </span>
            )}
          </div>
        </div>
        <div className="card-back">
          <div className="card-content">
            <h2 className="word">{translation}</h2>
            <p className="translation-label">Translation</p>
          </div>
        </div>
      </div>
    </div>
  );
}