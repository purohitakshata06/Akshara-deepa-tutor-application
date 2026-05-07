'use client';

import { useState, useEffect } from 'react';

export interface ProgressState {
  completedChapters: string[];
  quizScores: Record<string, number>; // chapterId -> percentage
  dailyGoalReached: boolean;
  lastActive: string; // ISO date
}

const DEFAULT_STATE: ProgressState = {
  completedChapters: [],
  quizScores: {},
  dailyGoalReached: false,
  lastActive: new Date().toISOString(),
};

export function useAppStore() {
  const [state, setState] = useState<ProgressState>(DEFAULT_STATE);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('akshara_deepa_progress');
    if (saved) {
      try {
        setState(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load state", e);
      }
    }
    setIsLoaded(true);
  }, []);

  const saveState = (newState: ProgressState) => {
    setState(newState);
    localStorage.setItem('akshara_deepa_progress', JSON.stringify(newState));
  };

  const toggleChapter = (chapterId: string) => {
    const completedChapters = state.completedChapters.includes(chapterId)
      ? state.completedChapters.filter(id => id !== chapterId)
      : [...state.completedChapters, chapterId];
    
    saveState({ ...state, completedChapters });
  };

  const updateQuizScore = (chapterId: string, score: number) => {
    const quizScores = { ...state.quizScores, [chapterId]: Math.max(state.quizScores[chapterId] || 0, score) };
    saveState({ ...state, quizScores });
  };

  const setDailyGoal = (reached: boolean) => {
    saveState({ ...state, dailyGoalReached: reached });
  };

  return { state, isLoaded, toggleChapter, updateQuizScore, setDailyGoal };
}