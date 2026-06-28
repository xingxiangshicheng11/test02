import { requestApi } from './request'

export function markConversationRead(id: string) {
  return requestApi.put<any>(`/conversations/${id}/read`)
}

export function sendMessage(conversationId: string, content: string) {
  return requestApi.post<any>(`/conversations/${conversationId}/messages`, { content })
}
