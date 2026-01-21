export interface IWord {
  word: string;
  article: string;
  translation?: string;
  category: string;
}

export interface IScore {
  correct: number;
  total: number;
}

export type TSwipeDirection = 'left' | 'right' | null;
export type TFeedback = 'correct' | 'incorrect' | null;