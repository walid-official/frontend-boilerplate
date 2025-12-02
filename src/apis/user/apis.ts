import { axios } from '@/utils';
import { ALL_STUDENTS, ALL_USERS,ALL_USERS_Filters,USER_ASSIGN_ADMIN } from './endpoints';
import { IUser } from '@/interfaces/user.interface';

export const createAssignAdmin = async (value: any) => {
  const response = await axios.post(USER_ASSIGN_ADMIN, value);
  return response.data;
};

export const getAllFilerUsers = async (queryParams = {}) => {
  const response = await axios.get(`${ALL_USERS_Filters}`, {
    params: queryParams,
  });
  return response.data;
};

export const getAllStudents = async (queryParams = {}) => {
  const response = await axios.get(`${ALL_STUDENTS}`, {
    params: queryParams,
  });
  return response.data;
};

export const getUserById = async (id?:string): Promise<IUser | null> => {
  if (!id) return null;

  const response = await axios.get<IUser>(`${ALL_USERS}/${id}`);
  return response.data;
};



// export const getUserCount = async (queryParams = {}) => {
//   const response = await axios.get(`${USER}/count`, {
//     params: queryParams,
//   });
//   return response.data;
// };

// export const getUserOption = async (queryParams = {}) => {
//   const response = await axios.get(`${USER}/options`, {
//     params: queryParams,
//   });
//   return response.data;
// };


// export const createUser = async (value: any) => {
//   const response = await axios.post(`${USER}/adduser`, value);
//   return response.data;
// };

// export const updateBankDetails = async (value: any) => {
//   const response = await axios.put(`${USER}/add-bank-info`, value);
//   return response.data;
// };

// export const updateUser = async (id: number, value: any) => {
//   const response = await axios.put(`${USER}/adduser/${id}`, value);
//   return response.data;
// };

// export const deleteUser = async (id: number | string) => {
//   const response = await axios.delete(`${USER}/${id}`);
//   return response.data;
// };