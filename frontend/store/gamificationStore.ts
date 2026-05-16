import { create } from 'zustand';
import { UserAchievement } from '@/types';

interface GamificationState {
  xp: number;
  level: number;
  streak: number;
  achievements: UserAchievement[];
  nextLevelXP: number;
  isLoading: boolean;

  // Actions
  setXP: (xp: number) => void;
  setLevel: (level: number) => void;
  setStreak: (streak: number) => void;
  setAchievements: (achievements: UserAchievement[]) => void;
  addXP: (amount: number) => void;
  addAchievement: (achievement: UserAchievement) => void;
  setLoading: (loading: boolean) => void;
}

// XP required for each level
const XP_PER_LEVEL: Record<number, number> = {
  1: 100,
  2: 300,
  3: 600,
  4: 1000,
  5: 1500,
  6: 2100,
  7: 2800,
  8: 3600,
  9: 4500,
  10: 5500,
};

export const useGamificationStore = create<GamificationState>((set, get) => ({
  xp: 0,
  level: 1,
  streak: 0,
  achievements: [],
  nextLevelXP: 100,
  isLoading: false,

  setXP: (xp) => {
    const currentLevel = calculateLevel(xp);
    const nextLevel = calculateNextLevelXP(currentLevel);
    set({
      xp,
      level: currentLevel,
      nextLevelXP: nextLevel,
    });
  },

  setLevel: (level) =>
    set({
      level,
    }),

  setStreak: (streak) =>
    set({
      streak,
    }),

  setAchievements: (achievements) =>
    set({
      achievements,
    }),

  addXP: (amount) => {
    const { xp } = get();
    const newXP = xp + amount;
    const currentLevel = calculateLevel(newXP);
    const nextLevel = calculateNextLevelXP(currentLevel);

    set({
      xp: newXP,
      level: currentLevel,
      nextLevelXP: nextLevel,
    });
  },

  addAchievement: (achievement) => {
    set((state) => ({
      achievements: [...state.achievements, achievement],
    }));
  },

  setLoading: (loading) =>
    set({
      isLoading: loading,
    }),
}));

// Helper functions
function calculateLevel(xp: number): number {
  let level = 1;
  let totalXP = 0;

  for (let i = 1; i <= 10; i++) {
    totalXP += XP_PER_LEVEL[i];
    if (xp >= totalXP) {
      level = i + 1;
    } else {
      break;
    }
  }

  return Math.min(level, 10);
}

function calculateNextLevelXP(currentLevel: number): number {
  let totalXP = 0;
  for (let i = 1; i <= currentLevel; i++) {
    totalXP += XP_PER_LEVEL[i];
  }
  return totalXP;
}
