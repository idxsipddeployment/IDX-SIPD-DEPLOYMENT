import { UseMutationOptions, useMutation, useQuery } from '@tanstack/react-query'
import { ForgotPassword, Login, Profile } from '@/schemas/auth'
import apiClient from './apiClient'
import { BaseResponse } from '@/schemas/shared'
import { toast } from '@/components/ui/alert/toast'
import { API_URL } from './apiURL'

export interface TokenResponse {
  access_token: string
  access_token_expired_at: string
  refresh_token: string
  refresh_token_expired_at: string
}

export const useLogin = ({ onSuccess, ...options }: Omit<UseMutationOptions<any, any, Login>, 'mutationFn'>) => {
  return useMutation({
    mutationKey: ['login'],
    mutationFn: (data) => apiClient.post(API_URL.LOGIN, data),
    onSuccess(data, variables, context) {
      onSuccess?.(data, variables, context)
    },
    ...options,
  })
}

export const useLogout = ({ onSuccess, ...options }: Omit<UseMutationOptions<any, any, any>, 'mutationFn'>) => {
  return useMutation({
    mutationKey: ['logout'],
    mutationFn: () => apiClient.post(API_URL.LOGOUT),
    onSuccess(data, variables, context) {
      onSuccess?.(data, variables, context)
    },
    ...options,
  })
}

export const useForgotPassword = ({
  onSuccess,
  ...options
}: Omit<UseMutationOptions<any, any, ForgotPassword>, 'mutationFn'>) => {
  return useMutation({
    mutationKey: ['forgot-password'],
    mutationFn: (data) => apiClient.post(API_URL.FORGOT_PASSWORD, data),
    onSuccess(data, variables, context) {
      onSuccess?.(data, variables, context)

      toast.success({ title: data?.data?.message })
    },
    ...options,
  })
}

export const useCheckResetToken = ({ token, email }: { token: string; email: string }) => {
  return useQuery({
    queryKey: ['reset-token', token, email],
    queryFn: () =>
      apiClient.get(API_URL.RESET_PASSWORD, {
        params: {
          email,
          token,
        },
      }),
    enabled: !!token && !!email,
  })
}

export const useResetPassword = ({
  onSuccess,
  ...options
}: Omit<
  UseMutationOptions<
    any,
    any,
    {
      email: string
      password: string
      token: string
    }
  >,
  'mutationFn'
>) => {
  return useMutation({
    mutationKey: ['reset-password'],
    mutationFn: (data) => apiClient.post(API_URL.RESET_PASSWORD, data),
    onSuccess(data, variables, context) {
      onSuccess?.(data, variables, context)
    },
    ...options,
  })
}

export const useGetProfile = () => {
  return useQuery({
    queryKey: ['profile'],
    queryFn: () => apiClient.get<BaseResponse<Profile>>(API_URL.PROFILE),
  })
}
