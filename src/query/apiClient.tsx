import axios from 'axios'
import { BaseResponse } from '@/schemas/shared'
import { accessTokenStore, refreshTokenStore, removeStore } from '@/store'
import { TokenResponse } from './auth'
import { API_URL } from './apiURL'

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  paramsSerializer: {
    indexes: null,
  },
})

apiClient.interceptors.request.use(
  (config) => {
    const accessToken = accessTokenStore.getState()

    if (accessToken) {
      config.headers['Authorization'] = 'Bearer ' + accessToken
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

apiClient.interceptors.response.use(
  (res) => {
    return res
  },
  async (err) => {
    const originalConfig = err.config

    if (originalConfig?.url !== API_URL.LOGIN && err.response) {
      // Access Token was expired
      if (err.response.status === 401 && !originalConfig._retry) {
        originalConfig._retry = true

        try {
          const response = await axios.post<BaseResponse<TokenResponse>>(
            `${process.env.NEXT_PUBLIC_API_URL}${API_URL.REFRESH_TOKEN}`,
            {
              refresh_token: refreshTokenStore.getState(),
            },
          )

          const { access_token, refresh_token } = response.data.data

          accessTokenStore.setState(access_token)
          refreshTokenStore.setState(refresh_token)

          return apiClient(originalConfig)
        } catch (_error) {
          removeStore()

          window.location.replace('/auth/login')
          return Promise.reject(_error)
        }
      }
    }

    return Promise.reject(err)
  },
)

export default apiClient
