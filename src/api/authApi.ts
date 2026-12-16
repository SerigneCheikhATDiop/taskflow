import type { LoginResponse } from './types'
import { http } from './http'

export function login(email: string, password: string): Promise<LoginResponse> {
  return http<LoginResponse>('/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
}