// src/utils/requireAuth.ts
import { redirect } from 'react-router-dom';
import api from '../api/api';
import { routes } from '../routesMap';

export type SessionInfo = { userId?: string };

export async function requireAuth(): Promise<SessionInfo> {
  try {
    // This should succeed if refresh cookie is valid and will set a fresh access cookie
    const { data } = await api.get('/auth/token');
    return data as SessionInfo;
  } catch {
    throw redirect(routes.login);
  }
}
