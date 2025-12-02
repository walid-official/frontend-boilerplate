// hooks.ts
import { useMutation, useQuery } from '@tanstack/react-query';
import {
  createSchool,
  getAllSchools,
  getSchoolById,
  updateSchool,
  deleteSchool,
  getMySchool, 
} from './apis';
import {
  GET_ALL_SCHOOLS,
  GET_SINGLE_SCHOOL,
  SCHOOL_CREATION,
  SCHOOL_UPDATE,
  SCHOOL_DELETE,
} from './keys';
import { STALE_TIME } from '@/constants';

// CREATE
export const useCreateSchool = () => {
  return useMutation({
    mutationKey: [SCHOOL_CREATION],
    mutationFn: (data: any) => createSchool(data),
  });
};

// GET ALL
export const useGetAllSchools = (queryParams = {}) => {
  return useQuery({
    queryKey: [GET_ALL_SCHOOLS, queryParams],
    queryFn: () => getAllSchools(queryParams),
    staleTime: STALE_TIME,
  });
};

// NEW - GET SCHOOL FOR LOGGED-IN USER
export const useGetMySchool = () => {
  return useQuery({
    queryKey: ['my_school'],
    queryFn: () => getMySchool(),
    staleTime: STALE_TIME,
  });
};

// GET BY ID
export const useGetSchoolById = (id: string) => {
  return useQuery({
    queryKey: [GET_SINGLE_SCHOOL, id],
    queryFn: () => getSchoolById(id),
    enabled: !!id,
    staleTime: STALE_TIME,
  });
};

// UPDATE
export const useUpdateSchool = () => {
  return useMutation({
    mutationKey: [SCHOOL_UPDATE],
    mutationFn: ({ id, data }: { id: string; data: any }) =>
      updateSchool(id, data),
  });
};

// DELETE
export const useDeleteSchool = () => {
  return useMutation({
    mutationKey: [SCHOOL_DELETE],
    mutationFn: (id: string) => deleteSchool(id),
  });
};
