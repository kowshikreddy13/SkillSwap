const API_BASE = (import.meta as any).env?.VITE_API_URL || 'http://localhost:5000';

// ─── Token helpers ────────────────────────────────────────────────────────────
export const getToken = (): string | null => localStorage.getItem('skillswap_token');
const setToken = (token: string) => localStorage.setItem('skillswap_token', token);
export const clearToken = () => localStorage.removeItem('skillswap_token');

// ─── Base fetch wrapper ───────────────────────────────────────────────────────
async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: `HTTP ${res.status}` }));
    throw new Error(err.message || 'API error');
  }

  return res.json();
}

// ─── Auth ─────────────────────────────────────────────────────────────────────
export interface AuthResponse {
  token: string;
  user: any;
}

export const registerUser = async (
  name: string,
  email: string,
  password: string
): Promise<AuthResponse> => {
  const data = await apiFetch<AuthResponse>('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  });
  setToken(data.token);
  return data;
};

export const loginUser = async (
  email: string,
  password: string
): Promise<AuthResponse> => {
  const data = await apiFetch<AuthResponse>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  setToken(data.token);
  return data;
};

// ─── Users ────────────────────────────────────────────────────────────────────
export const getUsers = () => apiFetch<any[]>('/api/users');

export const getMe = () => apiFetch<any>('/api/users/me');

export const getUserById = (id: string) => apiFetch<any>(`/api/users/${id}`);

export const updateUser = (id: string, updates: Partial<any>) =>
  apiFetch<any>(`/api/users/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  });

// ─── Swaps ────────────────────────────────────────────────────────────────────
export const createSwap = (data: {
  targetId: string;
  skillOffered: any;
  skillWanted: any;
  message?: string;
}) =>
  apiFetch<any>('/api/swaps', {
    method: 'POST',
    body: JSON.stringify(data),
  });

export const getMySwaps = () => apiFetch<any[]>('/api/swaps');

export const updateSwapStatus = (id: string, status: string) =>
  apiFetch<any>(`/api/swaps/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ status }),
  });

// ─── Messages ─────────────────────────────────────────────────────────────────
export const getConversations = () => apiFetch<any[]>('/api/messages');

export const getMessages = (partnerId: string) =>
  apiFetch<any[]>(`/api/messages/${partnerId}`);

export const sendMessage = (receiverId: string, text: string) =>
  apiFetch<any>('/api/messages', {
    method: 'POST',
    body: JSON.stringify({ receiverId, text }),
  });

// ─── Health ───────────────────────────────────────────────────────────────────
export const checkHealth = () =>
  apiFetch<{ status: string; db: string }>('/api/health');
