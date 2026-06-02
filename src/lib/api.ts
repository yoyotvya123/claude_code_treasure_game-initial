import type { AuthUser, ScoreRecord } from '../types/auth';
import { loadAuth, clearAuth } from './auth';

class ApiError extends Error {
  constructor(
    message: string,
    public status: number
  ) {
    super(message);
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const auth = loadAuth();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };
  if (auth) {
    headers['Authorization'] = `Bearer ${auth.token}`;
  }

  const res = await fetch(path, { ...options, headers });

  if (res.status === 401) {
    clearAuth();
    throw new ApiError('Session expired. Please sign in again.', 401);
  }

  const data = await res.json();
  if (!res.ok) {
    throw new ApiError(data.error ?? 'Something went wrong', res.status);
  }
  return data as T;
}

export async function signUp(username: string, password: string): Promise<AuthUser> {
  return request<AuthUser>('/api/auth/signup', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });
}

export async function signIn(username: string, password: string): Promise<AuthUser> {
  return request<AuthUser>('/api/auth/signin', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });
}

export async function postScore(score: number, treasureFound: boolean): Promise<void> {
  await request('/api/scores', {
    method: 'POST',
    body: JSON.stringify({ score, treasureFound }),
  });
}

export async function fetchMyScores(): Promise<ScoreRecord[]> {
  const data = await request<{ scores: ScoreRecord[] }>('/api/scores/me');
  return data.scores;
}
