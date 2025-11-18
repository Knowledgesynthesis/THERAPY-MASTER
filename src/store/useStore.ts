import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Condition, CaseScenario, Assessment, UserProgress } from '@/types';
import { conditionsData } from '@/data/conditions';
import { caseScenariosData } from '@/data/cases';
import { assessmentsData } from '@/data/assessments';

interface AppState {
  // Theme
  darkMode: boolean;
  toggleDarkMode: () => void;

  // Data
  conditions: Condition[];
  cases: CaseScenario[];
  assessments: Assessment[];

  // User Progress
  userProgress: UserProgress;
  updateProgress: (progress: Partial<UserProgress>) => void;
  completeAssessment: (assessmentId: string, score: number) => void;
  completeCase: (caseId: string) => void;
  studyCondition: (conditionId: string) => void;

  // UI State
  selectedCondition: string | null;
  setSelectedCondition: (id: string | null) => void;
  sidebarOpen: boolean;
  toggleSidebar: () => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      // Theme
      darkMode: true,
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),

      // Data
      conditions: conditionsData,
      cases: caseScenariosData,
      assessments: assessmentsData,

      // User Progress
      userProgress: {
        assessmentScores: {},
        completedCases: [],
        conditionsStudied: [],
        lastAccessed: new Date().toISOString(),
        masteryLevels: {},
      },

      updateProgress: (progress) =>
        set((state) => ({
          userProgress: {
            ...state.userProgress,
            ...progress,
            lastAccessed: new Date().toISOString(),
          },
        })),

      completeAssessment: (assessmentId, score) =>
        set((state) => ({
          userProgress: {
            ...state.userProgress,
            assessmentScores: {
              ...state.userProgress.assessmentScores,
              [assessmentId]: score,
            },
            lastAccessed: new Date().toISOString(),
          },
        })),

      completeCase: (caseId) =>
        set((state) => ({
          userProgress: {
            ...state.userProgress,
            completedCases: [...new Set([...state.userProgress.completedCases, caseId])],
            lastAccessed: new Date().toISOString(),
          },
        })),

      studyCondition: (conditionId) =>
        set((state) => ({
          userProgress: {
            ...state.userProgress,
            conditionsStudied: [...new Set([...state.userProgress.conditionsStudied, conditionId])],
            lastAccessed: new Date().toISOString(),
          },
        })),

      // UI State
      selectedCondition: null,
      setSelectedCondition: (id) => set({ selectedCondition: id }),
      sidebarOpen: true,
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
    }),
    {
      name: 'therapy-master-storage',
      partialize: (state) => ({
        darkMode: state.darkMode,
        userProgress: state.userProgress,
      }),
    }
  )
);
