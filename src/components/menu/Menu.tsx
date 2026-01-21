'use client';

import React from 'react';
import Button from '../button/Button';
import Modal from '../modal/Modal';
import './menu.css';
import { IWord } from '@/interfaces';

interface IMenu {
  isOpen: boolean;
  onClose: () => void;
  availableCategories: string[];
  selectedCategories: string[];
  onToggleCategory: (category: string) => void;
  onApply: () => void;
  totalWords: number;
  wordsData: IWord[];
  menuRef: React.RefObject<HTMLDivElement | null>;
}

export default function Menu({
  isOpen,
  onClose,
  availableCategories,
  selectedCategories,
  onToggleCategory,
  onApply,
  totalWords,
  wordsData,
  menuRef,
}: IMenu) {
  return (
   <Modal
      onClose={onClose}
      isOpen={isOpen}
      title="Choose Categories"
      className="category-menu-modal"
      ref={menuRef}
    >
      <div className="category-menu-content">
        <div className="category-options-scrollable">
          <button
            className={`category-option ${selectedCategories.includes('all') ? 'selected' : ''}`}
            onClick={() => onToggleCategory('all')}
          >
            <span className="category-name">All Categories</span>
            <span className="category-count">{totalWords}</span>
          </button>
          
          {availableCategories.map(category => {
            const count = wordsData.filter(w => w.category === category).length;
            return (
              <button
                key={category}
                className={`category-option ${selectedCategories.includes(category) ? 'selected' : ''}`}
                onClick={() => onToggleCategory(category)}
              >
                <span className="category-name">
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </span>
                <span className="category-count">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="category-menu-footer">
          <Button 
            onClick={onApply} 
            variant="primary" 
            color="green" 
            size="lg" 
            isFullWidth
          >
            Start Game
          </Button>
        </div>
      </div>
    </Modal>
  );
}