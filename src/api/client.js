import { API_BASE_URL, API_KEY, REQUIRED_HEADERS } from '../config';
import * as SecureStore from 'expo-secure-store';

async function getToken() {
  try {
    return await SecureStore.getItemAsync('authToken');
  } catch (e) {
    return null;
  }
}

export async function apiRequest(path, options = {}) {
  const token = await getToken();
  const headers = {
    ...(options.headers || {}),
    ...REQUIRED_HEADERS,
    'x-api-key': API_KEY,
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const text = await res.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch (_) {
    // ignore parse error, keep text
  }

  if (!res.ok) {
    const message = json?.error || `HTTP ${res.status}`;
    const err = new Error(message);
    err.status = res.status;
    err.body = json ?? text;
    throw err;
  }

  return json;
}

export const AuthAPI = {
  // Only x-api-key required by spec; wrapper adds it automatically
  async signIn(email, password) {
    return apiRequest('/signin', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },
};

export const StatusAPI = {
  async list() {
    return apiRequest('/status', { method: 'GET' });
  },
  async get(id) {
    return apiRequest(`/status/${id}`, { method: 'GET' });
  },
  async create(content) {
    return apiRequest('/status', {
      method: 'POST',
      body: JSON.stringify({ content }),
    });
  },
  async like(statusId) {
    return apiRequest('/like', {
      method: 'POST',
      body: JSON.stringify({ statusId }),
    });
  },
  async unlike(statusId) {
    // Spec supports DELETE /like with { statusId }
    return apiRequest('/like', {
      method: 'DELETE',
      body: JSON.stringify({ statusId }),
    });
  },
  async comment(statusId, content) {
    return apiRequest('/comment', {
      method: 'POST',
      body: JSON.stringify({ statusId, content }),
    });
  },
  async deleteStatus(id) {
    return apiRequest(`/status/${id}`, { method: 'DELETE' });
  },
  async deleteComment(commentId, statusId) {
    return apiRequest(`/comment/${commentId}`, {
      method: 'DELETE',
      body: JSON.stringify({ statusId }),
    });
  },
};

export const ClassAPI = {
  async byEnrollmentYear(year) {
    return apiRequest(`/class/${encodeURIComponent(year)}`, { method: 'GET' });
  },
};
