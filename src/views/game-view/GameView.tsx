'use client';

import Card from '@/components/card/Card';
import { HiOutlineArrowSmLeft, HiOutlineArrowSmRight } from 'react-icons/hi';
import './game-view.css';

interface Word {
  word: string;
  article: string;
  translation?: string;
  category: string;
}

interface GameViewProps {
  currentWord: Word;
  swipeDirection: 'left' | 'right' | null;
  isFlipped: boolean;
  dragOffset: number;
  isAnimating: boolean;
  onDragStart: (clientX: number) => void;
  onDragMove: (clientX: number) => void;
  onDragEnd: () => void;
}

export default function GameView({
  currentWord,
  swipeDirection,
  isFlipped,
  dragOffset,
  isAnimating,
  onDragStart,
  onDragMove,
  onDragEnd,
}: GameViewProps) {
  return (
    <>
      <div className="instructions">
        <div className="instruction-item masculine">
          <span className="arrow"><HiOutlineArrowSmLeft /></span>
          <div>
            <strong>Masculine</strong>
            <span className="articles">el / los</span>
          </div>
        </div>
        <div className="instruction-item feminine">
          <span className="arrow"><HiOutlineArrowSmRight /></span>
          <div>
            <strong>Feminine</strong>
            <span className="articles">la / las</span>
          </div>
        </div>
      </div>

      <div className="card-container">
        <Card
          word={currentWord.word}
          translation={currentWord.translation}
          swipeDirection={swipeDirection}
          isFlipped={isFlipped}
          dragOffset={dragOffset}
          isAnimating={isAnimating}
          onMouseDown={(e) => onDragStart(e.clientX)}
          onMouseMove={(e) => onDragMove(e.clientX)}
          onMouseUp={onDragEnd}
          onMouseLeave={onDragEnd}
          onTouchStart={(e) => {
            e.preventDefault();
            onDragStart(e.touches[0].clientX);
          }}
          onTouchMove={(e) => {
            e.preventDefault();
            onDragMove(e.touches[0].clientX);
          }}
          onTouchEnd={(e) => {
            e.preventDefault();
            onDragEnd();
          }}
        />
      </div>
    </>
  );
}