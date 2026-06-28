import { requestApi } from './request'

export function getAddresses() {
  return requestApi.get<any[]>('/addresses')
}

export function createAddress(data: any) {
  return requestApi.post<any>('/addresses', data)
}

export function updateAddress(id: string, data: any) {
  return requestApi.put<any>(`/addresses/${id}`, data)
}

export function deleteAddress(id: string) {
  return requestApi.delete(`/addresses/${id}`)
}

export function setDefaultAddress(id: string) {
  return requestApi.put<any>(`/addresses/${id}/default`)
}
