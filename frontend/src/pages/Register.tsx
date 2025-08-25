// src/pages/Register.tsx
import { Form, useActionData, redirect } from 'react-router-dom';
import api from '../api/api';
import { routes } from '../routesMap';

type ActionData = { error?: string };

export async function registerAction({ request }: any) {
  const form = await request.formData();
  const email = form.get('email');
  const password = form.get('password');

  try {
    await api.post('/users', { email, password });
    return redirect(routes.login);
  } catch (e: any) {
    const message = e?.response?.data?.message || 'Registration failed';
    return { error: message } as ActionData;
  }
}

export default function Register() {
  const action = useActionData() as ActionData | undefined;

  return (
    <div>
      <h2>Register</h2>
      {action?.error && <p style={{ color: 'red' }}>{action.error}</p>}
      <Form method="post" replace>
        <input name="email" placeholder="Email" required />
        <input name="password" type="password" placeholder="Password" required />
        <input name="name" type="text" placeholder="Name" required />
        <button type="submit">Register</button>
      </Form>
    </div>
  );
}
