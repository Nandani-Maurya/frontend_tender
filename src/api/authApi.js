const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

const request = async (path, options = {}) => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(payload.message || 'Request failed.');
  }

  return payload;
};

export const authApi = {
  register: (body) =>
    request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(body)
    }),
  login: (body) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(body)
    }),
  me: () => request('/auth/me'),
  refresh: () =>
    request('/auth/refresh', {
      method: 'POST'
    }),
  logout: () =>
    request('/auth/logout', {
      method: 'POST'
    })
};
