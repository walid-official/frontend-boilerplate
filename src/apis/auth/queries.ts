import { useMutation, useQuery } from '@tanstack/react-query';
import { CREATE_USER, GET_ROLE_KEY, GET_USER_KEY, IS_LOGGEDIN_KEY, SIGNIN } from './keys';
import { createUser, getUser, getUserRole, isLoggedIn, logout, updateUserAccount, verifyOtp, sendOtp, forgotUserPassword, resetPasswordByToken} from './apis';
import { signin } from '@/apis';
import { IUser } from '@/interfaces';

export const useAuthCreateUser = () => {
  return useMutation({
    mutationKey: [CREATE_USER],
    mutationFn: async (data: any) => await createUser(data),
  });
};

export const useSigninUser = () => {
  return useMutation({
    mutationKey: [SIGNIN],
    mutationFn: async (data: any) => await signin(data),
  });
};


export const useIsLoggedInQuery = () => {
  return useQuery({
    queryKey: [IS_LOGGEDIN_KEY],
    queryFn: async () => await isLoggedIn(),
    staleTime: Infinity,
  });
};

export const useGetUserRoleQuery = () => {
  return useQuery({
    queryKey: [GET_ROLE_KEY],
    queryFn: getUserRole,
    staleTime: Infinity,
  });
};



export const useLogout = () => {
  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      window.location.href = '/signin';
    },
    onError: (err) => {
      console.error('Logout failed:', err);
    },
  });
};


export const useGetUser = () => {
  return useQuery<IUser>({
    queryKey: ["getUser"],
    queryFn: getUser,
  });
};


export const useUpdateUserAccount = () => {
  return useMutation({
    mutationFn: async (data: any) => {
      return await updateUserAccount(data);
    },
  });
};

export const useResetUserPassword = () => {
  return useMutation({
    mutationFn: (email: string) => forgotUserPassword(email),
  });
};


export const useVerifyOtp = () => {
  return useMutation({
    mutationFn: async (data: { identifier: string; otp: string }) => {
      return await verifyOtp(data.identifier, data.otp);
    },
  });
};

export const useSendOtp = () => {
  return useMutation({
    mutationFn: async (identifier: string) => {
      return await sendOtp(identifier);
    },
  });
};

export const useResetPasswordByToken = () => {
  return useMutation({
    mutationFn: (data: { token: string; newPassword: string }) =>
      resetPasswordByToken(data.token, data.newPassword),
  });
};
