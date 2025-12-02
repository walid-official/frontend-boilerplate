import { useMutation, useQuery } from "@tanstack/react-query";
import { CLASSROOM_CREATION, GET_ALL_CLASSROOMS } from "./keys";
import { createClassroom, getAllClassrooms } from "./apis";
import { STALE_TIME } from "@/constants";

export const useCreateClassroom = () => {
  return useMutation({
    mutationKey: [CLASSROOM_CREATION],
    mutationFn: (data: any) => createClassroom(data),
  });
};

export const useGetAllClassrooms = (queryParams = {}) => {
  return useQuery({
    queryKey: [GET_ALL_CLASSROOMS, queryParams],
    queryFn: () => getAllClassrooms(queryParams),
    staleTime: STALE_TIME,
  });
};