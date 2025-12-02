import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { STALE_TIME } from '@/constants';
import {createAssignAdmin,getAllFilerUsers, getAllStudents, getUserById} from './apis';

import {
 ASSIGN_ADMIN,
  GET_ALL_STUDENTS,
  GET_ALL_USER,
  GET_USER_BY_ID,
} from './keys';
import { IUser } from '@/interfaces/user.interface';

export const useAssignAdminUser = () => {
  const queryClient = useQueryClient(); 
  return useMutation({
    mutationKey: [ASSIGN_ADMIN],
    mutationFn: async (data: any) => await createAssignAdmin(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [ASSIGN_ADMIN] });
    },
  });
};

export const useGetAllFilerUsers = (queryParams = {}) => {
  return useQuery({
    queryKey: [GET_ALL_USER, queryParams],
    queryFn: async () => await getAllFilerUsers(queryParams),
    staleTime: STALE_TIME,
  });
};

export const useGetAllStudents = (queryParams = {}) => {
  return useQuery({
    queryKey: [GET_ALL_STUDENTS, queryParams],
    queryFn: async () => await getAllStudents(queryParams),
    staleTime: STALE_TIME,
  });
};

export const useGetUserById = (id?: string) => {
  return useQuery<IUser | null>({
    queryKey: [GET_USER_BY_ID, id],
    queryFn: async () => await getUserById(id),
    staleTime: STALE_TIME,
    enabled: !!id, // only fetch if id exists
  });
};

// export const useGetUserCount = (queryParams = {}) => {
//   return useQuery({
//     queryKey: [GET_ALL_USER_COUNT, queryParams],
//     queryFn: async () => await getUserCount(queryParams),
//     staleTime: STALE_TIME,
//   });
// };

// export const useGetUserOption = (queryParams = {}) => {
//   return useQuery({
//     queryKey: [GET_ALL_USER_OPTION, queryParams],
//     queryFn: async () => await getUserOption(queryParams),
//     staleTime: STALE_TIME,
//   });
// };

// export const useGetUserById = (id?: number | string, queryParams = {}) => {
//   return useQuery({
//     queryKey: [GET_USER_BY_ID, id, queryParams],
//     queryFn: async () => await getUserById(id, queryParams),
//     staleTime: STALE_TIME,
//   });
// };

// export const useCreateUser = () => {
//   return useMutation({
//     mutationKey: [CREATE_USER],
//     mutationFn: async (data: any) => await createUser(data),
//   });
// };

// export const useUpdateUserBankDetails = () => {
//   return useMutation({
//     mutationKey: [BANK_USER],
//     mutationFn: async (data: any) => await updateBankDetails(data),
//   });
// };

// export const useUpdateUser = () => {
//   return useMutation({
//     mutationKey: [UPDATE_USER],
//     mutationFn: async (data: any) => await updateUser(data.id, data),
//   });
// };

// export const useDeleteUser = () => {
//   return useMutation({
//     mutationKey: [DELETE_USER],
//     mutationFn: async (id: number | string) => await deleteUser(id),
//   });
// };