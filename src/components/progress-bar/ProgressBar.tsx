'use client';

import React from 'react';
import './progress-bar.css';

interface ProgressBarProps {
  current: number;
  total: number;
  variant?: 'absolute' | 'inline';
}

export default function ProgressBar({ current, total, variant = 'absolute' }: ProgressBarProps) {
  return (
    <div className={`progress-indicator ${variant}`}>
      {current} / {total}
    </div>
  );
}