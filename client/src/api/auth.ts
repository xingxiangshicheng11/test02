import { requestApi } from './request'

export function login(account: string, password: string) {
  return requestApi.post<{ token: string; user: any }>('/auth/login', { account, password, loginMethod: 'account' })
}

export function register(params: { phone: string; password: string; name: string; role: string }) {
  return requestApi.post<{ token: string; user: any }>('/auth/register', params)
}

export function fetchCurrentUser() {
  return requestApi.get<any>('/auth/me')
}

export function updateProfile(patch: any) {
  return requestApi.put<any>('/auth/profile', patch)
}

export function changePassword(oldPassword: string, newPassword: string) {
  return requestApi.put<any>('/auth/password', { oldPassword, newPassword })
}
