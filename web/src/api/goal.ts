import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type {
  UseMutationOptions,
  UseQueryOptions,
} from '@tanstack/react-query';
import { api, createEventKey } from './api';
import type { PageParams, PageResponse } from './types';
import {
  IAddGoalContributionRequest,
  ICreateGoalRequest,
  IGoal,
  IUpdateGoalRequest,
  IUpdateGoalStatusRequest,
} from '@/@types';

export const goalKeys = {
  all: ['goals'] as const,
  detail: (id: string) => ['goals', id] as const,
};

export const getGoals = async (params?: PageParams) => {
  const { data } = await api.get<PageResponse<IGoal>>('/goals', { params });

  return {
    list: data.content,
    page: data.page,
    totalPages: data.totalPages,
    size: data.size,
  };
};

export const useGetGoals = (
  params?: PageParams,
  options?: Omit<
    UseQueryOptions<Awaited<ReturnType<typeof getGoals>>>,
    'queryKey' | 'queryFn'
  >,
) =>
  useQuery({
    queryKey: [...goalKeys.all, params],
    queryFn: () => getGoals(params),
    ...options,
  });

export const getGoalById = async (id: string) => {
  const { data } = await api.get<IGoal>(`/goals/${id}`);
  return data;
};

export const useGetGoalById = (
  id: string,
  options?: Omit<UseQueryOptions<IGoal>, 'queryKey' | 'queryFn'>,
) =>
  useQuery({
    queryKey: goalKeys.detail(id),
    queryFn: () => getGoalById(id),
    enabled: Boolean(id),
    ...options,
  });

export const createGoal = async (body: ICreateGoalRequest) => {
  const { eventKey, ...payload } = body;
  const { data } = await api.post<IGoal>('/goals', payload, {
    headers: { 'Event-Key': eventKey ?? createEventKey() },
  });
  return data;
};

export const useCreateGoal = (
  options?: UseMutationOptions<IGoal, unknown, ICreateGoalRequest>,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createGoal,
    ...options,
    onSuccess: async (...args) => {
      await queryClient.invalidateQueries({ queryKey: goalKeys.all });
      return options?.onSuccess?.(...args);
    },
  });
};

export const updateGoal = async ({
  id,
  body,
}: {
  id: string;
  body: IUpdateGoalRequest;
}) => {
  const { data } = await api.patch<IGoal>(`/goals/${id}`, body);
  return data;
};

export const useUpdateGoal = (
  options?: UseMutationOptions<
    IGoal,
    unknown,
    { id: string; body: IUpdateGoalRequest }
  >,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateGoal,
    ...options,
    onSuccess: async (...args) => {
      await queryClient.invalidateQueries({ queryKey: goalKeys.all });
      return options?.onSuccess?.(...args);
    },
  });
};

export const deleteGoal = async (id: string) => {
  await api.delete(`/goals/${id}`);
};

export const useDeleteGoal = (
  options?: UseMutationOptions<void, unknown, string>,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteGoal,
    ...options,
    onSuccess: async (...args) => {
      await queryClient.invalidateQueries({ queryKey: goalKeys.all });
      return options?.onSuccess?.(...args);
    },
  });
};

export const updateStatusGoal = async ({
  id,
  body,
}: {
  id: string;
  body: IUpdateGoalStatusRequest;
}) => {
  const { data } = await api.patch<IGoal>(`/goals/${id}/status`, body);
  return data;
};

export const useUpdateGoalStatus = (
  options?: UseMutationOptions<
    IGoal,
    unknown,
    { id: string; body: IUpdateGoalStatusRequest }
  >,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateStatusGoal,
    ...options,
    onSuccess: async (...args) => {
      await queryClient.invalidateQueries({ queryKey: goalKeys.all });
      return options?.onSuccess?.(...args);
    },
  });
};

export const addGoalContribution = async ({
  id,
  body,
}: {
  id: string;
  body: IAddGoalContributionRequest;
}) => {
  const { data } = await api.post<IGoal>(`/goals/${id}/contributions`, body);
  return data;
};

export const useAddGoalContribution = (
  options?: UseMutationOptions<
    IGoal,
    unknown,
    { id: string; body: IAddGoalContributionRequest }
  >,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addGoalContribution,
    ...options,
    onSuccess: async (...args) => {
      await queryClient.invalidateQueries({ queryKey: goalKeys.all });
      return options?.onSuccess?.(...args);
    },
  });
};
