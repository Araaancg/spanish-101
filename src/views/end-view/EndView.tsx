"use client";

import Button from "@/components/button/Button";
import "./end-view.css";

interface EndViewProps {
  correct: number;
  total: number;
  onPlayAgain: () => void;
}

export default function EndView({ correct, total, onPlayAgain }: EndViewProps) {
  const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;

  return (
    <div className="end-view">
      <h2>Game Complete!</h2>
      <div className="final-score">
        <div className="score-number">
          {correct} / {total}
        </div>
        <div className="percentage">{percentage}%</div>
      </div>
      <Button onClick={onPlayAgain} variant="primary" color="green" size="lg">
        Play Again
      </Button>
    </div>
  );
}
