// services/schools.ts
import { axios } from "@/utils";
import {
  CREATE_SCHOOL,
  GET_SCHOOLS,
  UPDATE_SCHOOLS,
  DELETE_SCHOOLS,
  GET_MY_SCHOOL, // ✅ new
} from "./endpoints";

// CREATE
export const createSchool = async (values: any) => {
  try {
    const response = await axios.post(CREATE_SCHOOL, values);
    return response.data;
  } catch (error) {
    console.error("Error creating school:", error);
    throw error;
  }
};

// GET ALL
export const getAllSchools = async (queryParams = {}) => {
  const response = await axios.get(GET_SCHOOLS, { params: queryParams });
  return response.data;
};

//  NEW - Get school for logged-in user
export const getMySchool = async () => {
  try {
    const response = await axios.get(GET_MY_SCHOOL);
    return response.data;
  } catch (error) {
    console.error("Error fetching my school:", error);
    throw error;
  }
};

// GET BY ID
export const getSchoolById = async (id: string) => {
  const response = await axios.get(`${GET_SCHOOLS}/${id}`);
  return response.data;
};

// UPDATE
export const updateSchool = async (id: string, data: any) => {
  const res = await axios.put(`${UPDATE_SCHOOLS}/${id}`, data);
  return res.data;
};

// DELETE
export const deleteSchool = async (id: string) => {
  const response = await axios.delete(`${DELETE_SCHOOLS}/${id}`);
  return response.data;
};
