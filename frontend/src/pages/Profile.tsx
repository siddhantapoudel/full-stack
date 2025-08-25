// src/pages/Profile.tsx
import { useLoaderData } from 'react-router-dom';
import type { LoaderFunctionArgs } from 'react-router-dom';
import api from '../api/api';
import { requireAuth } from '../middlewares/requireAuth';

type User = { id: string; email: string };

export async function profileLoader(_args: LoaderFunctionArgs) {
  const session = await requireAuth(); // throws redirect if not authenticated
  // Expect userId from /auth/token. If your token endpoint does not include userId,
  // you can alternatively make a dedicated /users/me endpoint.
  const userId = session.userId;
  if (!userId) {
    // Fallback: if your backend doesn't return userId from /auth/token,
    // create and use a /users/me endpoint instead.
    const me = await api.get('/users/me');
    return me.data as User;
  }
  const userRes = await api.get(`/users/${userId}`);
  return userRes.data as User;
}

export default function Profile() {
  const user = useLoaderData() as User;
  return (
    <div>
      <h2>Welcome, {user.email}</h2>
      <p>User ID: {user.id}</p>
    </div>
  );
}
