import { requestApi } from './request'

export function getPets() {
  return requestApi.get<any[]>('/pets')
}

export function createPet(data: any) {
  return requestApi.post<any>('/pets', data)
}

export function updatePet(id: string, data: any) {
  return requestApi.put<any>(`/pets/${id}`, data)
}

export function deletePet(id: string) {
  return requestApi.delete(`/pets/${id}`)
}
