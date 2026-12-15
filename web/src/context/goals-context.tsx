'use client';

import { usePagination } from '@/hooks/use-pagination';
import { createContext, ReactNode, useMemo, useState } from 'react';
import { GoalStatus, IGoal } from '@/@types/IGoal';
import { useGetGoals, useDeleteGoal, useUpdateGoalStatus } from '@/api/goal';

export const GoalsContext = createContext<IGoalsContextProps | undefined>(
  undefined,
);

interface IGoalsContextProps {
  paginatedData: IGoal[];
  page: number;
  totalPages: number;
  selectedGoal: IGoal | null;
  setSelectedGoal: React.Dispatch<React.SetStateAction<IGoal | null>>;
  selectedGoalId: string | null;
  setSelectedGoalId: React.Dispatch<React.SetStateAction<string | null>>;

  totalContributionMonthly: number;
  totalAchieved: number;
  totalOverall: number;
  allGoals: IGoal[];

  handlePageChange: (page: number) => void;

  completeGoal: (id: string) => Promise<unknown>;
}

interface IGoalsProviderProps {
  children: ReactNode;
}

export function GoalsProvider({ children }: IGoalsProviderProps) {
  const { data } = useGetGoals({ size: 100 });
  const goals = data?.list ?? [];
  const deleteMutation = useDeleteGoal();
  const statusMutation = useUpdateGoalStatus();
  const [selectedGoal, setSelectedGoal] = useState<IGoal | null>(null);
  const [selectedGoalId, setSelectedGoalId] = useState<string | null>(null);
  const itemsPerPage = 7;

  const { page, totalPages, handlePageChange, paginatedData } = usePagination(
    goals,
    itemsPerPage,
  );

  const totalContributionMonthly = useMemo(
    () => goals.reduce((acc, item) => item.monthlyContribution + acc, 0),
    [goals],
  );

  const totalAchieved = useMemo(
    () => goals.reduce((acc, goal) => acc + goal.amountSaved, 0),
    [goals],
  );

  const totalOverall = useMemo(
    () => goals.reduce((acc, goal) => acc + goal.targetValue, 0),
    [goals],
  );

  const completeGoal = (id: string) =>
    statusMutation.mutateAsync({ id, body: { status: GoalStatus.COMPLETED } });
  const deleteGoal = (id: string) => deleteMutation.mutateAsync(id);

  const contextValue = {
    paginatedData,
    page,
    totalPages,
    selectedGoal,
    setSelectedGoal,
    selectedGoalId,
    setSelectedGoalId,
    allGoals: goals,
    totalContributionMonthly,
    totalAchieved,
    totalOverall,
    handlePageChange,
    deleteGoal,
    completeGoal,
  };

  return (
    <GoalsContext.Provider value={contextValue}>
      {children}
    </GoalsContext.Provider>
  );
}
