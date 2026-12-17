import type { ApiError, ApiErrorResponse } from './types';

const API_BASE_URL = '/api';

async function parseResponse<T>(response: Response): Promise<T> {
  const text = await response.text();

  if (!text) {
    return undefined as T;
  }

  try {
    return JSON.parse(text) as T;
  } catch {
    return text as T;
  }
}

async function parseError(response: Response): Promise<ApiError> {
  let data: ApiErrorResponse = {};

  try {
    data = await response.json() as ApiErrorResponse;
  } catch {
    // Ответ не содержит JSON.
  }

  const message = Array.isArray(data.message)
    ? data.message.join(', ')
    : data.message;

  return {
    statusCode: response.status,
    code: data.code ?? data.error ?? 'HTTP_ERROR',
    message: message ?? response.statusText ?? 'Произошла ошибка',
    ...(data.field && { field: data.field }),
  };
}

async function request<T>(
  endpoint: string,
  method: string,
  body?: unknown,
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method,
    credentials: 'include',
    headers: {
      ...(body !== undefined && {
        'Content-Type': 'application/json',
      }),
    },
    ...(body !== undefined && {
      body: JSON.stringify(body),
    }),
  });

  if (!response.ok) {
    throw await parseError(response);
  }

  return parseResponse<T>(response);
}

export const api = {
  get<T>(endpoint: string): Promise<T> {
    return request<T>(endpoint, 'GET');
  },

  post<T>(endpoint: string, body?: unknown): Promise<T> {
    return request<T>(endpoint, 'POST', body);
  },

  patch<T>(endpoint: string, body?: unknown): Promise<T> {
    return request<T>(endpoint, 'PATCH', body);
  },

  delete<T>(endpoint: string, body?: unknown): Promise<T> {
    return request<T>(endpoint, 'DELETE', body);
  },
};