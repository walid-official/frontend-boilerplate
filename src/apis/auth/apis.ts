import { axios } from '@/utils';
import {
  CHECK_EMAIL,
  GET_ROLE,
  IS_LOGGEDIN,
  LOGOUT,
  SIGNIN,
  RECEIVE_OTP,
  REFRESH_TOKEN,
  REGISTER,
  SET_PASSWORD,
  VERIFY_EMAIL,
  VERIFY_OTP,
  SEND_OTP,
  GET_USER,
  UPDATE_ACCOUNT,
  FORGOT_PASSWORD,
  RESET_PASSWORD,
} from './endpoints';
import { stallQueries } from '@/utils';
import { GET_ROLE_KEY, GET_USER_KEY, IS_LOGGEDIN_KEY } from './keys';
import { IUser } from '@/interfaces';

//  Auth APIs
export const createUser = async (values: any) => {
  const response = await axios.post(REGISTER, values);
  return response.data;
};

export const verifyOtp = async (identifier: string, otp: string) => {
  const response = await axios.post(VERIFY_OTP, { identifier, otp });
  return response.data;
};

export const sendOtp = async (identifier: string) => {
  const response = await axios.post(SEND_OTP, { identifier });
  return response.data;
};

export const signin = async (values: any) => {
  try {
    const response = await axios.post(SIGNIN, values);

    // Access & Refresh token localStorage 
    if (response.data?.accessToken) {
      localStorage.setItem("access_token", response.data.accessToken);
    }
    if (response.data?.refreshToken) {
      localStorage.setItem("refresh_token", response.data.refreshToken);
    }

    console.log("Signin response:", response.data, "Cookies:", document.cookie);
    return response.data;
  } catch (error) {
    console.error("Error logging in:", error);
    throw error;
  }
};

export const isLoggedIn = async (): Promise<boolean> => {
  try {
    const response = await axios.get(IS_LOGGEDIN);
    return response.data?.isLogged === true;
  } catch (error) {
    console.error("Error checking login status:", error);
    return false;
  }
};

export const getUserRole = async (): Promise<string | null> => {
  try {
    const response = await axios.get(GET_ROLE);
    console.log("API Response (/auth/role):", response.data);
    return response.data?.role || null;
  } catch (error: any) {
    console.error("API Error (/auth/role):", error.message);
    return null;
  }
};

export const getUser = async (): Promise<IUser> => {
  const response = await axios.get<IUser>(GET_USER);
  return response.data; 
};

export const logout = async () => {
  try {
    const response = await axios.post(LOGOUT, {});

    // LocalStorage থেকে token মুছে ফেলো
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");

    await stallQueries(IS_LOGGEDIN_KEY);
    await stallQueries(GET_ROLE_KEY);
    await stallQueries(GET_USER_KEY);

    console.log("Logout response:", response.data, "Cookies:", document.cookie);
    return response.data;
  } catch (error) {
    console.error("Error logging out:", error);
    throw error;
  }
};

export const refreshToken = async () => {
  try {
    const storedRefreshToken = localStorage.getItem("refresh_token");
    let response;

    if (storedRefreshToken) {
      // refresh_token localStorage এ থাকলে body তে পাঠাও
      response = await axios.post(REFRESH_TOKEN, {
        refresh_token: storedRefreshToken,
      });
    } else {
      // refresh_token যদি HttpOnly cookie তে থাকে → axios handle করবে
      response = await axios.post(REFRESH_TOKEN);
    }

    if (response.data?.accessToken) {
      localStorage.setItem("access_token", response.data.accessToken);
    }
    if (response.data?.refreshToken) {
      localStorage.setItem("refresh_token", response.data.refreshToken);
    }

    console.log("Refresh response:", response.data, "Cookies:", document.cookie);
    return response.data;
  } catch (error) {
    console.error("Error refreshing token:", error);

    // refresh fail হলে token মুছে ফেলো
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");

    return null;
  }
};

// 🚀 User Utilities

export const checkEmailValidity = async (email: any) => {
  const response = await axios.post(CHECK_EMAIL, { email });
  return response.data;
};

export const verifyEmail = async (email: string, otp: string) => {
  const response = await axios.post(VERIFY_EMAIL, { email, otp });
  return response.data;
};

export const forgetPassword = async (email: string) => {
  const response = await axios.post(FORGOT_PASSWORD, { email });
  return response.data;
};

export const forgotPasswordOtp = async (
  email: string,
  otp: string,
  removeotp: boolean
) => {
  const response = await axios.post(RECEIVE_OTP, { email, otp, removeotp });
  return response.data;
};

export const forgotPasswordOtpNewPassword = async (
  email: string,
  otp: string,
  password: string
) => {
  const response = await axios.post(SET_PASSWORD, {
    email,
    otp,
    password,
  });
  return response.data;
};

export const updateUserAccount = async (values: any) => {
  const response = await axios.post(UPDATE_ACCOUNT, values);
  return response.data;
};


export const forgotUserPassword = async (email: string) => {
  const response = await axios.post(FORGOT_PASSWORD, { email });
  return response.data;
};


export const resetPasswordByToken = async (token: string, newPassword: string) => {
  const response = await axios.post(RESET_PASSWORD, {
    token,
    newPassword,
  });
  return response.data;
};
