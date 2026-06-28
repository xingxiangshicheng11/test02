import { requestApi } from './request'

export function banUser(userId: string) {
  return requestApi.put<any>(`/admin/users/${userId}/ban`)
}

export function verifySitter(sitterId: string) {
  return requestApi.put<any>(`/admin/sitters/${sitterId}/verify`)
}

export function rejectSitter(sitterId: string) {
  return requestApi.put<any>(`/admin/sitters/${sitterId}/reject`)
}

export function manageOrder(orderId: string, action: string) {
  return requestApi.put<any>(`/admin/orders/${orderId}/${action}`)
}

export function deleteBanner(bannerId: string) {
  return requestApi.delete(`/admin/banners/${bannerId}`)
}

export function saveSettings(settings: any) {
  return requestApi.put<any>('/admin/settings', settings)
}
