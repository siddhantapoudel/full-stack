// src/pages/Login.tsx
import { Form, useActionData, redirect } from 'react-router-dom';
import api from '../api/api';
import { routes } from '../routesMap';

type ActionData = { error?: string };

export async function loginAction({ request }: any) {
  const form = await request.formData();
  const email = form.get('email');
  const password = form.get('password');

  try {
    await api.post('/auth/login', { email, password }); // sets cookies
    // Hydrate access cookie and optionally get userId
    await api.get('/auth/token');
    return redirect(routes.profile);
  } catch (e: any) {
    const message = e?.response?.data?.message || 'Login failed';
    return { error: message } as ActionData;
  }
}

export default function Login() {
  const action = useActionData() as ActionData | undefined;

  return (
    <div>
      <h2>Login</h2>
      {action?.error && <p style={{ color: 'red' }}>{action.error}</p>}
      <Form method="post" replace>
        <input name="email" placeholder="Email" required />
        <input name="password" type="password" placeholder="Password" required />
        <button type="submit">Login</button>
      </Form>
    </div>
  );
}
