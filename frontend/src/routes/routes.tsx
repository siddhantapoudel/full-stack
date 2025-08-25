// src/routes.tsx
import { createBrowserRouter } from 'react-router-dom';
import Register, { registerAction } from '../pages/Register';
import Login, { loginAction } from '../pages/Login';
import Profile, { profileLoader } from '../pages/Profile';
import { routes } from '../routesMap';

export const router = createBrowserRouter([
  {
    path: routes.register,
    element: <Register />,
    action: registerAction,
  },
  {
    path: routes.login,
    element: <Login />,
    action: loginAction,
  },
  {
    path: routes.profile,
    element: <Profile />,
    loader: profileLoader,
  },
]);
