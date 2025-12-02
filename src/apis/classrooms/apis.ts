import { axios } from "@/utils";
import { CREATE_CLASSROOM, GET_CLASSROOMS } from "./endpoints";


// CREATE
export const createClassroom = async (values: any) => {
  try {
    const response = await axios.post(CREATE_CLASSROOM, values);
    return response.data;
  } catch (error) {
    console.error('Error creating school:', error);
    throw error;
  }
};

export const getAllClassrooms = async (queryParams = {}) => {
  const response = await axios.get(GET_CLASSROOMS, { params: queryParams });
  return response.data;
};