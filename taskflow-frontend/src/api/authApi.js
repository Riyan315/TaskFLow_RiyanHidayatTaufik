import { request } from './http'

export const ACCESS_TOKEN_KEY = 'taskflow.accessToken'

export function readAccessToken() {
  return window.sessionStorage.getItem(ACCESS_TOKEN_KEY)
}

export function saveAccessToken(token) {
  window.sessionStorage.setItem(ACCESS_TOKEN_KEY, token)
}

export function clearAccessToken() {
  window.sessionStorage.removeItem(ACCESS_TOKEN_KEY)
}

export function registerUser(credentials) {
  return request('/auth/register', {
    method: 'POST',
    body: credentials,
  })
}

export function loginUser(credentials) {
  return request('/auth/login', {
    method: 'POST',
    body: credentials,
  })
}
