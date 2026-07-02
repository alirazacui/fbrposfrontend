import axiosInstance from '@/apis/axiosInstance'

export interface LoginCredentials {
  email: string
  password: string
}

export interface TokenResponse {
  access: string
  refresh: string
}

export interface AuthUser {
  id: number
  email: string
  username: string
  first_name: string
  last_name: string
  role: string
  status: string
  company_id?: number
}

export const authAPI = {
  login: (credentials: LoginCredentials) =>
    axiosInstance.post<TokenResponse>('/auth/login/', credentials),

  logout: (refreshToken: string) => axiosInstance.post('/auth/logout/', { refresh: refreshToken }),

  getCurrentUser: () =>
    axiosInstance.get<AuthUser>('/me/me/'),

  refreshToken: (refreshToken: string) =>
    axiosInstance.post<TokenResponse>('/auth/refresh/', { refresh: refreshToken }),

  changePassword: (oldPassword: string, newPassword: string) =>
    axiosInstance.post('/me/password/', { old_password: oldPassword, new_password: newPassword }),
}
