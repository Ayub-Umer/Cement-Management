// TODO: Replace local state calls with real API integration.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? ''

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options?.headers },
  })
  if (!response.ok) throw new Error(`Request failed: ${response.status}`)
  return response.json() as Promise<T>
}

export const api = {
  list: <T>(module: string) => request<T[]>(`/api/${module}`),
  get: <T>(module: string, id: string) => request<T>(`/api/${module}/${id}`),
  create: <T>(module: string, payload: unknown) => request<T>(`/api/${module}`, { method: 'POST', body: JSON.stringify(payload) }),
  update: <T>(module: string, id: string, payload: unknown) => request<T>(`/api/${module}/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  remove: (module: string, id: string) => request<void>(`/api/${module}/${id}`, { method: 'DELETE' }),
}
