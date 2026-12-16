'use client';

import { createContext, ReactNode, useState } from 'react';
import { IGoal } from '@/@types/IGoal';

export const GoalsContext = createContext<IGoalsContextProps | undefined>(
  undefined,
);

interface IGoalsContextProps {
  selectedGoal: IGoal | null;
  setSelectedGoal: React.Dispatch<React.SetStateAction<IGoal | null>>;
  selectedGoalId: string | null;
  setSelectedGoalId: React.Dispatch<React.SetStateAction<string | null>>;
}

interface IGoalsProviderProps {
  children: ReactNode;
}

export function GoalsProvider({ children }: IGoalsProviderProps) {
  const [selectedGoal, setSelectedGoal] = useState<IGoal | null>(null);
  const [selectedGoalId, setSelectedGoalId] = useState<string | null>(null);

  const contextValue = {
    selectedGoal,
    setSelectedGoal,
    selectedGoalId,
    setSelectedGoalId,
  };

  return (
    <GoalsContext.Provider value={contextValue}>
      {children}
    </GoalsContext.Provider>
  );
}
