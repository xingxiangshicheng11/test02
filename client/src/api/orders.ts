import { requestApi } from './request'

export function getOrders() {
  return requestApi.get<any[]>('/orders')
}

export function getOrderDetail(id: string) {
  return requestApi.get<any>(`/orders/${id}`)
}

export function createOrder(data: any) {
  return requestApi.post<any>('/orders', data)
}

export function acceptOrder(id: string) {
  return requestApi.put<any>(`/orders/${id}/accept`)
}

export function rejectOrder(id: string) {
  return requestApi.put<any>(`/orders/${id}/reject`)
}

export function startOrder(id: string) {
  return requestApi.put<any>(`/orders/${id}/start`)
}

export function completeOrder(id: string) {
  return requestApi.put<any>(`/orders/${id}/complete`)
}

export function payOrder(id: string) {
  return requestApi.put<any>(`/orders/${id}/pay`)
}

export function cancelOrder(id: string, reason?: string) {
  return requestApi.put<any>(`/orders/${id}/cancel`, { reason })
}

export function reviewOrder(orderId: string, data: any) {
  return requestApi.post<any>(`/reviews/orders/${orderId}/review`, data)
}
