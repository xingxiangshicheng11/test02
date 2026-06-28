import { requestApi } from './request'

export function getSitters(params?: string) {
  return requestApi.get<any[]>(`/sitters${params ? '?' + params : ''}`)
}

export function getSitterDetail(id: string) {
  return requestApi.get<any>(`/sitters/${id}`)
}

export function getSitterApplication() {
  return requestApi.get<any>('/sitter/application')
}

export function applySitter(data: any) {
  return requestApi.post<any>('/sitter/apply', data)
}

export function updateSitterProfile(data: any) {
  return requestApi.put<any>('/sitter/profile', data)
}

export function updateService(id: string, data: any) {
  return requestApi.put<any>(`/services/${id}`, data)
}

export function toggleService(id: string) {
  return requestApi.put<any>(`/services/${id}/toggle`)
}

export function favoriteSitter(id: string) {
  return requestApi.post<any>(`/sitters/${id}/favorite`)
}
