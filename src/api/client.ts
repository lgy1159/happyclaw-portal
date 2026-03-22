/** 统一 HTTP 请求封装 */

const DEFAULT_TIMEOUT = 8000

interface RequestOptions extends RequestInit {
  timeout?: number
}

/** 发起请求，处理超时和错误 */
async function request<T>(url: string, options: RequestOptions = {}): Promise<T> {
  const { timeout = DEFAULT_TIMEOUT, ...fetchOptions } = options
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeout)

  try {
    const response = await fetch(url, {
      ...fetchOptions,
      signal: controller.signal,
    })
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }
    return response.json() as Promise<T>
  } finally {
    clearTimeout(timer)
  }
}

/** GET 请求 */
export function get<T>(url: string): Promise<T> {
  return request<T>(url)
}

/** POST 请求 */
export function post<T>(url: string, body?: unknown): Promise<T> {
  return request<T>(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  })
}

/** PUT 请求 */
export function put<T>(url: string, body?: unknown): Promise<T> {
  return request<T>(url, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  })
}

/** DELETE 请求 */
export function del<T>(url: string): Promise<T> {
  return request<T>(url, { method: 'DELETE' })
}
